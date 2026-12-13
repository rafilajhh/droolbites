/** A wa.me chat link for an Indonesian mobile number as it was typed (08…, +62 8…, 62 8…). */
export function whatsappUrl(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits.startsWith("0") ? `62${digits.slice(1)}` : digits}`;
}
