'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { type Candidate, countBy } from '../../lib/candidates';
import { CandidateCard } from './Candidate';
import { useSite } from './context';
import { jobName, translateValue } from './copy';
import { Icon } from './icons';

const PAGE_SIZE = 24;
const NO_FILTERS = { name: '', job: '', country: '', returned: false };

export function CandidatesPage({ candidates }: { candidates: Candidate[] }) {
  const { t, lang } = useSite();
  const pathname = usePathname();
  const params = useSearchParams();
  const [filters, setFilters] = useState(() => ({
    ...NO_FILTERS,
    job: params.get('job') ?? '',
    country: params.get('country') ?? '',
    returned: params.get('returned') === '1',
  }));
  const [limit, setLimit] = useState(PAGE_SIZE);
  const sheet = useRef<HTMLDialogElement>(null);

  const jobs = useMemo(() => countBy(candidates, 'job'), [candidates]);
  const countries = useMemo(() => countBy(candidates, 'country'), [candidates]);
  const found = useMemo(() => {
    const name = filters.name.trim().toLowerCase();
    return candidates.filter((c) =>
      (!filters.job || c.job === filters.job) &&
      (!filters.country || c.country === filters.country) &&
      (!filters.returned || c.returned) &&
      (!name || c.name.toLowerCase().includes(name)));
  }, [candidates, filters]);

  const change = (part: Partial<typeof NO_FILTERS>) => {
    setFilters((now) => ({ ...now, ...part }));
    setLimit(PAGE_SIZE);
  };

  // Keep the filters in the address, so that a shared or reloaded link shows the same people.
  const { job, country, returned } = filters;
  useEffect(() => {
    const query = new URLSearchParams();
    if (job) query.set('job', job);
    if (country) query.set('country', country);
    if (returned) query.set('returned', '1');
    window.history.replaceState(null, '', `${pathname}${query.size ? `?${query}` : ''}`);
  }, [job, country, returned, pathname]);

  const nameField = (
    <label className="grow">{t.searchLabel}
      <input type="search" value={filters.name} onChange={(e) => change({ name: e.target.value })} placeholder={t.searchHint} />
    </label>
  );
  const choices = (
    <>
      <label>{t.job}
        <select value={job} onChange={(e) => change({ job: e.target.value })}>
          <option value="">{t.anyJob}</option>
          {jobs.map(([name, total]) => <option key={name} value={name}>{jobName(name, lang, true)} ({total})</option>)}
        </select>
      </label>
      <label>{t.country}
        <select value={country} onChange={(e) => change({ country: e.target.value })}>
          <option value="">{t.anyCountry}</option>
          {countries.map(([name, total]) => <option key={name} value={name}>{translateValue(name, lang)} ({total})</option>)}
        </select>
      </label>
      <label className="check">
        <input type="checkbox" checked={returned} onChange={(e) => change({ returned: e.target.checked })} />{t.returnedOnly}
      </label>
    </>
  );
  const used = [job, country, returned].filter(Boolean).length;

  return (
    <>
      <section className="page-head peach">
        <div className="wrap"><h1>{t.findTitle}</h1><p>{t.findText}</p></div>
      </section>
      <div className="tint grow-page">
        <div className="wrap">
          <div className="search filters-wide">{nameField}{choices}</div>
          <div className="filters-phone">
            <input type="search" value={filters.name} onChange={(e) => change({ name: e.target.value })} placeholder={t.searchLabel} aria-label={t.searchLabel} />
            <button type="button" className="btn btn-navy" onClick={() => sheet.current?.showModal()}>
              <Icon name="filter" size={20} />{t.filters}{used > 0 && <b>{used}</b>}
            </button>
          </div>
          <div className="chips">
            <button type="button" aria-pressed={!job} onClick={() => change({ job: '' })}>{t.anyJob}</button>
            {jobs.map(([name]) => (
              <button key={name} type="button" aria-pressed={job === name} onClick={() => change({ job: name })}>{jobName(name, lang, true)}</button>
            ))}
          </div>
          <p className="found" role="status"><b>{found.length}</b> {t.matches(found.length)}</p>
          <div className="people" key={`${job}|${country}|${returned}`}>
            {found.slice(0, limit).map((c, i) => <CandidateCard key={c.id} list={found} index={i} />)}
          </div>
          {found.length === 0 && (
            <div className="empty"><p>{t.nobody}</p><button type="button" className="btn btn-navy" onClick={() => change(NO_FILTERS)}>{t.clear}</button></div>
          )}
          {found.length > limit && (
            <button type="button" className="btn btn-line load-more" onClick={() => setLimit(limit + PAGE_SIZE)}>{t.more}</button>
          )}
        </div>
      </div>
      <dialog ref={sheet} className="sheet" aria-label={t.filters} onClick={(e) => { if (e.target === e.currentTarget) sheet.current?.close(); }}>
        <div className="sheet-in">
          <div className="sheet-head">
            <h2>{t.filters}</h2>
            <button type="button" className="round" onClick={() => sheet.current?.close()} aria-label={t.close}><Icon name="close" /></button>
          </div>
          {choices}
          <div className="sheet-actions">
            <button type="button" className="btn btn-line" onClick={() => change({ ...NO_FILTERS, name: filters.name })}>{t.clear}</button>
            <button type="button" className="btn btn-orange" onClick={() => sheet.current?.close()}>{t.done(found.length)}</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
