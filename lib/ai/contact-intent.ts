export function isContactRequest(value: string): boolean {
  return /\b(contact|email|phone|telephone|whatsapp|reach|hire|collaborat|written enquiry|message)\b/i.test(value);
}
