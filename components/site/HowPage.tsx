'use client';

import React, { useEffect, useRef, useState } from 'react';
import { whatsappLink } from '../../lib/site';
import { useSite } from './context';
import { jobName, translateValue } from './copy';
import { Icon, type IconName, Portrait } from './icons';

const EXAMPLES = [['House Maid', 'Ethiopia'], ['Cook', 'Kenya'], ['Caregiver', 'Sri Lanka']];
const JOURNEY_ICONS: IconName[] = ['file', 'check', 'plane', 'home'];

/** What the phone shows during a step: the list, the message, then the journey. */
function StepScreen({ step }: { step: number }) {
  const { t, lang } = useSite();
  if (step === 0) {
    return (
      <div className="screen">
        {EXAMPLES.map(([job, country], i) => (
          <div key={job} className="handset-row" style={{ '--i': i } as React.CSSProperties}>
            <span className="photo"><Portrait seed={i} /></span>
            <span><b>{jobName(job, lang)}</b>{translateValue(country, lang)}</span>
            {i === 0 && <i className="picked"><Icon name="check" size={18} /></i>}
          </div>
        ))}
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="screen">
        <div className="bubble">
          <Portrait seed={0} />
          <p>{t.hireMessage}<br /><b>{jobName(EXAMPLES[0][0], lang)}</b><br />{translateValue(EXAMPLES[0][1], lang)}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="screen journey">
      {t.journey.map((stop, i) => (
        <div key={stop} style={{ '--i': i } as React.CSSProperties}><i><Icon name={JOURNEY_ICONS[i]} size={20} /></i>{stop}</div>
      ))}
    </div>
  );
}

function Handset({ step }: { step: number }) {
  const { t } = useSite();
  return (
    <div className="phone" aria-hidden="true">
      <p><span className="brand-mark"><img src="/site/logo.webp" alt="" width={24} height={31} /></span>{t.brand}</p>
      <StepScreen key={step} step={step} />
    </div>
  );
}

export function HowPage() {
  const { t } = useSite();
  const [step, setStep] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  // The step in the middle of the window decides what the phone shows.
  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const observer = new IntersectionObserver((entries) => {
      const active = entries.find((entry) => entry.isIntersecting);
      if (active) setStep(items.indexOf(active.target));
    }, { rootMargin: '-45% 0px -45% 0px' });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="how">
        <div className="wrap">
          <div className="how-main">
            <div className="how-head"><h1>{t.howTitle}</h1><p>{t.howText}</p></div>
            <ol className="how-steps" ref={list}>
              {t.steps.map(({ title, text }, i) => (
                <li key={title} data-active={i === step} style={{ '--i': i } as React.CSSProperties}>
                  <div><h2>{title}</h2><p>{text}</p></div>
                  <Handset step={i} />
                </li>
              ))}
            </ol>
          </div>
          <div className="how-phone"><Handset step={step} /></div>
        </div>
      </section>
      <section className="wrap pad split">
        <div className="split-head">
          <h2>{t.faqTitle}</h2>
          <a className="btn btn-navy" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={20} />{t.messageUs}</a>
        </div>
        <div className="faq">
          {t.faq.map(({ q, a }, i) => (
            <details key={q} open={i === 0}><summary>{q}<Icon name="plus" size={22} /></summary><p>{a}</p></details>
          ))}
        </div>
      </section>
    </>
  );
}
