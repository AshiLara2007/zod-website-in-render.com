import type { Metadata, Viewport } from 'next';
import { Alexandria, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { getServerLanguage } from '../lib/serverLanguage';
import './globals.css';

const heading = Alexandria({ subsets: ['latin', 'arabic'], variable: '--font-heading', display: 'swap' });
const body = IBM_Plex_Sans_Arabic({
  subsets: ['latin', 'arabic'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap',
});

export function generateMetadata(): Metadata {
  const arabic = getServerLanguage() === 'ar';
  return {
    title: arabic ? 'زود مان باور للتوظيف | الدوحة، قطر' : 'ZOD Manpower Recruitment | Doha, Qatar',
    description: arabic
      ? 'اختر العاملة المنزلية المناسبة لبيتك في قطر واقرأ سيرتها الذاتية كاملة.'
      : 'Find the right housemaid, cook or caregiver for your home in Qatar and read each full CV.',
    icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
  };
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = getServerLanguage();
  return (
    <html
      lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} className={`${heading.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
