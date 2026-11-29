'use client';

import React from 'react';
import {
  InfiniteFrameCarousel,
  type CarouselFrameItem,
} from './InfiniteFrameCarousel';
import { ScrollReveal } from './ScrollReveal';

interface HeroProps {
  facadeImageUrl?: string;
  venueGalleryUrls?: string[];
}

const DEFAULT_VENUE_FRAMES: CarouselFrameItem[] = [
  { id: 'vf-1', label: 'Esquina · Av. Vernet 101', tag: 'Imagen del local', aspectRatio: '16/10' },
  { id: 'vf-2', label: 'Salón de noche', tag: 'Archivo visual', aspectRatio: '16/10' },
  { id: 'vf-3', label: 'La barra', tag: 'Imagen del local', aspectRatio: '16/10' },
  { id: 'vf-4', label: 'Noche de barrio', tag: 'Imagen próximamente', aspectRatio: '16/10' },
  { id: 'vf-5', label: 'Vereda y esquina', tag: 'Archivo visual', aspectRatio: '16/10' },
];

export function Hero({ facadeImageUrl, venueGalleryUrls = [] }: HeroProps) {
  const hasRealPhoto = Boolean(facadeImageUrl && facadeImageUrl.trim().length > 0);
  const stripItems: CarouselFrameItem[] =
    venueGalleryUrls.length > 0
      ? venueGalleryUrls.map((url, idx) => ({
          id: `vg-${idx}`,
          label: `Esquina Vernet · ${idx + 1}`,
          tag: 'Imagen del local',
          aspectRatio: '16/10',
          imageUrl: url,
          alt: `Fotografía del local Esquina Vernet ${idx + 1}`,
        }))
      : DEFAULT_VENUE_FRAMES;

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
          <div className="nique-hero-empty-stage" aria-hidden="true">
            <span className="nique-stage-tag">
              FACHADA NOCTURNA · AV. VERNET 101 · CARGAR EN{' '}
              <a
                href="/admin"
                style={{
                  color: 'var(--nique-primary)',
                  textDecoration: 'underline',
                  pointerEvents: 'auto',
                }}
              >
                /ADMIN
              </a>
            </span>
          </div>
        )}

        <div className="nique-hero-center">
          <ScrollReveal>
            <span className="nique-hero-script">
              Parque Chacabuco · Buenos Aires
            </span>

            <h1 className="nique-hero-title">
              Esta esquina no se termina cuando termina la cena.
            </h1>

            <p className="nique-hero-subtitle">
              Pizzas, burgers, tapeos, tragos y noches con escenario. Un bar de
              barrio para venir con hambre y quedarse por lo que pasa después.
            </p>

            <div className="nique-hero-actions">
              <a href="#reservas" className="btn-editorial-primary">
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
        </div>
      </div>

      {/* Continuous Visual Strip after the Hero */}
      <div
        style={{
          paddingBlock: '2.25rem 2.75rem',
          borderTop: '1px solid var(--nique-border)',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '1rem',
            fontSize: '0.75rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--nique-muted)',
          }}
        >
          <span>Archivo visual · Esquina Vernet</span>
          <span>Av. Vernet 101</span>
        </div>
        <InfiniteFrameCarousel
          items={stripItems}
          ariaLabel="Tira visual de Esquina Vernet"
          durationSeconds={72}
          cardWidth="clamp(250px, 25vw, 340px)"
        />
      </div>

      <style jsx>{`
        .nique-hero-canvas {
          position: relative;
          min-height: calc(100vh - 96px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4.5rem 1.5rem 7rem;
          overflow: hidden;
          background: radial-gradient(
              circle at 50% 35%,
              rgba(250, 206, 141, 0.08),
              transparent 58%
            ),
            #050505;
        }
        .nique-hero-scrim {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            circle at 50% 50%,
            rgba(5, 5, 5, 0.45) 0%,
            rgba(5, 5, 5, 0.78) 100%
          );
          z-index: 1;
        }
        .nique-hero-empty-stage {
          position: absolute;
          inset: 1.5rem;
          border: 1px solid var(--nique-border);
          border-radius: 10px;
          display: flex;
          align-items: flex-start;
          justify-content: flex-end;
          padding: 1.15rem 1.35rem;
          pointer-events: none;
        }
        .nique-stage-tag {
          font-size: 0.7rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.48);
        }
        .nique-hero-center {
          position: relative;
          z-index: 2;
          max-width: 980px;
          margin-inline: auto;
          text-align: center;
        }
        .nique-hero-script {
          display: block;
          font-family: var(--font-script), Georgia, serif;
          font-size: clamp(2.6rem, 5.2vw, 5rem);
          line-height: 0.9;
          color: var(--nique-primary);
          margin-bottom: 0.5rem;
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
