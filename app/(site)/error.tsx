'use client';

import { useSite } from '../../components/site/context';
import { whatsappLink } from '../../lib/site';

export default function ErrorPage({ reset }: { reset: () => void }) {
  const { t } = useSite();
  return (
    <section className="page-head peach message">
      <div className="wrap">
        <h1>{t.errorTitle}</h1>
        <p>{t.errorText}</p>
        <div className="hero-actions">
          <button type="button" className="btn btn-navy" onClick={reset}>{t.retry}</button>
          <a className="btn btn-line" href={whatsappLink()} target="_blank" rel="noopener noreferrer">{t.messageUs}</a>
        </div>
      </div>
    </section>
  );
}
