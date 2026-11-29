'use client';

import React, { useState } from 'react';
import { VENUE_INFO, type ReviewItem } from '@/lib/site-store';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';
import { ScrollReveal } from './ScrollReveal';

interface ReviewsSectionProps {
  reviews: ReviewItem[];
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const [index, setIndex] = useState(0);
  const total = reviews.length;

  const prev = () => setIndex((p) => (p - 1 + total) % total);
  const next = () => setIndex((p) => (p + 1) % total);

  const current = reviews[index] ?? reviews[0];

  return (
    <section
      className="section-rule"
      style={{
        paddingBlock: '4.5rem',
        backgroundColor: 'var(--paper-charcoal)',
      }}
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
            </div>

            {total > 1 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Reseña anterior"
                  className="rev-nav-btn"
                >
                  <ChevronLeftIcon size={16} />
                </button>
                <span
                  className="font-mono-program"
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--ink-dim)',
                    minWidth: '3rem',
                    textAlign: 'center',
                  }}
                >
                  0{index + 1}/0{total}
                </span>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Siguiente reseña"
                  className="rev-nav-btn"
                >
                  <ChevronRightIcon size={16} />
                </button>
              </div>
            )}
          </div>

          {total > 0 && current ? (
            <article className="guestbook-entry">
              <p
                className="font-display"
                style={{
                  fontSize: 'clamp(1.4rem, 2.3vw, 1.9rem)',
                  lineHeight: 1.32,
                  color: 'var(--ink-cream)',
                  maxWidth: '48ch',
                  marginBottom: '1.25rem',
                }}
              >
                “{current.texto}”
              </p>
              <div
                className="font-mono-program"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-brass)',
                }}
              >
                <span>{current.autor}</span>
                <span>·</span>
                <span>{current.fuente}</span>
                {current.fecha && (
                  <>
                    <span>·</span>
                    <span style={{ color: 'var(--ink-dim)' }}>{current.fecha}</span>
                  </>
                )}
              </div>
            </article>
          ) : (
            <div className="guestbook-entry">
              <p
                style={{
                  color: 'var(--ink-ash)',
                  fontSize: '0.98rem',
                  maxWidth: '58ch',
                  marginBottom: '1.35rem',
                }}
              >
                Las reseñas reales de quienes pasan por Av. Vernet 101 viven en
                Google Maps y en{' '}
                <strong style={{ color: 'var(--ink-cream)' }}>
                  {VENUE_INFO.instagramHandle}
                </strong>
                . También pueden sumarse reseñas verificadas desde{' '}
                <a
                  href="/admin"
                  style={{
                    color: 'var(--accent-sodium)',
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px',
                  }}
                >
                  /admin
                </a>
                .
              </p>
              <a
                href={VENUE_INFO.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-secondary"
              >
                Leer reseñas en Google Maps
              </a>
            </div>
          )}
        </ScrollReveal>
      </div>

      <style jsx>{`
        .guestbook-entry {
          padding: 2rem;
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
