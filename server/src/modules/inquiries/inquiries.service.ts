import { inquirySchema, type Inquiry, INQUIRY_STATUSES } from '@zeleni-horizont/shared';
import { HttpError } from '../../utils/httpError.js';
import { toIso } from '../../utils/db.js';
import { inquiriesRepository } from './inquiries.repository.js';
import { emailService } from '../email/email.service.js';
import { inquiryNotificationTemplate } from '../email/templates.js';
import { env } from '../../config/env.js';

function mapInquiry(row: any): Inquiry {
  return {
    id: row.id, name: row.name, phone: row.phone, email: row.email, city: row.city,
    serviceType: row.service_type, message: row.message, itemSlug: row.item_slug ?? null,
    variantSku: row.variant_sku ?? null, status: row.status, internalNote: row.internal_note ?? null,
    utmSource: row.utm_source ?? null, utmMedium: row.utm_medium ?? null, utmCampaign: row.utm_campaign ?? null,
    utmContent: row.utm_content ?? null, utmTerm: row.utm_term ?? null,
    createdAt: toIso(row.created_at), updatedAt: toIso(row.updated_at),
  };
}

export const inquiriesService = {
  async submit(input: unknown) {
    const data = inquirySchema.parse(input);
    // Honeypot: silently accept spam submissions.
    if (data.website && data.website.trim().length > 0) {
      return { ok: true, ignored: true };
    }
    const row = await inquiriesRepository.create({
      name: data.name, phone: data.phone, email: data.email, city: data.city,
      service_type: data.serviceType, message: data.message,
      item_slug: data.itemSlug || null, variant_sku: data.variantSku || null,
      status: 'novo', internal_note: null,
      utm_source: data.utmSource ?? null, utm_medium: data.utmMedium ?? null,
      utm_campaign: data.utmCampaign ?? null, utm_content: data.utmContent ?? null, utm_term: data.utmTerm ?? null,
    });
    const inquiry = mapInquiry(row);
    const tpl = inquiryNotificationTemplate(inquiry);
    await emailService.send({ to: env.emailToNursery, subject: tpl.subject, text: tpl.text }).catch((err) => console.error('Inquiry email failed:', err));
    return { ok: true, inquiryId: inquiry.id };
  },

  async list() {
    return (await inquiriesRepository.list()).map(mapInquiry);
  },

  async getById(id: number) {
    const row = await inquiriesRepository.findById(id);
    if (!row) throw new HttpError(404, 'Upit nije pronađen.', 'NOT_FOUND');
    return mapInquiry(row);
  },

  async update(id: number, input: any) {
    const existing = await inquiriesRepository.findById(id);
    if (!existing) throw new HttpError(404, 'Upit nije pronađen.', 'NOT_FOUND');
    const status = input?.status;
    if (status !== undefined && !INQUIRY_STATUSES.includes(status)) {
      throw new HttpError(400, 'Neispravan status upita.', 'VALIDATION_ERROR');
    }
    const row = await inquiriesRepository.update(id, {
      ...(status !== undefined ? { status } : {}),
      ...(input?.internalNote !== undefined ? { internal_note: input.internalNote || null } : {}),
    });
    return mapInquiry(row);
  },
};
