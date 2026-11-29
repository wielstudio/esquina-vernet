'use client';

import React, { useEffect, useState } from 'react';
import { buildWhatsAppUrl, VENUE_INFO } from '@/lib/site-store';
import { ArrowUpIcon, ChatIcon, CloseIcon, WhatsAppIcon } from './Icons';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'bot',
    text: '¡Hola! Soy el asistente de Esquina Vernet (Av. Vernet 101, Parque Chacabuco). ¿En qué te puedo ayudar?',
  },
];

const QUICK_REPLIES = [
  {
    label: '¿Dónde queda?',
    answer: `Estamos en ${VENUE_INFO.fullAddress}. Podés abrir el mapa en la sección Contacto.`,
  },
  {
    label: '¿Cómo reservo mesa?',
    answer:
      'Completá el formulario en Reservas y te confirmamos disponibilidad por WhatsApp al +54 9 11 6408-8664.',
  },
  {
    label: 'Próximos shows',
    answer:
      'Publicamos la agenda en la sección Shows y en Instagram @esquinavernet.',
  },
  {
    label: 'Consultar carta',
    answer:
      'Podés pedirnos la carta vigente directo por WhatsApp mientras actualizamos el impreso digital.',
  },
];

export function FloatingUtilities() {
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleQuickReply = (q: { label: string; answer: string }) => {
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: q.label },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: q.answer },
    ]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const reply =
      'Gracias por escribirnos. Para atención directa sobre mesas, carta o shows, escribinos por WhatsApp al +54 9 11 6408-8664.';

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `b-${Date.now() + 1}`, sender: 'bot', text: reply },
    ]);
    setInput('');
  };

  const whatsappUrl = buildWhatsAppUrl(
    'Hola Esquina Vernet, quiero hacer una consulta.'
  );

  return (
    <>
      {chatOpen && (
        <aside
          aria-label="Asistente de Esquina Vernet"
          style={{
            position: 'fixed',
            right: '1.25rem',
            bottom: '5.25rem',
            zIndex: 70,
            width: 'min(360px, calc(100vw - 2.5rem))',
            backgroundColor: 'var(--paper-charcoal)',
            border: '1px solid var(--rule-strong)',
            boxShadow: '0 24px 48px rgba(0, 0, 0, 0.65)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0.85rem 1rem',
              background: 'var(--paper-warm)',
              borderBottom: '1px solid var(--rule-hairline)',
            }}
          >
            <div>
              <strong style={{ fontSize: '0.9rem', display: 'block' }}>
                Asistente Esquina Vernet
              </strong>
              <span
                className="font-mono-program"
                style={{ fontSize: '0.68rem', color: 'var(--accent-brass)' }}
              >
                AV. VERNET 101 · PARQUE CHACABUCO
              </span>
            </div>
            <button
              type="button"
              aria-label="Cerrar asistente"
              onClick={() => setChatOpen(false)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--ink-ash)',
                padding: '0.25rem',
              }}
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <div
            style={{
              padding: '1rem',
              maxHeight: '260px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}
          >
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  padding: '0.6rem 0.8rem',
                  fontSize: '0.84rem',
                  lineHeight: 1.45,
                  backgroundColor:
                    m.sender === 'user'
                      ? 'var(--accent-oxblood-deep)'
                      : 'var(--paper-black)',
                  border:
                    m.sender === 'user'
                      ? '1px solid var(--accent-oxblood)'
                      : '1px solid var(--rule-hairline)',
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '0 1rem 0.75rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.4rem',
            }}
          >
            {QUICK_REPLIES.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => handleQuickReply(q)}
                style={{
                  fontSize: '0.73rem',
                  padding: '0.3rem 0.6rem',
                  background: 'var(--paper-black)',
                  border: '1px solid var(--rule-hairline)',
                  color: 'var(--ink-ash)',
                }}
              >
                {q.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            style={{
              display: 'flex',
              gap: '0.5rem',
              padding: '0.75rem 1rem',
              borderTop: '1px solid var(--rule-hairline)',
            }}
          >
            <input
              type="text"
              placeholder="Escribí tu consulta..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                flex: 1,
                padding: '0.5rem 0.75rem',
                border: '1px solid var(--rule-hairline)',
                background: 'var(--paper-black)',
                fontSize: '0.85rem',
              }}
            />
            <button
              type="submit"
              className="btn-editorial-primary"
              style={{ padding: '0.5rem 0.85rem', fontSize: '0.8rem' }}
            >
              Enviar
            </button>
          </form>
        </aside>
      )}

      <div
        style={{
          position: 'fixed',
          right: '1.25rem',
          bottom: '1.25rem',
          zIndex: 65,
          display: 'flex',
          alignItems: 'center',
          gap: '0.55rem',
        }}
      >
        {showTop && (
          <button
            type="button"
            aria-label="Volver arriba"
            title="Volver arriba"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fab-btn"
          >
            <ArrowUpIcon size={17} />
          </button>
        )}

        <button
          type="button"
          aria-label="Abrir asistente virtual"
          title="Asistente Esquina Vernet"
          onClick={() => setChatOpen((prev) => !prev)}
          className="fab-btn"
        >
          <ChatIcon size={18} />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir por WhatsApp"
          title="WhatsApp Esquina Vernet"
          className="fab-btn fab-whatsapp"
        >
          <WhatsAppIcon size={19} />
        </a>
      </div>

      <style jsx>{`
        .fab-btn {
          width: 44px;
          height: 44px;
          border-radius: 2px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--paper-charcoal);
          border: 1px solid var(--rule-strong);
          color: var(--ink-cream);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.5);
        }
        .fab-btn:hover {
          transform: translateY(-2px);
          border-color: var(--accent-sodium);
          color: var(--accent-sodium);
        }
        .fab-whatsapp {
          background: var(--accent-sodium);
          color: #110e0b;
          border-color: var(--accent-sodium);
        }
        .fab-whatsapp:hover {
          background: var(--ink-cream);
          border-color: var(--ink-cream);
          color: #110e0b;
        }
      `}</style>
    </>
  );
}
