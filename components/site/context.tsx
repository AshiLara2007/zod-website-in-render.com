'use client';

import Link from 'next/link';
import React, { createContext, useContext } from 'react';
import type { Candidate } from '../../lib/candidates';
import { SITE_URL, whatsappLink } from '../../lib/site';
import type { Lang } from '../../lib/language';
import { type Copy, experienceText, jobName, translateValue } from './copy';

export type PageKey = 'home' | 'candidates' | 'how' | 'about' | 'contact';

export const PAGES: { key: PageKey; href: string }[] = [
  { key: 'home', href: '/' },
  { key: 'candidates', href: '/candidates' },
  { key: 'how', href: '/how-it-works' },
  { key: 'about', href: '/about' },
  { key: 'contact', href: '/contact' },
];

export function pageKeyOf(pathname: string): PageKey {
  if (pathname.startsWith('/candidate')) return 'candidates';
  return PAGES.find((page) => page.href === pathname)?.key ?? 'home';
}

interface Site {
  lang: Lang;
  t: Copy;
  switchLanguage: () => void;
  /** Moves to another page with the page-change animation. */
  go: (href: string) => void;
  openCv: (list: Candidate[], index: number) => void;
  openChat: () => void;
}

export const SiteContext = createContext<Site | null>(null);

export function useSite(): Site {
  const site = useContext(SiteContext);
  if (!site) throw new Error('useSite must be used inside SiteShell');
  return site;
}

type SiteLinkProps = Omit<React.ComponentProps<typeof Link>, 'href'> & { href: string };

export function SiteLink({ href, onClick, ...rest }: SiteLinkProps) {
  const { go } = useSite();
  return (
    <Link
      {...rest}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        // Leave "open in a new tab" clicks to the browser.
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        go(href);
      }}
    />
  );
}

export function hireLink(c: Candidate, lang: Lang, t: Copy) {
  const salary = c.salary ? `${c.salary} ${t.perMonth}` : '';
  return whatsappLink(
    [
      t.hireMessage,
      `*${c.name}* ${c.ref}`,
      `${jobName(c.job, lang)}${t.comma}${translateValue(c.country, lang)}`,
      `${t.experience}: ${experienceText(c.experience, lang)}`,
      salary && `${t.salary}: ${salary}`,
      `${SITE_URL}/candidate/${c.id}`,
    ].filter(Boolean).join('\n')
  );
}

/** Keeps the staff activity log working. It is stored in this browser only. */
export function trackLead(source: string, action: string) {
  try {
    const leads = JSON.parse(localStorage.getItem('zod_activity_leads') ?? '[]');
    const lead = { id: Date.now(), source, action, time: new Date().toLocaleTimeString() };
    localStorage.setItem('zod_activity_leads', JSON.stringify([lead, ...leads].slice(0, 50)));
  } catch {
    // Storage can be switched off. The log is not worth interrupting a visitor for.
  }
}
