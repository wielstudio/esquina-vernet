'use client';

import React, { useRef } from 'react';
import { buildWhatsAppUrl } from '@/lib/site-store';
import { PROMOS, type PromoItem } from '@/lib/promos';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';
import { ScrollReveal } from './ScrollReveal';

function PromoCard({ promo }: { promo: PromoItem }) {
  const p = promo.palette;
  return (
    <article
      className={`promo-card promo-card-${promo.style}`}
      style={
        {
          '--bg': p.bg,
          '--bg2': p.bg2,
          '--accent': p.accent,
          '--accent2': p.accent2,
          '--ink': p.ink,
        } as React.CSSProperties
      }
    >
      <div className="promo-media">
        <img
          src={promo.image}
          alt={promo.imageAlt}
          loading="lazy"
          draggable={false}
        />
        {promo.badge && <span className="promo-badge">{promo.badge}</span>}
        {promo.pastEdition && (
          <span className="promo-past">Edición anterior</span>
        )}
      </div>

      <div className="promo-body">
        <span className="promo-kicker">{promo.kicker}</span>
        <h3 className="promo-title">{promo.title}</h3>
        {promo.date && <p className="promo-date">{promo.date}</p>}
        <ul className="promo-lines">
          {promo.lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <a
          href={buildWhatsAppUrl(promo.cta)}
          target="_blank"
          rel="noopener noreferrer"
          className="promo-cta"
        >
          {promo.pastEdition ? 'Consultar próxima fecha' : 'Pedir por WhatsApp'}
        </a>
      </div>

      <style jsx>{`
        .promo-card {
          flex: 0 0 min(82%, 320px);
          scroll-snap-align: start;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 14px;
          color: var(--ink);
          background: linear-gradient(170deg, var(--bg), var(--bg2));
          border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
          transition: transform var(--transition-tactile),
            box-shadow var(--transition-tactile),
            border-color var(--transition-tactile);
        }
        .promo-card:hover {
          transform: translateY(-4px);
          border-color: var(--accent);
          box-shadow: 0 12px 34px
            color-mix(in srgb, var(--accent) 28%, transparent);
        }
        .promo-media {
          position: relative;
          aspect-ratio: 4 / 5;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(
            circle at 50% 40%,
            var(--bg2),
            var(--bg)
          );
          overflow: hidden;
        }
        .promo-media img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .promo-card:hover .promo-media img {
          transform: scale(1.04);
        }
        .promo-badge {
          position: absolute;
          top: 0.7rem;
          left: 0.7rem;
          padding: 0.3rem 0.75rem;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--bg);
          background: var(--accent);
          border-radius: 999px;
        }
        .promo-past {
          position: absolute;
          bottom: 0.7rem;
          right: 0.7rem;
          padding: 0.2rem 0.6rem;
          font-size: 0.66rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #fff;
          background: rgba(0, 0, 0, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.35);
          border-radius: 999px;
        }
        .promo-body {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          flex: 1;
          padding: 1.1rem 1.15rem 1.25rem;
        }
        .promo-kicker {
          font-size: 0.7rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent2);
        }
        .promo-title {
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 600;
          font-size: 1.35rem;
          line-height: 1.1;
          color: var(--accent);
        }
        .promo-date {
          font-size: 0.82rem;
          color: var(--accent2);
        }
        .promo-lines {
          list-style: none;
          flex: 1;
          margin: 0.2rem 0 0.8rem;
          font-size: 0.86rem;
          line-height: 1.45;
          opacity: 0.92;
        }
        .promo-lines li + li {
          margin-top: 0.2rem;
        }
        .promo-cta {
          align-self: flex-start;
          padding: 0.6rem 1.1rem;
          font-size: 0.76rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--bg);
          background: var(--accent);
          border-radius: 999px;
          border: 1px solid var(--accent);
        }
        .promo-cta:hover {
          background: transparent;
          color: var(--accent);
        }

        /* style flavours shared across the unified card */
        .promo-card-neon .promo-title {
          color: #fff;
          text-shadow: 0 0 6px var(--accent), 0 0 16px var(--accent);
        }
        .promo-card-neon {
          box-shadow: 0 0 22px color-mix(in srgb, var(--accent) 18%, transparent);
        }
        .promo-card-solid .promo-title,
        .promo-card-grunge .promo-title,
        .promo-card-chalk .promo-title {
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }
        .promo-card-gala .promo-title {
          font-family: var(--font-script), Georgia, serif;
          font-weight: 400;
          font-size: 1.9rem;
        }
        .promo-card-solid .promo-lines,
        .promo-card-solid .promo-kicker {
          color: var(--accent2);
        }
      `}</style>
    </article>
  );
}

export function PromosCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('article');
    const step = (card?.offsetWidth ?? 320) + 16;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="promos"
      className="section-rule"
      style={{ paddingBlock: '4.5rem', backgroundColor: 'var(--nique-bg)' }}
    >
      <div className="container">
        <ScrollReveal>
          <div className="promos-head">
            <div>
              <span className="nique-eyebrow">Promos</span>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                  color: 'var(--ink-cream)',
                }}
              >
                Lo que se viene en la esquina
              </h2>
              <p style={{ marginTop: '0.6rem', color: 'var(--ink-ash)' }}>
                Karaoke, cumples, delivery y noches especiales. Pedí o
                consultá por WhatsApp.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Promos anteriores"
                className="promos-nav-btn"
              >
                <ChevronLeftIcon size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Promos siguientes"
                className="promos-nav-btn"
              >
                <ChevronRightIcon size={16} />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="promos-track"
            tabIndex={0}
            role="region"
            aria-label="Carrusel de promociones"
          >
            {PROMOS.map((promo) => (
              <PromoCard key={promo.id} promo={promo} />
            ))}
          </div>
        </ScrollReveal>
      </div>

      <style jsx>{`
        .promos-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }
        .promos-track {
          display: flex;
          gap: 1rem;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          padding: 0.5rem 0.25rem 1rem;
        }
        .promos-track::-webkit-scrollbar {
          display: none;
        }
        .promos-nav-btn {
          width: 34px;
          height: 34px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--rule-hairline);
          background: transparent;
          color: var(--ink-cream);
        }
        .promos-nav-btn:hover {
          border-color: var(--accent-sodium);
          color: var(--accent-sodium);
        }
      `}</style>
    </section>
  );
}
