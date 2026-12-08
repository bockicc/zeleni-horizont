import { checkoutSchema, ORDER_STATUSES, type Order, type OrderItem, type OrderStatus } from '@zeleni-horizont/shared';
import { getDb } from '../../config/db.js';
import { HttpError } from '../../utils/httpError.js';
import { toIso, dbNow } from '../../utils/db.js';
import { generateOrderNumber } from '../../utils/orderNumber.js';
import { emailService } from '../email/email.service.js';
import { orderConfirmationTemplate, orderNurseryNotificationTemplate } from '../email/templates.js';
import { env } from '../../config/env.js';
import { ordersRepository } from './orders.repository.js';

function mapOrderItem(row: any): OrderItem {
  return {
    id: row.id, orderId: row.order_id, plantId: row.plant_id, variantId: row.variant_id,
    plantNameSnapshot: row.plant_name_snapshot, latinNameSnapshot: row.latin_name_snapshot,
    variantLabelSnapshot: row.variant_label_snapshot, skuSnapshot: row.sku_snapshot,
    unitPriceRsd: Number(row.unit_price_rsd), quantity: Number(row.quantity), lineTotalRsd: Number(row.line_total_rsd),
  };
}

function mapOrder(row: any, items: any[] = []): Order {
  return {
    id: row.id, orderNumber: row.order_number, customerName: row.customer_name, phone: row.phone, email: row.email,
    address: row.address, city: row.city, courierNote: row.courier_note ?? null, paymentMethod: row.payment_method,
    deliveryNote: row.delivery_note ?? null, subtotalRsd: Number(row.subtotal_rsd),
    deliveryFeeRsd: row.delivery_fee_rsd == null ? null : Number(row.delivery_fee_rsd),
    totalRsd: Number(row.total_rsd), status: row.status,
    utmSource: row.utm_source ?? null, utmMedium: row.utm_medium ?? null, utmCampaign: row.utm_campaign ?? null,
    utmContent: row.utm_content ?? null, utmTerm: row.utm_term ?? null,
    createdAt: toIso(row.created_at), updatedAt: toIso(row.updated_at),
    items: items.map(mapOrderItem),
  };
}

const DELIVERY_NOTE = 'Cena dostave se potvrđuje pre slanja zbog gabarita i težine sadnica.';

export const ordersService = {
  async createCheckout(input: unknown) {
    const data = checkoutSchema.parse(input);
    const db = getDb();

    const created = await db.transaction(async (trx) => {
      // Consolidate duplicate variant lines
      const qtyByVariant = new Map<number, number>();
      for (const item of data.items) {
        qtyByVariant.set(item.variantId, (qtyByVariant.get(item.variantId) ?? 0) + item.quantity);
      }

      const variantIds = [...qtyByVariant.keys()];
      const rows = await trx('plant_variants as v')
        .leftJoin('plants as p', 'v.plant_id', 'p.id')
        .select('v.*', 'p.name_sr as plant_name_sr', 'p.latin_name as plant_latin_name', 'p.is_active as plant_is_active', 'p.slug as plant_slug')
        .whereIn('v.id', variantIds);

      if (rows.length !== variantIds.length) {
        throw new HttpError(400, 'Neke stavke iz korpe nisu dostupne.', 'INVALID_CART_ITEMS');
      }

      const byId = new Map(rows.map((r: any) => [r.id, r]));
      let subtotal = 0;
      const preparedItems: any[] = [];

      for (const [variantId, quantity] of qtyByVariant.entries()) {
        const row = byId.get(variantId);
        if (!row) throw new HttpError(400, 'Stavka nije pronađena.', 'INVALID_CART_ITEM');
        const variantActive = row.is_active === true || row.is_active === 1;
        const plantActive = row.plant_is_active === true || row.plant_is_active === 1;
        if (!variantActive || !plantActive) {
          throw new HttpError(400, `Stavka "${row.plant_name_sr}" trenutno nije dostupna.`, 'ITEM_UNAVAILABLE');
        }
        const stock = Number(row.stock_qty);
        if (stock < quantity) {
          throw new HttpError(409, `Nedovoljno stanje za "${row.plant_name_sr} (${row.label})".`, 'INSUFFICIENT_STOCK', { variantId, available: stock });
        }
        const unitPrice = Number(row.price_rsd);
        const lineTotal = unitPrice * quantity;
        subtotal += lineTotal;
        preparedItems.push({ row, quantity, unitPrice, lineTotal });
      }

      // Create order with unique order number
      let orderRow: any = null;
      for (let attempt = 0; attempt < 5; attempt++) {
        const orderNumber = generateOrderNumber();
        try {
          const payload = {
            order_number: orderNumber,
            customer_name: data.customerName,
            phone: data.phone,
            email: data.email,
            address: data.address,
            city: data.city,
            courier_note: data.courierNote || null,
            payment_method: data.paymentMethod,
            delivery_note: DELIVERY_NOTE,
            subtotal_rsd: subtotal,
            delivery_fee_rsd: null,
            total_rsd: subtotal,
            status: 'nova',
            utm_source: data.utmSource ?? null,
            utm_medium: data.utmMedium ?? null,
            utm_campaign: data.utmCampaign ?? null,
            utm_content: data.utmContent ?? null,
            utm_term: data.utmTerm ?? null,
            created_at: dbNow(),
            updated_at: dbNow(),
          };
          await trx('orders').insert(payload);
          orderRow = await trx('orders').where({ order_number: orderNumber }).first();
          break;
        } catch (err: any) {
          if (attempt === 4) throw err;
        }
      }
      if (!orderRow) throw new HttpError(500, 'Nije moguće kreirati porudžbinu.', 'ORDER_CREATE_FAILED');

      for (const item of preparedItems) {
        // Atomic stock decrement - prevents negative stock
        const updated = await trx('plant_variants')
          .where({ id: item.row.id })
          .andWhere('stock_qty', '>=', item.quantity)
          .update({ stock_qty: trx.raw('stock_qty - ?', [item.quantity]), updated_at: dbNow() });
        const affected = Number(updated ?? 0);
        if (affected !== 1) {
          throw new HttpError(409, `Nedovoljno stanje za "${item.row.plant_name_sr} (${item.row.label})".`, 'INSUFFICIENT_STOCK');
        }

        await trx('order_items').insert({
          order_id: orderRow.id,
          plant_id: item.row.plant_id,
          variant_id: item.row.id,
          plant_name_snapshot: item.row.plant_name_sr,
          latin_name_snapshot: item.row.plant_latin_name,
          variant_label_snapshot: item.row.label,
          sku_snapshot: item.row.sku,
          unit_price_rsd: item.unitPrice,
          quantity: item.quantity,
          line_total_rsd: item.lineTotal,
        });
      }

      const items = await trx('order_items').where({ order_id: orderRow.id }).orderBy('id', 'asc');
      return mapOrder(orderRow, items);
    });

    // Email hooks after commit
    const customerTpl = orderConfirmationTemplate(created);
    const nurseryTpl = orderNurseryNotificationTemplate(created);
    await Promise.allSettled([
      emailService.send({ to: created.email, subject: customerTpl.subject, text: customerTpl.text }),
      emailService.send({ to: env.emailToNursery, subject: nurseryTpl.subject, text: nurseryTpl.text }),
    ]);

    return created;
  },

  async list() {
    const rows = await ordersRepository.list();
    const ids = rows.map((r: any) => r.id);
    const allItems = ids.length ? await getDb()('order_items').whereIn('order_id', ids) : [];
    return rows.map((r: any) => mapOrder(r, allItems.filter((i: any) => i.order_id === r.id)));
  },

  async getById(id: number) {
    const row = await ordersRepository.findById(id);
    if (!row) throw new HttpError(404, 'Porudžbina nije pronađena.', 'NOT_FOUND');
    const items = await ordersRepository.listItems(id);
    return mapOrder(row, items);
  },

  async getByOrderNumber(orderNumber: string) {
    const row = await ordersRepository.findByOrderNumber(orderNumber);
    if (!row) throw new HttpError(404, 'Porudžbina nije pronađena.', 'NOT_FOUND');
    const items = await ordersRepository.listItems(row.id);
    return mapOrder(row, items);
  },

  async updateStatus(id: number, status: OrderStatus) {
    if (!ORDER_STATUSES.includes(status)) throw new HttpError(400, 'Neispravan status porudžbine.', 'VALIDATION_ERROR');
    const db = getDb();
    const updated = await db.transaction(async (trx) => {
      const existing = await trx('orders').where({ id }).first();
      if (!existing) throw new HttpError(404, 'Porudžbina nije pronađena.', 'NOT_FOUND');
      const prevStatus = existing.status as OrderStatus;
      if (prevStatus === status) {
        const items = await trx('order_items').where({ order_id: id }).orderBy('id', 'asc');
        return mapOrder(existing, items);
      }

      // Restore stock when transitioning to cancelled (only once).
      if (status === 'otkazano' && prevStatus !== 'otkazano') {
        const items = await trx('order_items').where({ order_id: id });
        for (const item of items) {
          await trx('plant_variants')
            .where({ id: item.variant_id })
            .update({ stock_qty: trx.raw('stock_qty + ?', [Number(item.quantity)]), updated_at: dbNow() });
        }
      }

      // If un-cancelling an order, re-decrement stock safely.
      if (prevStatus === 'otkazano' && status !== 'otkazano') {
        const items = await trx('order_items').where({ order_id: id });
        for (const item of items) {
          const affected = await trx('plant_variants')
            .where({ id: item.variant_id })
            .andWhere('stock_qty', '>=', Number(item.quantity))
            .update({ stock_qty: trx.raw('stock_qty - ?', [Number(item.quantity)]), updated_at: dbNow() });
          if (Number(affected ?? 0) !== 1) {
            throw new HttpError(409, `Nedovoljno stanje za vraćanje porudžbine (SKU: ${item.sku_snapshot}).`, 'INSUFFICIENT_STOCK');
          }
        }
      }

      await trx('orders').where({ id }).update({ status, updated_at: dbNow() });
      const row = await trx('orders').where({ id }).first();
      const items = await trx('order_items').where({ order_id: id }).orderBy('id', 'asc');
      return mapOrder(row, items);
    });
    return updated;
  },
};
