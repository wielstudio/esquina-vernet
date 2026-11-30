'use client';

import { asset } from '@/lib/asset';
import React from 'react';
import { buildWhatsAppUrl, RESERVE_MESSAGE } from '@/lib/site-store';
import { HeroShowcase } from './HeroShowcase';
import { ScrollReveal } from './ScrollReveal';

interface HeroProps {
  facadeImageUrl?: string;
}

export function Hero({ facadeImageUrl }: HeroProps) {
  const hasRealPhoto = Boolean(facadeImageUrl && facadeImageUrl.trim().length > 0);

  return (
    <section
      id="inicio"
      style={{
        backgroundColor: 'var(--nique-bg)',
        borderBottom: '1px solid var(--nique-border)',
      }}
    >
      {/* Nique Signature Full-Screen Atmospheric Hero */}
      {/* INTERNAL NOTE: Replace architectural stage with the verified nighttime facade photograph of Esquina Vernet (Av. Vernet 101). */}
      <div className="nique-hero-canvas">
        <div
          className="nique-hero-bg"
          aria-hidden="true"
          style={{ backgroundImage: `url('${asset('/background.svg')}')` }}
        />
        {hasRealPhoto ? (
          <>
            <img
              src={facadeImageUrl}
              alt="Fachada nocturna de Esquina Vernet en Av. Vernet 101, Parque Chacabuco, Buenos Aires"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                zIndex: 0,
              }}
            />
            <div className="nique-hero-scrim" aria-hidden="true" />
          </>
        ) : (
          <div className="nique-hero-scrim" aria-hidden="true" />
        )}

        <div className="nique-hero-center">
          <ScrollReveal className="nique-hero-copy">
            <img
              src={asset('/logos/esquina-vernet-classic.svg')}
              alt="Esquina Vernet Bar"
              className="nique-hero-logo"
              width={520}
              height={446}
            />
            <h1 className="nique-hero-title">
              Esta esquina no se termina cuando termina la cena.
            </h1>

            <p className="nique-hero-subtitle">
              Pizzas, burgers, tapeos, tragos y noches con escenario. Un bar de
              barrio para venir con hambre y quedarse por lo que pasa después.
            </p>

            <div className="nique-hero-actions">
              <a
                href={buildWhatsAppUrl(RESERVE_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-primary"
              >
                Reservar mesa
              </a>
              <a href="#shows" className="btn-editorial-secondary">
                Ver próximos shows
              </a>
            </div>

            <p className="nique-hero-location">
              Av. Vernet 101 · Parque Chacabuco · Buenos Aires
            </p>
          </ScrollReveal>
          <ScrollReveal className="nique-hero-showcase" delayMs={150}>
            <HeroShowcase />
          </ScrollReveal>
        </div>
      </div>

      <style jsx>{`
        .nique-hero-canvas {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2.25rem 1.5rem 3rem;
          overflow: hidden;
          background: radial-gradient(
              circle at 50% 35%,
              rgba(250, 206, 141, 0.08),
              transparent 58%
            ),
            #050505;
        }
        /* Line-art city illustration (public/background.svg), inverted for the dark theme */
        .nique-hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: 70% center;
          background-repeat: no-repeat;
          filter: invert(1) sepia(0.35) saturate(1.4);
          opacity: 0.3;
          z-index: 0;
        }
        .nique-hero-scrim {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at 50% 50%,
            rgba(5, 5, 5, 0.72) 0%,
            rgba(5, 5, 5, 0.38) 55%,
            rgba(5, 5, 5, 0.7) 100%
          );
          z-index: 1;
        }
        .nique-hero-center {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1280px;
          margin-inline: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
          text-align: center;
        }
        .nique-hero-center :global(.nique-hero-showcase) {
          width: 100%;
          max-width: 360px;
        }
        .nique-hero-logo {
          display: block;
          width: clamp(110px, 30vw, 150px);
          height: auto;
          margin: 0 auto 1.25rem;
          filter: drop-shadow(0 0 22px rgba(227, 174, 87, 0.18));
          animation: hero-logo-float 7s ease-in-out infinite;
          transition: filter var(--transition-slow);
        }
        .nique-hero-logo:hover {
          filter: drop-shadow(0 0 32px rgba(227, 174, 87, 0.42));
        }
        @keyframes hero-logo-float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        @media (min-width: 1000px) {
          .nique-hero-center {
            flex-direction: row;
            justify-content: space-between;
            gap: 3.5rem;
            text-align: left;
          }
          .nique-hero-center :global(.nique-hero-showcase) {
            flex: 0 0 min(40%, 480px);
            max-width: none;
          }
          .nique-hero-logo {
            margin-inline: 0;
          }
          .nique-hero-center :global(.nique-hero-copy) {
            flex: 1 1 0;
            min-width: 0;
          }
          /* !important: these base rules are declared later in this block */
          .nique-hero-title {
            font-size: clamp(2.6rem, 4.1vw, 4.2rem) !important;
          }
          .nique-hero-subtitle {
            margin-inline: 0 !important;
          }
          .nique-hero-actions {
            justify-content: flex-start !important;
          }
        }
        @media (max-width: 639px) {
          .nique-hero-canvas {
            padding: 1.75rem 1.25rem 2.5rem;
          }
          .nique-hero-center {
            gap: 2.5rem;
          }
          .nique-hero-title {
            font-size: clamp(2.1rem, 9vw, 2.6rem) !important;
            margin-bottom: 1rem !important;
          }
          .nique-hero-subtitle {
            font-size: 1rem !important;
            margin-bottom: 1.5rem !important;
          }
          .nique-hero-actions {
            flex-direction: column;
            align-items: stretch;
          }
          .nique-hero-actions :global(a) {
            justify-content: center;
          }
          .nique-hero-logo {
            width: 96px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .nique-hero-logo {
            animation: none;
          }
        }
        .nique-hero-title {
          font-family: 'Chillax', var(--font-sans), sans-serif;
          font-weight: 500;
          font-size: clamp(2.75rem, 6.2vw, 5.75rem);
          line-height: 1.02;
          color: var(--nique-white);
          margin-bottom: 1.5rem;
        }
        .nique-hero-subtitle {
          font-size: clamp(1.05rem, 1.5vw, 1.35rem);
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.78);
          max-width: 600px;
          margin-inline: auto;
          margin-bottom: 2.25rem;
        }
        .nique-hero-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.85rem;
          margin-bottom: 1.85rem;
        }
        .nique-hero-location {
          font-size: 0.78rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.55);
        }
      `}</style>
    </section>
  );
}
