/**
 * Pure WhatsApp & Google Maps URL builder utilities.
 */

export function sanitizePhoneForWhatsApp(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  return digits || '916268057508';
}

export function buildProductEnquiryMessage(
  productName: string,
  businessName = 'Sachin Jeans & Furniture'
): string {
  const safeName = productName.trim() || 'your showroom product';
  return `Hello, I am interested in ${safeName} at ${businessName}. Please share the price and availability.`;
}

export function buildWhatsAppProductUrl(
  whatsappNumber: string,
  productName: string,
  businessName = 'Sachin Jeans & Furniture'
): string {
  const phone = sanitizePhoneForWhatsApp(whatsappNumber);
  const message = buildProductEnquiryMessage(productName, businessName);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppGeneralUrl(
  whatsappNumber: string,
  businessName = 'Sachin Jeans & Furniture',
  customMessage?: string
): string {
  const phone = sanitizePhoneForWhatsApp(whatsappNumber);
  const message =
    customMessage?.trim() ||
    `Hello, I would like to enquire about products and availability at ${businessName}.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsUrl(query: string): string {
  const clean = query.trim() || 'Gol Bazar, Devarhat';
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clean)}`;
}

export function buildGoogleMapsEmbedUrl(query: string): string {
  const clean = query.trim() || 'Gol Bazar, Devarhat';
  return `https://maps.google.com/maps?q=${encodeURIComponent(clean)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}
