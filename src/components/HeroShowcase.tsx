'use client';

import React, { useEffect, useState } from 'react';
import { PROMOS, type PromoArtId } from '@/lib/promos';
import { PromoArt } from './PromoArt';

type Slide =
  | { kind: 'photo'; src: string; alt: string; caption: string }
  | { kind: 'promo'; id: PromoArtId; caption: string };

const promo = (id: PromoArtId): Slide => {
  const p = PROMOS.find((item) => item.id === id)!;
  return { kind: 'promo', id, caption: p.title };
};

// Venue photos interleaved with current promo artwork.
const SLIDES: Slide[] = [
  { kind: 'photo', src: '/venue/esquina.webp', alt: 'La esquina de Av. Vernet 101 de noche', caption: 'La esquina · Av. Vernet 101' },
  promo('promo-fiesta'),
  { kind: 'photo', src: '/venue/barra.webp', alt: 'La barra de Esquina Vernet', caption: 'La barra' },
  promo('stand-up'),
  { kind: 'photo', src: '/products/pizza-fugazzeta.webp', alt: 'Pizza fugazzeta recién salida del horno', caption: 'Pizzas a la piedra' },
  promo('cumple-karaoke'),
  { kind: 'photo', src: '/products/burgers-gratinadas.webp', alt: 'Burgers gratinadas con papas', caption: 'Burgers de la casa' },
  promo('delivery-burgers'),
];

const INTERVAL_MS = 4000;

export function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(
      () => setActive((i) => (i + 1) % SLIDES.length),
      INTERVAL_MS
    );
    return () => window.clearTimeout(t);
  }, [active, paused]);

  return (
    <div
      className="showcase"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Fotos del local y promos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="stage">
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`slide slide-${slide.kind} ${i === active ? 'is-active' : ''}`}
            aria-hidden={i !== active}
          >
            {slide.kind === 'photo' ? (
              <img src={slide.src} alt={slide.alt} loading={i === 0 ? 'eager' : 'lazy'} />
            ) : (
              <PromoArt id={slide.id} label={slide.caption} />
            )}
          </div>
        ))}
        <span className="caption font-mono-program" aria-live="polite">
          {SLIDES[active].kind === 'promo' ? 'Promo · ' : ''}
          {SLIDES[active].caption}
        </span>
      </div>

      <div className="dots" role="tablist" aria-label="Elegir imagen">
        {SLIDES.map((slide, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={`Ver ${slide.caption}`}
            className={`dot ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>

      <style jsx>{`
        .showcase {
          width: 100%;
          max-width: 560px;
          margin-inline: auto;
        }
        .stage {
          position: relative;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          background: #0b0b0b;
        }
        .slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          transform: scale(1.04);
          transition: opacity 900ms ease, transform 4.5s ease-out;
          pointer-events: none;
        }
        .slide.is-active {
          opacity: 1;
          transform: scale(1);
          pointer-events: auto;
        }
        .slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .slide :global(.art) {
          width: 100%;
          height: 100%;
        }
        @media (min-width: 1000px) {
          .stage {
            aspect-ratio: 1 / 1;
          }
          .slide-promo {
            display: flex;
            justify-content: center;
            background: radial-gradient(
              circle at 50% 40%,
              rgba(250, 206, 141, 0.12),
              #0b0b0b 70%
            );
          }
          .slide-promo :global(.art) {
            width: auto;
            aspect-ratio: 4 / 5;
          }
        }
        .caption {
          position: absolute;
          left: 0.8rem;
          bottom: 0.8rem;
          z-index: 2;
          max-width: calc(100% - 1.6rem);
          padding: 0.3rem 0.7rem;
          font-size: 0.66rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--ink-cream, #fff);
          background: rgba(5, 5, 5, 0.72);
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 999px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .dots {
          display: flex;
          justify-content: center;
          gap: 0.45rem;
          margin-top: 0.9rem;
        }
        .dot {
          width: 8px;
          height: 8px;
          padding: 0;
          border-radius: 999px;
          border: 0;
          background: rgba(255, 255, 255, 0.25);
          cursor: pointer;
          transition: width var(--transition-tactile),
            background-color var(--transition-tactile);
        }
        .dot:hover {
          background: rgba(250, 206, 141, 0.7);
        }
        .dot.is-active {
          width: 22px;
          background: var(--nique-primary, #face8d);
        }
        @media (prefers-reduced-motion: reduce) {
          .slide {
            transition: none;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}
