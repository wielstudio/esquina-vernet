'use client';

import React, { useRef } from 'react';
import {
  MOCK_REVIEWS,
  VENUE_INFO,
  type ReviewItem,
} from '@/lib/site-store';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';
import { ScrollReveal } from './ScrollReveal';

interface ReviewsSectionProps {
  reviews: ReviewItem[];
}

function Stars({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <span
      role="img"
      aria-label={`${value} de 5 estrellas`}
      style={{ color: 'var(--accent-brass)', letterSpacing: '0.12em' }}
    >
      {'★'.repeat(full)}
      <span style={{ opacity: 0.25 }}>{'★'.repeat(5 - full)}</span>
    </span>
  );
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const items = reviews.length > 0 ? reviews : MOCK_REVIEWS;

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.rev-card');
    const step = (card?.offsetWidth ?? 320) + 16;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      className="section-rule"
      style={{ paddingBlock: '4.5rem', backgroundColor: 'var(--paper-charcoal)' }}
    >
      <div className="container">
        <ScrollReveal>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '2rem',
            }}
          >
            <div>
              <span className="program-stamp" style={{ marginBottom: '0.8rem' }}>
                Libro de visitas
              </span>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                  color: 'var(--ink-cream)',
                }}
              >
                Voces de la esquina
              </h2>
              <p
                style={{
                  marginTop: '0.6rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  flexWrap: 'wrap',
                  color: 'var(--ink-ash)',
                  fontSize: '0.95rem',
                }}
              >
                <strong
                  className="font-display"
                  style={{ color: 'var(--ink-cream)', fontSize: '1.4rem' }}
                >
                  {VENUE_INFO.googleRating.toString().replace('.', ',')}
                </strong>
                <Stars value={VENUE_INFO.googleRating} />
                <span>
                  {VENUE_INFO.googleReviewCount.toLocaleString('es-AR')} reseñas
                  en Google Maps
                </span>
                <span style={{ color: 'var(--ink-dim)' }}>·</span>
                <span>
                  <strong style={{ color: 'var(--ink-cream)' }}>
                    {VENUE_INFO.facebookRecommendPct}%
                  </strong>{' '}
                  lo recomienda en Facebook ({VENUE_INFO.facebookReviewCount}{' '}
                  opiniones)
                </span>
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Reseñas anteriores"
                className="rev-nav-btn"
              >
                <ChevronLeftIcon size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Reseñas siguientes"
                className="rev-nav-btn"
              >
                <ChevronRightIcon size={16} />
              </button>
            </div>
          </div>

          <div ref={trackRef} className="rev-track" tabIndex={0}>
            {items.map((r) => (
              <article key={r.id} className="rev-card">
                {typeof r.rating === 'number' && (
                  <div style={{ marginBottom: '0.75rem' }}>
                    <Stars value={r.rating} />
                  </div>
                )}
                <p
                  style={{
                    flex: 1,
                    fontSize: '1rem',
                    lineHeight: 1.5,
                    color: 'var(--ink-cream)',
                    marginBottom: '1.25rem',
                  }}
                >
                  “{r.texto}”
                </p>
                {r.detalle && (
                  <p
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--ink-dim)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {r.detalle}
                  </p>
                )}
                <div
                  className="font-mono-program"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    fontSize: '0.72rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-brass)',
                  }}
                >
                  <span>{r.autor}</span>
                  <span>·</span>
                  <span>{r.fuente}</span>
                  {r.fecha && (
                    <span style={{ color: 'var(--ink-dim)' }}>· {r.fecha}</span>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <a
              href={VENUE_INFO.mapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-secondary"
            >
              Ver todas las reseñas en Google Maps
            </a>
          </div>
        </ScrollReveal>
      </div>

      <style jsx>{`
        .rev-track {
          display: flex;
          gap: 1rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          padding-bottom: 0.25rem;
        }
        .rev-track::-webkit-scrollbar {
          display: none;
        }
        .rev-card {
          flex: 0 0 min(85%, 340px);
          scroll-snap-align: start;
          display: flex;
          flex-direction: column;
          padding: 1.5rem;
          background-color: var(--nique-bg);
          border: 1px solid var(--nique-border);
          border-radius: 10px;
        }
        .rev-nav-btn {
          width: 34px;
          height: 34px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--rule-hairline);
          background: transparent;
          color: var(--ink-cream);
        }
        .rev-nav-btn:hover {
          border-color: var(--accent-sodium);
          color: var(--accent-sodium);
        }
      `}</style>
    </section>
  );
}
