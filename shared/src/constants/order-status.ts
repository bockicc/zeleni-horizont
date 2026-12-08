export const ORDER_STATUSES = [
  'nova',
  'potvrdeno_u_pripremi',
  'poslato',
  'zavrseno',
  'otkazano',
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_LABELS = {
  nova: 'Nova',
  potvrdeno_u_pripremi: 'Potvrđeno / U pripremi',
  poslato: 'Poslato',
  zavrseno: 'Završeno',
  otkazano: 'Otkazano',
} satisfies Record<OrderStatus, string>;

export const INQUIRY_STATUSES = ['novo', 'kontaktirano', 'zavrseno'] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  novo: 'Novo',
  kontaktirano: 'Kontaktirano',
  zavrseno: 'Završeno',
};

export const PAYMENT_METHODS = ['pouzecem', 'uplata_na_racun'] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  pouzecem: 'Pouzećem',
  uplata_na_racun: 'Uplata na račun (predračun)',
};
