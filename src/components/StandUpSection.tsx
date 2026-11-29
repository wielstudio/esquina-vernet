'use client';

import React from 'react';
import { buildWhatsAppUrl, type StandUpEvent } from '@/lib/site-store';
import { InstagramIcon, WhatsAppIcon } from './Icons';
import {
  InfiniteFrameCarousel,
  type CarouselFrameItem,
} from './InfiniteFrameCarousel';
import { ScrollReveal } from './ScrollReveal';

interface StandUpSectionProps {
  events: StandUpEvent[];
  stageGalleryUrls?: string[];
  onReserveShow: (showTitle: string, fecha: string) => void;
}

const DEFAULT_STAGE_FRAMES: CarouselFrameItem[] = [
  { id: 'sf-1', label: 'Noche de Stand Up', tag: 'Archivo visual', aspectRatio: '3/4' },
  { id: 'sf-2', label: 'Escenario Vernet', tag: 'Imagen del local', aspectRatio: '3/4' },
  { id: 'sf-3', label: 'Cena show', tag: 'Imagen próximamente', aspectRatio: '3/4' },
  { id: 'sf-4', label: 'Fechas especiales', tag: 'Archivo visual', aspectRatio: '3/4' },
  { id: 'sf-5', label: 'Afiche de ciclo', tag: 'Imagen próximamente', aspectRatio: '3/4' },
];

export function StandUpSection({
  events,
  stageGalleryUrls = [],
  onReserveShow,
}: StandUpSectionProps) {
  const producerWhatsApp = buildWhatsAppUrl(
    'Hola Esquina Vernet, quiero traer una propuesta de show / stand up.'
  );

  const stageItems: CarouselFrameItem[] =
    stageGalleryUrls.length > 0
      ? stageGalleryUrls.map((url, idx) => ({
          id: `sg-${idx}`,
          label: `Escenario · ${idx + 1}`,
          tag: 'Archivo visual',
          aspectRatio: '3/4',
          imageUrl: url,
          alt: `Registro de escenario en Esquina Vernet ${idx + 1}`,
        }))
      : DEFAULT_STAGE_FRAMES;

  return (
    <section
      id="shows"
      className="section-rule"
      style={{
        paddingBlock: '5.5rem',
        backgroundColor: 'var(--paper-charcoal)',
      }}
    >
      <div className="container">
        <ScrollReveal>
          {/* Poster Wall Header */}
          <div className="stage-header">
            <div>
              <span className="nique-eyebrow">El escenario</span>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                  lineHeight: 0.98,
                  color: 'var(--ink-cream)',
                  maxWidth: '15ch',
                }}
              >
                Cuando baja la luz, sube el escenario.
              </h2>
            </div>

            <div style={{ maxWidth: '40ch' }}>
              <p
                style={{
                  fontSize: '1.02rem',
                  color: 'var(--ink-ash)',
                  lineHeight: 1.7,
                  marginBottom: '1.25rem',
                }}
              >
                Stand up, cenas show y fechas especiales. Mirá qué pasa esta
                semana y reservá antes de que se llene.
              </p>
              <div
                className="font-mono-program"
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-brass)',
                }}
              >
                PROGRAMA EN VIVO · AV. VERNET 101
              </div>
            </div>
          </div>

          {/* Program Board / Poster Wall */}
          <div className="program-board">
            {events.length > 0 ? (
              <div className="program-rows">
                {events.map((ev, idx) => {
                  const isSoldOut = ev.estado === 'Agotado';
                  return (
                    <article key={ev.id} className="program-row">
                      <div className="program-date-col font-mono-program">
                        <span style={{ color: 'var(--accent-brass)', fontSize: '0.7rem' }}>
                          FECHA #{String(idx + 1).padStart(2, '0')}
                        </span>
                        <strong
                          style={{
                            fontSize: '1rem',
                            color: 'var(--ink-cream)',
                            fontWeight: 500,
                          }}
                        >
                          {ev.fecha}
                        </strong>
                        <span style={{ fontSize: '0.8rem', color: 'var(--ink-ash)' }}>
                          {ev.hora} hs
                        </span>
                      </div>

                      <div className="program-title-col">
                        <h3
                          className="font-display"
                          style={{
                            fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)',
                            lineHeight: 1.08,
                            color: 'var(--ink-cream)',
                          }}
                        >
                          {ev.titulo}
                        </h3>
                        {ev.descripcion && (
                          <p
                            style={{
                              fontSize: '0.9rem',
                              color: 'var(--ink-ash)',
                              marginTop: '0.35rem',
                              maxWidth: '48ch',
                            }}
                          >
                            {ev.descripcion}
                          </p>
                        )}
                      </div>

                      <div className="program-action-col">
                        <span
                          className={`program-status font-mono-program ${
                            ev.estado === 'Últimos lugares'
                              ? 'status-sodium'
                              : ev.estado === 'Agotado'
                              ? 'status-oxblood'
                              : 'status-brass'
                          }`}
                        >
                          {ev.estado}
                        </span>

                        <button
                          type="button"
                          disabled={isSoldOut}
                          onClick={() => onReserveShow(ev.titulo, ev.fecha)}
                          className={
                            isSoldOut ? 'btn-soldout' : 'btn-editorial-primary'
                          }
                          style={{ padding: '0.68rem 1.2rem', fontSize: '0.84rem' }}
                        >
                          {isSoldOut ? 'Agotado' : 'Reservar para este show'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="program-empty">
                <div
                  className="font-mono-program"
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-brass)',
                    marginBottom: '1rem',
                  }}
                >
                  PRÓXIMA PROGRAMACIÓN
                </div>
                <p
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)',
                    lineHeight: 1.2,
                    color: 'var(--ink-cream)',
                    maxWidth: '34ch',
                    marginBottom: '1.65rem',
                  }}
                >
                  Estamos preparando las próximas fechas. Seguinos en Instagram o
                  escribinos para enterarte primero.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                  <a
                    href="https://www.instagram.com/esquinavernet/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-secondary"
                  >
                    <InstagramIcon size={17} />
                    @esquinavernet
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Hola Esquina Vernet, quiero enterarme de las próximas fechas de Stand Up.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-secondary"
                  >
                    <WhatsAppIcon size={17} />
                    Escribinos por WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Producer / Comedian Callout */}
          <div className="producer-strip">
            <p
              className="font-display"
              style={{
                fontSize: 'clamp(1.45rem, 2.4vw, 1.95rem)',
                color: 'var(--ink-cream)',
              }}
            >
              ¿Querés traer tu show a Esquina Vernet? Escribinos.
            </p>
            <a
              href={producerWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-secondary"
            >
              <WhatsAppIcon size={17} />
              Contactar programación
            </a>
          </div>
        </ScrollReveal>
      </div>

      {/* Poster-like Event / Stand-Up Gallery Carousel */}
      <div style={{ marginTop: '3.25rem' }}>
        <div
          className="container font-mono-program"
          style={{
            marginBottom: '0.9rem',
            fontSize: '0.68rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--ink-dim)',
          }}
        >
          Muro de afiches · Escenario
        </div>
        <InfiniteFrameCarousel
          items={stageItems}
          ariaLabel="Galería de escenario y afiches de Esquina Vernet"
          durationSeconds={74}
          cardWidth="clamp(210px, 20vw, 280px)"
        />
      </div>

      <style jsx>{`
        .stage-header {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          justify-content: space-between;
          margin-bottom: 3rem;
        }
        @media (min-width: 900px) {
          .stage-header {
            flex-direction: row;
            align-items: flex-end;
          }
        }
        .program-board {
          border-top: 1px solid var(--rule-strong);
          border-bottom: 1px solid var(--rule-strong);
          margin-bottom: 2.25rem;
        }
        .program-rows {
          display: flex;
          flex-direction: column;
        }
        .program-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
          padding-block: 1.85rem;
          border-bottom: 1px solid var(--rule-hairline);
          align-items: center;
          transition: background-color var(--transition-tactile);
        }
        .program-row:last-child {
          border-bottom: none;
        }
        .program-row:hover {
          background-color: rgba(237, 230, 218, 0.02);
        }
        @media (min-width: 860px) {
          .program-row {
            grid-template-columns: 180px 1fr auto;
            gap: 2.5rem;
            padding-inline: 1rem;
          }
        }
        .program-date-col {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .program-action-col {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1rem;
        }
        .program-status {
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.35rem 0.85rem;
          border-radius: 500px;
          border: 1px solid var(--nique-border);
        }
        .status-brass {
          color: var(--accent-brass);
          border-color: var(--rule-brass);
        }
        .status-sodium {
          color: var(--accent-sodium);
          border-color: var(--accent-sodium);
        }
        .status-oxblood {
          color: #d98c96;
          border-color: var(--accent-oxblood);
          background-color: rgba(110, 33, 43, 0.25);
        }
        .btn-soldout {
          padding: 0.68rem 1.2rem;
          font-size: 0.84rem;
          background: transparent;
          border: 1px solid var(--rule-hairline);
          color: var(--ink-dim);
          cursor: not-allowed;
        }
        .program-empty {
          padding: 3rem 0;
        }
        .producer-strip {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1.25rem;
          padding: 1.75rem 2rem;
          background-color: var(--nique-surface);
          border: 1px solid var(--nique-border);
          border-radius: 10px;
        }
      `}</style>
    </section>
  );
}
