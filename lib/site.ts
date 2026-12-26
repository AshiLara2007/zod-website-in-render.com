export const SITE_VERSION = '2.0';
export const SITE_URL = 'https://zodmanpower.info';

export const WHATSAPP_NUMBER = '97455355206';
export const WHATSAPP_LABEL = '+974 5535 5206';
export const PHONE_LABEL = '+974 4418 2130';
export const EMAIL = 'info@zodmanpower.info';

export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.zodmanpower.app';
export const APP_STORE_URL = 'https://apps.apple.com/us/app/zod-manpower-recruitment/id6787450829';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=ZOD+Manpower+Recruitment+Doha';
export const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.756850059207!2d51.451755486019955!3d25.24511337222303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45da725e22a337%3A0xbea50deacb9863fc!2sZOD%20MANPOWER%20RECRUITMENT!5e0!3m2!1sen!2sqa!4v1776013064557!5m2!1sen!2sqa';

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
