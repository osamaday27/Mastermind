/** Mastermind contact details — the single source of truth for the storefront. */
export const CONTACT_EMAIL = "osamaday27@gmail.com";
export const CONTACT_PHONE = "+201090718857";
/** Human-friendly rendering of CONTACT_PHONE. */
export const CONTACT_PHONE_DISPLAY = "+20 109 071 8857";
export const WHATSAPP_NUMBER = CONTACT_PHONE;

export function digitsOnlyPhone(phone: string): string {
  return phone.replace(/\D/g, "");
}
