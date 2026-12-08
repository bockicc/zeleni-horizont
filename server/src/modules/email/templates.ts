import type { Order, Inquiry } from '@zeleni-horizont/shared';

export function orderConfirmationTemplate(order: Order) {
  const items = (order.items ?? [])
    .map((i) => `- ${i.plantNameSnapshot} (${i.variantLabelSnapshot}) x${i.quantity} = ${i.lineTotalRsd} RSD`)
    .join('\n');
  const text = `Zeleni Horizont - potvrda porudžbine\n\nBroj porudžbine: ${order.orderNumber}\nStatus: ${order.status}\n\nStavke:\n${items}\n\nUkupno: ${order.totalRsd} RSD\nNačin plaćanja: ${order.paymentMethod}\n\nNapomena: Cena dostave se potvrđuje pre slanja zbog gabarita i težine sadnica.\n\nHvala na porudžbini.`;
  return {
    subject: `Potvrda porudžbine ${order.orderNumber} - Zeleni Horizont`,
    text,
  };
}

export function orderNurseryNotificationTemplate(order: Order) {
  const base = orderConfirmationTemplate(order);
  return {
    subject: `Nova porudžbina ${order.orderNumber}`,
    text: `Nova porudžbina\n\nKupac: ${order.customerName}\nTelefon: ${order.phone}\nEmail: ${order.email}\nAdresa: ${order.address}, ${order.city}\n\n${base.text}`,
  };
}

export function inquiryNotificationTemplate(inquiry: Inquiry) {
  const text = `Novi upit za konsultacije\n\nIme: ${inquiry.name}\nTelefon: ${inquiry.phone}\nEmail: ${inquiry.email}\nMesto/opština: ${inquiry.city}\nUsluga: ${inquiry.serviceType}\nPoruka: ${inquiry.message}\nStavka: ${inquiry.itemSlug ?? '-'} ${inquiry.variantSku ?? ''}`;
  return {
    subject: `Novi upit - ${inquiry.name}`,
    text,
  };
}
