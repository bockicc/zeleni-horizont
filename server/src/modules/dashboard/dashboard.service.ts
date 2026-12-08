import { dashboardRepository } from './dashboard.repository.js';
import { toIso } from '../../utils/db.js';

export const dashboardService = {
  async getSummary() {
    const [newOrders, preparingOrders, sentOrders, doneOrders, canceledOrders, newInquiries, recentOrders, recentInquiries, lowStock, outOfStock] = await Promise.all([
      dashboardRepository.countOrdersByStatus('nova'),
      dashboardRepository.countOrdersByStatus('potvrdeno_u_pripremi'),
      dashboardRepository.countOrdersByStatus('poslato'),
      dashboardRepository.countOrdersByStatus('zavrseno'),
      dashboardRepository.countOrdersByStatus('otkazano'),
      dashboardRepository.countInquiriesByStatus('novo'),
      dashboardRepository.recentOrders(5),
      dashboardRepository.recentInquiries(5),
      dashboardRepository.lowStockVariants(),
      dashboardRepository.outOfStockVariants(),
    ]);

    return {
      orders: { new: newOrders, preparing: preparingOrders, sent: sentOrders, done: doneOrders, canceled: canceledOrders },
      inquiries: { new: newInquiries },
      recentOrders: recentOrders.map((o: any) => ({ id: o.id, orderNumber: o.order_number, customerName: o.customer_name, totalRsd: Number(o.total_rsd), status: o.status, createdAt: toIso(o.created_at) })),
      recentInquiries: recentInquiries.map((i: any) => ({ id: i.id, name: i.name, serviceType: i.service_type, status: i.status, createdAt: toIso(i.created_at) })),
      stockAlerts: {
        lowStock: lowStock.map((v: any) => ({ variantId: v.id, plantId: v.plant_id, plantName: v.name_sr, slug: v.slug, label: v.label, sku: v.sku, stockQty: Number(v.stock_qty) })),
        outOfStock: outOfStock.map((v: any) => ({ variantId: v.id, plantId: v.plant_id, plantName: v.name_sr, slug: v.slug, label: v.label, sku: v.sku, stockQty: Number(v.stock_qty) })),
      },
    };
  },
};
