export const WHATSAPP_NUMBER = "263787384828";
export const PHONE_DISPLAY = "+263 78 738 4828";
export const EMAIL = "stormgenix.ent@gmail.com";
export const ADDRESS = "70 Cecil Avenue, Hillside, Hams Africa Workshops";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function quoteMessage(productName: string, code?: string, qty: number = 1) {
  return `Hello StormGenix Enterprises, I would like to request a quotation for:

Product: ${productName}${code ? `\nProduct Code: ${code}` : ""}
Quantity: ${qty}

Please assist me with pricing and delivery. Thank you.`;
}

export function generalMessage() {
  return `Hello StormGenix Enterprises, I'd like to enquire about your furniture solutions.`;
}
