'use client';

import React, { useState } from 'react';
import type { Candidate } from '../../lib/candidates';
import { APP_STORE_URL, GOOGLE_PLAY_URL, whatsappLink } from '../../lib/site';
import { CandidateCard, PersonPhoto } from './Candidate';
import { CountUp } from './CountUp';
import { SiteLink, useSite } from './context';
import { jobName, translateValue } from './copy';
import { Icon, jobIcon } from './icons';
import { SwipeDeck } from './SwipeDeck';
import { useSeen } from './useSeen';

type Counts = [string, number][];

interface HomePageProps {
  newest: Candidate[];
  jobs: Counts;
  countries: Counts;
  returned: number;
}

// Free Unsplash photos, loaded from Unsplash's own address as its licence asks.
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`;
const JOB_PHOTOS: Record<string, string> = {
  'House Maid': unsplash('1595959183082-7b570b7e08e2'),
  Cook: unsplash('1577219491135-ce391730fb2c'),
  'Baby sitting': unsplash('1503454537195-1dcabb73ffb9'),
  Driver: unsplash('1449965408869-eaa3f722e40d'),
  Nurse: unsplash('1559839734-2b71ea197ec2'),
};

const candidatesWith = (field: 'job' | 'country', value: string) =>
  `/candidates?${field}=${encodeURIComponent(value)}`;

/** The icon stays visible underneath until the photo has loaded. */
function JobPicture({ job }: { job: string }) {
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  return (
    <span className="job-picture" data-state={state}>
      <Icon name={jobIcon(job)} size={96} />
      {JOB_PHOTOS[job] && state !== 'failed' && (
        <img src={JOB_PHOTOS[job]} alt="" loading="lazy" onLoad={() => setState('ready')} onError={() => setState('failed')} />
      )}
    </span>
  );
}

function Hero({ jobs, countries }: { jobs: Counts; countries: Counts }) {
  const { t, lang, go } = useSite();
  const [job, setJob] = useState('');
  const [country, setCountry] = useState('');
  const show = (e: React.FormEvent) => {
    e.preventDefault();
    const query = new URLSearchParams();
    if (job) query.set('job', job);
    if (country) query.set('country', country);
    go(`/candidates${query.size ? `?${query}` : ''}`);
  };
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>{t.heroTitle}</h1>
          <p>{t.heroText}</p>
          <div className="hero-actions">
            <SiteLink href="/candidates" className="btn btn-orange">{t.browse}</SiteLink>
            <a className="btn btn-ghost" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={22} />{t.messageUs}</a>
          </div>
        </div>
        <div className="hero-photo">
          <span aria-hidden="true" />
          <img src="/site/team.webp" alt={t.teamAlt} width={1088} height={893} />
        </div>
      </section>
      <div className="wrap search-wrap">
        <form className="search" onSubmit={show}>
          <label>{t.job}
            <select value={job} onChange={(e) => setJob(e.target.value)}>
              <option value="">{t.anyJob}</option>
              {jobs.map(([name]) => <option key={name} value={name}>{jobName(name, lang, true)}</option>)}
            </select>
          </label>
          <label>{t.country}
            <select value={country} onChange={(e) => setCountry(e.target.value)}>
              <option value="">{t.anyCountry}</option>
              {countries.map(([name]) => <option key={name} value={name}>{translateValue(name, lang)}</option>)}
            </select>
          </label>
          <button type="submit" className="btn btn-orange">{t.show}</button>
        </form>
      </div>
    </>
  );
}

function Jobs({ jobs }: { jobs: Counts }) {
  const { t, lang } = useSite();
  const [active, setActive] = useState(0);
  const [job, count] = jobs[active];
  return (
    <section className="tint jobs">
      <div className="wrap">
        <SiteLink href={candidatesWith('job', job)} className="job-panel" tabIndex={-1} aria-hidden="true">
          <JobPicture key={job} job={job} />
          <span className="job-panel-text"><b><CountUp key={job} to={count} /></b>{jobName(job, lang, true)}<small>{t.available}</small></span>
        </SiteLink>
        <div className="jobs-list">
          <h2>{t.jobsTitle}</h2>
          <p className="lead">{t.jobsText}</p>
          <div className="job-rows">
            {jobs.map(([name, total], i) => (
              <SiteLink
                key={name} href={candidatesWith('job', name)} className="job-row" data-active={i === active}
                onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              >
                <JobPicture job={name} />
                <Icon name={jobIcon(name)} size={30} className="job-icon" />
                <span>{jobName(name, lang, true)}</span>
                <b>{total}</b>
              </SiteLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Countries({ countries, returned }: { countries: Counts; returned: number }) {
  const { t, lang } = useSite();
  const { ref, seen } = useSeen<HTMLDivElement>();
  const most = countries[0][1];
  return (
    <section className="tint">
      <div className="wrap pad split">
        <div className="split-head">
          <h2>{t.countriesTitle(countries.length)}</h2>
          {returned > 0 && <p className="lead">{t.returnedCount(returned)}</p>}
        </div>
        <div className="bars" ref={ref} data-seen={seen}>
          {countries.map(([name, total], i) => (
            <SiteLink key={name} href={candidatesWith('country', name)} style={{ '--i': i, '--size': total / most } as React.CSSProperties}>
              <span>{translateValue(name, lang)}</span>
              <span className="bar" aria-hidden="true"><i /></span>
              <b>{total}</b>
            </SiteLink>
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileApp({ people }: { people: Candidate[] }) {
  const { t, lang } = useSite();
  return (
    <section className="wrap app-wrap">
      <div className="app">
        <div className="app-text">
          <h2>{t.appTitle}</h2>
          <p>{t.appText}</p>
          <div className="hero-actions">
            <a className="btn btn-navy" href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">Google Play</a>
            <a className="btn btn-navy" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">App Store</a>
          </div>
        </div>
        <div className="handset" aria-hidden="true">
          <div>
            <p><img src="/site/logo.webp" alt="" width={26} height={34} />{t.pageNames.candidates}</p>
            {people.map((c) => (
              <span key={c.id} className="handset-row"><PersonPhoto candidate={c} /><span><b>{jobName(c.job, lang)}</b>{translateValue(c.country, lang)}</span></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage({ newest, jobs, countries, returned }: HomePageProps) {
  const { t } = useSite();
  return (
    <>
      <Hero jobs={jobs} countries={countries} />
      {jobs.length > 0 && <Jobs jobs={jobs} />}
      {newest.length > 0 && (
        <section className="wrap pad">
          <div className="section-head">
            <h2>{t.newTitle}</h2>
            <SiteLink href="/candidates" className="more">{t.seeAll}<Icon name="arrow" className="flip" /></SiteLink>
          </div>
          <SwipeDeck list={newest} />
          <div className="people people-new" data-deck={newest.length > 3}>
            {newest.slice(0, 4).map((c, i) => <CandidateCard key={c.id} list={newest} index={i} />)}
          </div>
        </section>
      )}
      {countries.length > 0 && <Countries countries={countries} returned={returned} />}
      <MobileApp people={newest.slice(0, 3)} />
    </>
  );
}
