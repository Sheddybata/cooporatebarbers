/** Cooperate Barbers WhatsApp (international format, no + or spaces) */
export const WHATSAPP_BUSINESS_PHONE = '2347065035245';

export function whatsappUrl(message: string): string {
  const params = new URLSearchParams({ text: message });
  return `https://wa.me/${WHATSAPP_BUSINESS_PHONE}?${params.toString()}`;
}

export function openWhatsApp(message: string): void {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
}
