import { cookies, headers } from 'next/headers';
import { LANG_COOKIE, pickLanguage, type Lang } from './language';

export function getServerLanguage(): Lang {
  return pickLanguage(cookies().get(LANG_COOKIE)?.value, headers().get('accept-language'));
}
