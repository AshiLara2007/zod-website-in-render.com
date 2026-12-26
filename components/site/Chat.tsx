'use client';

import React, { useEffect, useRef, useState } from 'react';
import { WHATSAPP_LABEL, whatsappLink } from '../../lib/site';
import { trackLead, useSite } from './context';
import { Icon } from './icons';

interface Message {
  from: 'visitor' | 'assistant';
  text: string;
  failed?: boolean;
}

export function Chat({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const { t, lang } = useSite();
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState('');
  const [waiting, setWaiting] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => { if (open) input.current?.focus({ preventScroll: true }); }, [open]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [messages, waiting]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const message = question.trim();
    if (!message || waiting) return;
    setMessages((all) => [...all, { from: 'visitor', text: message }]);
    setQuestion('');
    setWaiting(true);
    trackLead('Chatbot', message.slice(0, 40));
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, language: lang }),
      });
      const { text } = await res.json();
      if (!text) throw new Error('No answer');
      setMessages((all) => [...all, { from: 'assistant', text }]);
    } catch {
      setMessages((all) => [...all, { from: 'assistant', text: t.chatFallback, failed: true }]);
    } finally {
      setWaiting(false);
    }
  };

  return (
    <div className="chat" data-open={open}>
      {open && (
        <section className="chat-box" aria-label={t.assistant} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
          <header>
            <h2>{t.assistant}</h2>
            <button type="button" onClick={() => setOpen(false)} aria-label={t.close}><Icon name="close" /></button>
          </header>
          <div className="chat-log" role="log">
            <p data-from="assistant">{t.chatHello}</p>
            {messages.map((m, i) => (
              <p key={i} data-from={m.from} dir="auto">
                {m.text}
                {m.failed && <> <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" dir="ltr">{WHATSAPP_LABEL}</a></>}
              </p>
            ))}
            {waiting && <p data-from="assistant" className="chat-dots"><i /><i /><i /></p>}
            <div ref={end} />
          </div>
          <form onSubmit={send}>
            <input
              ref={input} value={question} onChange={(e) => setQuestion(e.target.value)} maxLength={500}
              placeholder={t.chatHint} aria-label={t.chatHint}
            />
            <button type="submit" className="btn btn-orange" disabled={waiting} aria-label={t.send}>
              <Icon name="arrow" className="flip" />
            </button>
          </form>
        </section>
      )}
      <button type="button" className="chat-open" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t.askAssistant}>
        <Icon name={open ? 'close' : 'chat'} size={26} />
      </button>
    </div>
  );
}
