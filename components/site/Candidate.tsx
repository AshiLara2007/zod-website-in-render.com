'use client';

import React, { useState } from 'react';
import type { Candidate } from '../../lib/candidates';
import { hireLink, trackLead, useSite } from './context';
import { experienceText, jobName, translateValue } from './copy';
import { Portrait } from './icons';

export function PersonPhoto({ candidate: c }: { candidate: Candidate }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="photo">
      {c.photo && !failed ? (
        <img src={c.photo} alt="" loading="lazy" decoding="async" onError={() => setFailed(true)} />
      ) : (
        <Portrait seed={c.id} />
      )}
    </span>
  );
}

export function Facts({ candidate: c }: { candidate: Candidate }) {
  const { t, lang } = useSite();
  const rows: [string, React.ReactNode][] = [
    [t.salary, c.salary ? <>{c.salary} {t.perMonth}</> : t.askSalary],
    [t.experience, experienceText(c.experience, lang)],
    [t.age, c.age],
    [t.religion, translateValue(c.religion, lang)],
    [t.marital, translateValue(c.maritalStatus, lang)],
    [t.reference, c.ref && <bdi dir="ltr">{c.ref}</bdi>],
  ];
  return (
    <dl className="facts">
      {rows.filter(([, value]) => value).map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  );
}

/** Tall card on a computer, wide row on a phone. */
export function CandidateCard({ list, index }: { list: Candidate[]; index: number }) {
  const { t, lang, openCv } = useSite();
  const c = list[index];
  return (
    <article className="person" style={{ '--i': Math.min(index, 11) } as React.CSSProperties}>
      <button type="button" className="person-open" onClick={() => openCv(list, index)} aria-label={t.cvOf(c.name)}>
        <PersonPhoto candidate={c} />
        <span className="tag" data-returned={c.returned}>{c.returned ? t.returned : t.ready}</span>
      </button>
      <div className="person-text">
        <h3><bdi>{c.name}</bdi></h3>
        <p>{jobName(c.job, lang)}<br />{translateValue(c.country, lang)}{t.comma}{experienceText(c.experience, lang)}</p>
        <p className="pay">{c.salary ? <><b>{c.salary}</b> {t.perMonth}</> : t.askSalary}</p>
      </div>
      <div className="person-actions">
        <button type="button" className="btn btn-line" onClick={() => openCv(list, index)}>{t.viewCv}</button>
        <a className="btn btn-orange" href={hireLink(c, lang, t)} target="_blank" rel="noopener noreferrer" onClick={() => trackLead('Hire', c.name)}>{t.hire}</a>
      </div>
    </article>
  );
}
