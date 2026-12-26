/** Preferred / canonical origin (apex, non-www). www redirects here. */
export const SITE_URL = "https://codeaicloud.com";
export const SITE_HOST = "codeaicloud.com";
export const SITE_WWW_HOST = "www.codeaicloud.com";
export const SITE_NAME = "CodeAI Cloud";
export const SITE_PHONE = "+918328670576";
/** Visible phone label — same compact format sitewide (no space after +91). */
export const SITE_PHONE_DISPLAY = SITE_PHONE;
export const SITE_EMAIL = "codeaicloudapp@gmail.com";
export const SITE_COUNTRY = "IN";
export const SITE_ADDRESS =
  "Module-8, Mezzanine Floor, CYBER GATEWAY, Block D, HITEC City, Hyderabad, Telangana 500081";
export const SITE_STREET = "Module-8, Mezzanine Floor, CYBER GATEWAY, Block D, HITEC City";
export const SITE_LOCALITY = "Hyderabad";
export const SITE_REGION = "Telangana";
export const SITE_POSTAL_CODE = "500081";
export const WHATSAPP_NUMBER = SITE_PHONE.replace(/\D/g, "");
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi CodeAI Cloud, I'm looking for mobile app development services in Hyderabad.";

/** WhatsApp chat link with an optional pre-filled message. */
export function whatsappHref(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
/**
 * Web3Forms access key (public by design — aliases SITE_EMAIL).
 * Override with NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY if needed.
 */
export const WEB3FORMS_ACCESS_KEY = "b5687562-90f4-4b4c-bee0-33d61221e2af";
/** Google Tag Manager / Google tag container ID — single sitewide install in root layout */
export const GTM_ID = "GTM-5NXSTWCL";
/** Google Ads / gtag conversion ID (fire via GTM when needed) */
export const GOOGLE_ADS_ID = "AW-18601743945";
/** Microsoft Clarity project ID — sitewide install in root layout */
export const CLARITY_ID = "znqwi3arbr";
