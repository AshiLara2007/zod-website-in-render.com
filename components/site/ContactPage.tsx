'use client';

import { EMAIL, MAPS_EMBED_URL, MAPS_URL, PHONE_LABEL, WHATSAPP_LABEL, whatsappLink } from '../../lib/site';
import { useSite } from './context';
import { Icon } from './icons';

export function ContactPage() {
  const { t, openChat } = useSite();
  const ways = [
    { label: t.whatsapp, value: WHATSAPP_LABEL, href: whatsappLink() },
    { label: t.phone, value: PHONE_LABEL, href: `tel:${PHONE_LABEL.replace(/\s/g, '')}` },
    { label: t.email, value: EMAIL, href: `mailto:${EMAIL}` },
  ];
  return (
    <>
      <section className="contact">
        <div className="wrap">
          <div className="contact-text">
            <h1>{t.contactTitle}</h1>
            <p>{t.contactText}</p>
            <div className="hero-actions">
              <a className="btn btn-orange" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={22} />{t.messageUs}</a>
              <button type="button" className="btn btn-ghost" onClick={openChat}>{t.askAssistant}</button>
            </div>
          </div>
          <div className="contact-ways">
            {ways.map(({ label, value, href }) => (
              <a key={label} href={href}><span>{label}</span><b dir="ltr">{value}</b></a>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap pad map">
        <div className="section-head">
          <h2>{t.mapTitle}</h2>
          <a className="more" href={MAPS_URL} target="_blank" rel="noopener noreferrer">{t.openMap}<Icon name="arrow" className="flip" /></a>
        </div>
        <iframe src={MAPS_EMBED_URL} title={t.mapTitle} loading="lazy" allowFullScreen />
      </section>
    </>
  );
}
