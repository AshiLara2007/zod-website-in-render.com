'use client';

import { useSite } from './context';
import { Logo3D } from './Logo3D';

export function AboutPage() {
  const { t } = useSite();
  return (
    <>
      <section className="about">
        <div className="wrap">
          <div className="about-text"><h1>{t.aboutTitle}</h1><p className="lead">{t.aboutText}</p></div>
          <Logo3D />
        </div>
      </section>
      <section className="wrap pad why">
        {t.why.map(({ title, text }) => <div key={title}><h2>{title}</h2><p>{text}</p></div>)}
      </section>
      <section className="tint team">
        <div className="team-photo"><img src="/site/team.webp" alt={t.teamAlt} width={1088} height={893} loading="lazy" /></div>
        <div className="team-text">
          <h2>{t.teamTitle}</h2>
          <ul>{t.team.map(([name, role]) => <li key={name}><b>{name}</b><span>{role}</span></li>)}</ul>
        </div>
      </section>
    </>
  );
}
