'use client';

import { usePathname, useRouter } from 'next/navigation';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Candidate } from '../../lib/candidates';
import { LANG_COOKIE, type Lang } from '../../lib/language';
import { Chat } from './Chat';
import { PAGES, SiteContext, pageKeyOf } from './context';
import { COPY } from './copy';
import { CvViewer } from './CvViewer';
import { Footer } from './Footer';
import { Header, TabBar } from './Navigation';

const PHONE = '(max-width: 859px)';
const CALM = '(prefers-reduced-motion: reduce)';
const COVER_MS = 430;
const REVEAL_MS = 620;
const LEAVE_MS = 130;
/** If a page is still not here after this long, show whatever we have. */
const GIVE_UP_MS = 8000;

type Curtain = 'idle' | 'cover' | 'reveal';
type Side = 'start' | 'end';

const matches = (query: string) => window.matchMedia(query).matches;
const position = (path: string) => PAGES.findIndex((page) => page.key === pageKeyOf(path));

export function SiteShell({ initialLang, children }: { initialLang: Lang; children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [lang, setLang] = useState<Lang>(initialLang);
  const [curtain, setCurtain] = useState<Curtain>('idle');
  const [heading, setHeading] = useState<string | null>(null);
  const [leaving, setLeaving] = useState<Side | null>(null);
  const [entering, setEntering] = useState<Side | null>(null);
  const [cv, setCv] = useState<{ list: Candidate[]; index: number } | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const timers = useRef<number[]>([]);
  const side = useRef<Side>('end');

  const later = useCallback((run: () => void, ms: number) => {
    timers.current.push(window.setTimeout(run, ms));
  }, []);
  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  const settle = useCallback(() => {
    clearTimers();
    setHeading(null);
    setLeaving(null);
    setCurtain((now) => (now === 'idle' ? now : 'reveal'));
    later(() => setCurtain('idle'), REVEAL_MS);
  }, [clearTimers, later]);

  // Desktop: a curved curtain covers the page, the page changes, the curtain leaves.
  // Phone: pages slide sideways, following the order of the tabs.
  const go = useCallback((href: string) => {
    const target = new URL(href, window.location.href).pathname;
    if (target === pathname) {
      router.push(href);
      window.scrollTo({ top: 0, behavior: matches(CALM) ? 'auto' : 'smooth' });
      return;
    }
    clearTimers();
    setHeading(target);
    side.current = position(target) < position(pathname) ? 'start' : 'end';
    if (matches(CALM)) {
      setEntering(null);
      router.push(href);
    } else if (matches(PHONE)) {
      setLeaving(side.current);
      setEntering(side.current);
      later(() => router.push(href), LEAVE_MS);
    } else {
      setEntering(null);
      setCurtain('cover');
      later(() => router.push(href), COVER_MS);
    }
    later(settle, GIVE_UP_MS);
  }, [pathname, router, clearTimers, later, settle]);

  const shownPath = useRef(pathname);
  useEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    settle();
  }, [pathname, settle]);

  const switchLanguage = useCallback(() => {
    const next: Lang = lang === 'en' ? 'ar' : 'en';
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    const apply = () => {
      setLang(next);
      document.documentElement.lang = next;
      document.documentElement.dir = COPY[next].dir;
      router.refresh();
    };
    if (matches(CALM)) return apply();
    clearTimers();
    setCurtain('cover');
    later(() => { apply(); settle(); }, COVER_MS);
  }, [lang, router, clearTimers, later, settle]);

  // The phone's Back button closes an open CV instead of leaving the page.
  const openCv = useCallback((list: Candidate[], index: number) => {
    setCv({ list, index });
    window.history.pushState(null, '', window.location.href);
  }, []);
  const closeCv = useCallback(() => window.history.back(), []);
  useEffect(() => {
    const onBack = () => setCv(null);
    window.addEventListener('popstate', onBack);
    return () => window.removeEventListener('popstate', onBack);
  }, []);

  const site = useMemo(
    () => ({ lang, t: COPY[lang], switchLanguage, go, openCv, openChat: () => setChatOpen(true) }),
    [lang, switchLanguage, go, openCv]
  );
  const current = pageKeyOf(heading ?? pathname);

  return (
    <SiteContext.Provider value={site}>
      <div className="zod" dir={site.t.dir} lang={lang} data-page={current}>
        <Header current={current} />
        <main
          key={pathname}
          className="page"
          data-leaving={leaving ?? undefined}
          data-entering={entering ?? undefined}
        >
          {children}
        </main>
        <Footer />
        <TabBar current={current} waiting={leaving !== null} />
        <Chat open={chatOpen} setOpen={setChatOpen} />
        {cv && (
          <CvViewer
            list={cv.list}
            index={cv.index}
            onMove={(index) => setCv({ list: cv.list, index })}
            onClose={closeCv}
          />
        )}
        <div className="curtain" data-phase={curtain} aria-hidden="true">
          <span className="curtain-orange" />
          <span className="curtain-navy" />
          <span className="curtain-logo"><img src="/site/logo.webp" alt="" width={66} height={86} /></span>
        </div>
      </div>
    </SiteContext.Provider>
  );
}
