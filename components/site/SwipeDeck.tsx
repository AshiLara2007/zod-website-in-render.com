'use client';

import React, { useRef, useState } from 'react';
import type { Candidate } from '../../lib/candidates';
import { PersonPhoto } from './Candidate';
import { hireLink, trackLead, useSite } from './context';
import { experienceText, jobName, translateValue } from './copy';
import { Icon } from './icons';

const THROW_PX = 80;
const TAP_PX = 6;
const FLY_MS = 260;
const VISIBLE = 3;

/** Phone only: a pile of candidates. Swipe the top one away to see the next. */
export function SwipeDeck({ list }: { list: Candidate[] }) {
  const { t, lang, openCv } = useSite();
  const [top, setTop] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const [flying, setFlying] = useState<1 | -1 | null>(null);
  const startX = useRef(0);
  const swiped = useRef(false);

  if (list.length <= VISIBLE) return null;
  const current = list[top];

  const throwCard = (direction: 1 | -1) => {
    if (flying) return;
    setDrag(null);
    setFlying(direction);
    window.setTimeout(() => {
      setTop((n) => (n + 1) % list.length);
      setFlying(null);
    }, FLY_MS);
  };
  const release = () => {
    if (drag === null) return;
    setDrag(null);
    if (Math.abs(drag) > THROW_PX) throwCard(drag > 0 ? 1 : -1);
  };

  const pile = Array.from({ length: VISIBLE }, (_, depth) => ({ depth, c: list[(top + depth) % list.length] }));
  return (
    <div className="deck">
      <div className="deck-pile">
        {pile.reverse().map(({ depth, c }) => {
          const isTop = depth === 0;
          const x = isTop ? (flying ? flying * 480 : drag ?? 0) : 0;
          return (
            <article
              key={c.id}
              className="deck-card"
              data-depth={flying && !isTop ? depth - 1 : depth}
              aria-hidden={!isTop}
              style={isTop ? { transform: `translateX(${x}px) rotate(${x / 22}deg)`, transition: drag !== null ? 'none' : undefined } : undefined}
              onPointerDown={isTop ? (e) => {
                if (flying) return;
                startX.current = e.clientX;
                swiped.current = false;
                e.currentTarget.setPointerCapture(e.pointerId);
                setDrag(0);
              } : undefined}
              onPointerMove={isTop ? (e) => {
                if (drag === null) return;
                const moved = e.clientX - startX.current;
                if (Math.abs(moved) > TAP_PX) swiped.current = true;
                setDrag(moved);
              } : undefined}
              onPointerUp={isTop ? release : undefined}
              onPointerCancel={isTop ? release : undefined}
              onClick={isTop ? () => { if (!swiped.current) openCv(list, top); } : undefined}
            >
              <PersonPhoto candidate={c} />
              <span className="tag" data-returned={c.returned}>{c.returned ? t.returned : t.ready}</span>
              <div className="deck-text">
                <h3><bdi>{c.name}</bdi></h3>
                <p>{jobName(c.job, lang)}{t.comma}{translateValue(c.country, lang)}</p>
                <p>{experienceText(c.experience, lang)}{c.salary > 0 && <b>{c.salary} {t.perMonth}</b>}</p>
              </div>
            </article>
          );
        })}
      </div>
      <p className="deck-hint">{t.deckHint}</p>
      <div className="deck-actions">
        <button type="button" className="round" onClick={() => throwCard(lang === 'ar' ? 1 : -1)} aria-label={t.next}>
          <Icon name="arrow" className="flip" />
        </button>
        <button type="button" className="btn btn-line" onClick={() => openCv(list, top)}>{t.viewCv}</button>
        <a className="btn btn-orange" href={hireLink(current, lang, t)} target="_blank" rel="noopener noreferrer" onClick={() => trackLead('Hire', current.name)}>{t.hire}</a>
      </div>
    </div>
  );
}
