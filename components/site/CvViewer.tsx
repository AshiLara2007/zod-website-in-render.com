'use client';

import React, { useEffect, useRef, useState } from 'react';
import { type Candidate, cvDownloadUrl, cvUrl } from '../../lib/candidates';
import { whatsappLink } from '../../lib/site';
import { Facts, PersonPhoto } from './Candidate';
import { hireLink, trackLead, useSite } from './context';
import { jobName, translateValue } from './copy';
import { Icon } from './icons';

const ZOOMS = [1, 1.6, 2.4];
const DISMISS_PX = 110;

/** One CV with zoom. Used in the pop-up viewer and on a candidate's own page. */
export function CvDocument({ candidate: c }: { candidate: Candidate }) {
  const { t } = useSite();
  const [zoom, setZoom] = useState(0);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const image = useRef<HTMLImageElement>(null);

  // A cached picture can finish loading before React starts listening.
  useEffect(() => { if (image.current?.complete && image.current.naturalWidth) setState('ready'); }, []);

  if (!c.cvKind || state === 'failed') {
    return (
      <div className="cv-missing">
        <Icon name="file" size={48} />
        <p>{t.cvMissing}</p>
        <a className="btn btn-orange" href={whatsappLink(`${t.cvOf(c.name)} ${c.ref}`)} target="_blank" rel="noopener noreferrer">
          <Icon name="chat" size={20} />{t.whatsappUs}
        </a>
      </div>
    );
  }
  if (c.cvKind === 'pdf') {
    return (
      <div className="cv-pdf">
        <iframe src={cvUrl(c.id)} title={t.cvOf(c.name)} />
        <a className="btn btn-line" href={cvUrl(c.id)} target="_blank" rel="noopener noreferrer">{t.openPdf}</a>
      </div>
    );
  }
  return (
    <div className="cv-image" data-state={state}>
      <div className="cv-scroll" tabIndex={0} role="group" aria-label={t.cvOf(c.name)}>
        <img
          ref={image}
          src={cvUrl(c.id)}
          alt={t.cvOf(c.name)}
          style={{ width: `${ZOOMS[zoom] * 100}%` }}
          onLoad={() => setState('ready')}
          onError={() => setState('failed')}
          onDoubleClick={() => setZoom((zoom + 1) % ZOOMS.length)}
        />
      </div>
      <div className="cv-zoom">
        <button type="button" onClick={() => setZoom(zoom - 1)} disabled={zoom === 0} aria-label={t.zoomOut}><Icon name="minus" /></button>
        <button type="button" onClick={() => setZoom(zoom + 1)} disabled={zoom === ZOOMS.length - 1} aria-label={t.zoomIn}><Icon name="plus" /></button>
      </div>
    </div>
  );
}

interface CvViewerProps {
  list: Candidate[];
  index: number;
  onMove: (index: number) => void;
  onClose: () => void;
}

/** Desktop: CV beside the details. Phone: a sheet that you can pull down to close. */
export function CvViewer({ list, index, onMove, onClose }: CvViewerProps) {
  const { t, lang } = useSite();
  const dialog = useRef<HTMLDialogElement>(null);
  const dragFrom = useRef<number | null>(null);
  const [pull, setPull] = useState(0);
  const c = list[index];

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      element?.close();
    };
  }, []);
  useEffect(() => { trackLead('View CV', c.name); }, [c.name]);

  const drop = () => {
    if (pull > DISMISS_PX) onClose();
    else setPull(0);
    dragFrom.current = null;
  };

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label={t.cvOf(c.name)}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={pull ? { transform: `translateY(${pull}px)`, transition: 'none' } : undefined}
    >
      <div className="viewer-in">
        <div
          className="viewer-head"
          onPointerDown={(e) => {
            if (e.pointerType === 'mouse' || (e.target as Element).closest('button')) return;
            dragFrom.current = e.clientY;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => { if (dragFrom.current !== null) setPull(Math.max(0, e.clientY - dragFrom.current)); }}
          onPointerUp={drop}
          onPointerCancel={drop}
        >
          <span className="viewer-grip" aria-hidden="true" />
          <PersonPhoto key={c.id} candidate={c} />
          <div>
            <h2><bdi>{c.name}</bdi></h2>
            <p>{jobName(c.job, lang)}{t.comma}{translateValue(c.country, lang)}</p>
          </div>
          <button type="button" className="round" onClick={onClose} aria-label={t.close}><Icon name="close" /></button>
        </div>
        <div className="viewer-doc" key={c.id}><CvDocument candidate={c} /></div>
        <div className="viewer-side">
          <Facts candidate={c} />
          <div className="viewer-actions">
            <a className="btn btn-orange" href={hireLink(c, lang, t)} target="_blank" rel="noopener noreferrer" onClick={() => trackLead('Hire', c.name)}>
              <Icon name="chat" size={20} />{t.hireOnWhatsapp}
            </a>
            {c.cvKind && (
              <a className="btn btn-line" href={cvDownloadUrl(c.id)} download onClick={() => trackLead('Download CV', c.name)}>
                <Icon name="download" size={20} />{t.download}
              </a>
            )}
          </div>
          {list.length > 1 && (
            <div className="viewer-move">
              <button type="button" className="round" disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={t.previous}>
                <Icon name="arrow" className="flip-back" />
              </button>
              <span dir="ltr">{index + 1} / {list.length}</span>
              <button type="button" className="round" disabled={index === list.length - 1} onClick={() => onMove(index + 1)} aria-label={t.next}>
                <Icon name="arrow" className="flip" />
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
