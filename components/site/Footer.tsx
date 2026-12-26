'use client';

import Link from 'next/link';
import { EMAIL, MAPS_URL, SITE_VERSION } from '../../lib/site';
import { useSite } from './context';

export function Footer() {
  const { t } = useSite();
  return (
    <footer className="footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} {t.brand}. {t.footer}</p>
        <div className="footer-links">
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">{t.openMap}</a>
          <a href={`mailto:${EMAIL}`} dir="ltr">{EMAIL}</a>
          <Link href="/admin" prefetch={false}>{t.staff}</Link>
          <span>{t.version} {SITE_VERSION}</span>
        </div>
      </div>
    </footer>
  );
}
