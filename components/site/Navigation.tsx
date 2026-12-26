'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { whatsappLink } from '../../lib/site';
import { PAGES, SiteLink, type PageKey, useSite } from './context';
import { Icon, type IconName } from './icons';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const TAB_ICONS: Record<PageKey, IconName> = {
  home: 'home', candidates: 'people', how: 'steps', about: 'info', contact: 'phone',
};

/** Top bar. It takes the colour of the page and becomes a floating bar when you scroll. */
export function Header({ current }: { current: PageKey }) {
  const { t, lang, switchLanguage } = useSite();
  const [floating, setFloating] = useState(false);
  const links = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useEffect(() => {
    const onScroll = () => setFloating(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The pill sits behind the current link and slides to the next one.
  useBrowserLayoutEffect(() => {
    const nav = links.current;
    if (!nav) return;
    const measure = () => {
      const link = nav.querySelector<HTMLElement>('[aria-current="page"]');
      if (link?.offsetWidth) setPill({ left: link.offsetLeft, width: link.offsetWidth });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [current, lang]);

  return (
    <header className="top" data-floating={floating}>
      <div className="top-bar">
        <SiteLink href="/" className="brand" aria-label={t.brand}>
          <span className="brand-mark"><img src="/site/logo.webp" alt="" width={30} height={39} /></span>
          <span className="brand-name">{t.brand}<small>{t.brandSub}</small></span>
        </SiteLink>
        <nav className="top-links" aria-label={t.mainMenu} ref={links}>
          {pill && (
            <span className="top-pill" aria-hidden="true" style={{ transform: `translateX(${pill.left}px)`, width: pill.width }} />
          )}
          {PAGES.map(({ key, href }) => (
            <SiteLink key={key} href={href} prefetch aria-current={key === current ? 'page' : undefined}>
              {t.pageNames[key]}
            </SiteLink>
          ))}
        </nav>
        <div className="top-actions">
          <button type="button" className="lang" onClick={switchLanguage} lang={lang === 'en' ? 'ar' : 'en'}>
            {t.otherLanguage}
          </button>
          <a className="btn top-wa" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label={t.messageUs}>
            <Icon name="chat" size={20} /><span>{t.whatsappUs}</span>
          </a>
        </div>
      </div>
    </header>
  );
}

/** Phone navigation: the orange circle slides to the page you pick. */
export function TabBar({ current, waiting }: { current: PageKey; waiting: boolean }) {
  const { t } = useSite();
  const index = PAGES.findIndex(({ key }) => key === current);
  return (
    <nav className="tabs" aria-label={t.mainMenu} style={{ '--tab': index } as React.CSSProperties}>
      <span className="tab-blob" aria-hidden="true" data-waiting={waiting}><i /></span>
      {PAGES.map(({ key, href }) => (
        <SiteLink key={key} href={href} prefetch aria-current={key === current ? 'page' : undefined}>
          <Icon name={TAB_ICONS[key]} size={25} />
          <span>{t.tabNames[key]}</span>
        </SiteLink>
      ))}
    </nav>
  );
}
