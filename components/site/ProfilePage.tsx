'use client';

import { type Candidate, cvDownloadUrl } from '../../lib/candidates';
import { Facts, PersonPhoto } from './Candidate';
import { hireLink, SiteLink, trackLead, useSite } from './context';
import { jobName, translateValue } from './copy';
import { CvDocument } from './CvViewer';
import { Icon } from './icons';

export function ProfilePage({ candidate: c }: { candidate: Candidate }) {
  const { t, lang } = useSite();
  return (
    <>
      <section className="page-head peach">
        <div className="wrap profile-head">
          <PersonPhoto candidate={c} />
          <div>
            <SiteLink href="/candidates" className="more"><Icon name="arrow" className="flip-back" />{t.backToAll}</SiteLink>
            <h1><bdi>{c.name}</bdi></h1>
            <p>{jobName(c.job, lang)}{t.comma}{translateValue(c.country, lang)}</p>
          </div>
        </div>
      </section>
      <div className="wrap pad profile">
        <div className="profile-doc"><CvDocument candidate={c} /></div>
        <div className="profile-side">
          <Facts candidate={c} />
          <a className="btn btn-orange" href={hireLink(c, lang, t)} target="_blank" rel="noopener noreferrer" onClick={() => trackLead('Hire', c.name)}>
            <Icon name="chat" size={20} />{t.hireOnWhatsapp}
          </a>
          {c.cvKind && <a className="btn btn-line" href={cvDownloadUrl(c.id)} download><Icon name="download" size={20} />{t.download}</a>}
        </div>
      </div>
    </>
  );
}

export function CandidateGone() {
  const { t } = useSite();
  return (
    <section className="page-head peach message">
      <div className="wrap"><h1>{t.notFound}</h1><SiteLink href="/candidates" className="btn btn-navy">{t.seeAll}</SiteLink></div>
    </section>
  );
}
