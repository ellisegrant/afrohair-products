// TODO: replace with your real WhatsApp business number, country code first, no "+" or spaces.
// Example: Ghana number 024 123 4567 becomes "233241234567"
export const WHATSAPP_NUMBER = "233000000000";

export function buildWhatsAppLink(productName) {
  const message = `Hello AfroRoots Hair Products! I'd like to order: ${productName}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formattedWhatsAppNumber() {
  return "+" + WHATSAPP_NUMBER.replace(/(\d{3})(\d{2})(\d{3})(\d{4})/, "$1 $2 $3 $4");
}
