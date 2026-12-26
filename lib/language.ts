export type Lang = 'en' | 'ar';

export const LANG_COOKIE = 'zod_lang';

/**
 * A language the visitor picked before always wins. Otherwise use whichever of
 * English or Arabic comes first in the phone's or browser's own language list.
 */
export function pickLanguage(saved: string | undefined, acceptLanguage: string | null): Lang {
  if (saved === 'en' || saved === 'ar') return saved;

  const preferred = (acceptLanguage ?? '')
    .split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(';');
      const q = params.find((p) => p.trim().startsWith('q='));
      return { base: tag.split('-')[0], weight: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .filter(({ base, weight }) => weight > 0 && (base === 'en' || base === 'ar'))
    .sort((a, b) => b.weight - a.weight);

  return preferred[0]?.base === 'ar' ? 'ar' : 'en';
}
