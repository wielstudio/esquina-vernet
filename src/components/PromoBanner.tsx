'use client';

import React, { useEffect, useState } from 'react';
import { buildWhatsAppUrl } from '@/lib/site-store';
import { BANNER_SLIDES } from '@/lib/promos';

const ROTATE_MS = 5600;

/**
 * Thin promo bar shown right below the hero. Rotates three promos, each one
 * dressed with the palette/style of its original flyer (neon, solid, chalk).
 */
export function PromoBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(
      () => setIndex((i) => (i + 1) % BANNER_SLIDES.length),
      ROTATE_MS
    );
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  return (
    <aside
      className="promo-banner"
      aria-label="Promociones de Esquina Vernet"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {BANNER_SLIDES.map((slide, i) => {
        const active = i === index;
        const p = slide.palette;
        return (
          <a
            key={slide.id}
            href={buildWhatsAppUrl(slide.cta)}
            target="_blank"
            rel="noopener noreferrer"
            className={`slide slide-${slide.style} ${active ? 'is-active' : ''}`}
            aria-hidden={active ? undefined : true}
            tabIndex={active ? 0 : -1}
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
            <span className="deco" aria-hidden="true" />
            <span className="inner">
              <span className="eyebrow">{slide.eyebrow}</span>
              <span className="headline">{slide.headline}</span>
              <span className="detail">{slide.detail}</span>
              <span className="badge">{slide.badge}</span>
              <span className="go">Pedir →</span>
            </span>
          </a>
        );
      })}

      <div className="dots" role="tablist" aria-label="Elegir promoción">
        {BANNER_SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Promoción ${i + 1}`}
            className={`dot ${i === index ? 'is-active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>

      {!paused && (
        <span
          key={index}
          className="progress"
          aria-hidden="true"
          style={{ animationDuration: `${ROTATE_MS}ms` }}
        />
      )}

      <style jsx>{`
        .promo-banner {
          position: relative;
          height: 48px;
          overflow: hidden;
          border-top: 1px solid var(--nique-border);
          background: #050505;
        }
        .slide {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          visibility: hidden;
          transform: translateY(100%);
          transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 500ms ease, visibility 0s linear 700ms;
          color: var(--ink);
          background: linear-gradient(100deg, var(--bg), var(--bg2));
          overflow: hidden;
        }
        .slide.is-active {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
          transition-delay: 0s;
        }
        .inner {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.9rem;
          padding-inline: 1rem;
          min-width: 0;
          max-width: 100%;
        }
        .eyebrow {
          display: none;
          font-size: 0.68rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          opacity: 0.85;
          white-space: nowrap;
        }
        .headline {
          font-weight: 600;
          font-size: clamp(0.95rem, 2.6vw, 1.35rem);
          line-height: 1.1;
          letter-spacing: 0.02em;
          color: var(--accent);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .detail {
          display: none;
          font-size: 0.82rem;
          opacity: 0.9;
          white-space: nowrap;
        }
        .badge {
          flex: none;
          font-weight: 700;
          font-size: 0.78rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 0.3rem 0.8rem;
          white-space: nowrap;
        }
        .go {
          display: none;
          flex: none;
          font-size: 0.74rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--accent2);
          transition: transform var(--transition-tactile);
        }
        .slide:hover .go {
          transform: translateX(4px);
        }
        @media (min-width: 720px) {
          .detail,
          .go {
            display: inline;
          }
        }
        @media (min-width: 1000px) {
          .eyebrow {
            display: inline;
          }
        }

        /* ---------- NEON (karaoke / cumple) ---------- */
        .slide-neon .headline {
          font-family: var(--font-script), Georgia, serif;
          font-weight: 400;
          font-size: clamp(1.5rem, 3.4vw, 2.1rem);
          padding-inline: 0.15em;
          /* Neon tube: pale core + soft, low-alpha halo (no hard blotches) */
          color: color-mix(in srgb, var(--accent) 22%, #fff);
          text-shadow: 0 0 1px rgba(255, 255, 255, 0.9),
            0 0 5px color-mix(in srgb, var(--accent) 70%, transparent),
            0 0 14px color-mix(in srgb, var(--accent) 40%, transparent),
            0 0 28px color-mix(in srgb, var(--accent) 18%, transparent);
        }
        .slide-neon .eyebrow {
          color: var(--accent2);
        }
        .slide-neon .badge {
          color: var(--accent2);
          border: 2px solid var(--accent2);
          border-radius: 6px;
          text-shadow: 0 0 6px color-mix(in srgb, var(--accent2) 55%, transparent);
          box-shadow: 0 0 8px color-mix(in srgb, var(--accent2) 45%, transparent),
            inset 0 0 6px color-mix(in srgb, var(--accent2) 35%, transparent);
        }
        .slide-neon .deco {
          position: absolute;
          inset: 0;
          background: radial-gradient(
              circle at 12% 50%,
              var(--accent) 0,
              transparent 22%
            ),
            radial-gradient(circle at 88% 50%, var(--accent2) 0, transparent 20%);
          opacity: 0.22;
        }
        .slide-neon.is-active .headline {
          animation: neon-flicker 4.2s infinite;
        }
        .slide-neon.is-active .badge {
          animation: neon-pulse 1.8s ease-in-out infinite;
        }
        .slide-neon.is-active .deco {
          animation: neon-drift 5s ease-in-out infinite alternate;
        }
        @keyframes neon-flicker {
          0%,
          40%,
          44%,
          100% {
            opacity: 1;
          }
          41% {
            opacity: 0.72;
          }
          42.5% {
            opacity: 0.92;
          }
        }
        @keyframes neon-pulse {
          0%,
          100% {
            box-shadow: 0 0 6px color-mix(in srgb, var(--accent2) 35%, transparent),
              inset 0 0 4px color-mix(in srgb, var(--accent2) 25%, transparent);
          }
          50% {
            box-shadow: 0 0 14px color-mix(in srgb, var(--accent2) 55%, transparent),
              inset 0 0 8px color-mix(in srgb, var(--accent2) 40%, transparent);
          }
        }
        @keyframes neon-drift {
          from {
            transform: translateX(-3%);
          }
          to {
            transform: translateX(3%);
          }
        }

        /* ---------- SOLID (flyer naranja / crema) ---------- */
        .slide-solid .headline {
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.03em;
          color: var(--accent);
        }
        .slide-solid .eyebrow {
          color: var(--accent2);
          font-weight: 600;
        }
        .slide-solid .detail {
          color: var(--accent2);
          font-weight: 500;
        }
        .slide-solid .badge {
          color: var(--bg);
          background: var(--accent);
          border-radius: 999px;
          transform: rotate(-4deg);
          box-shadow: 0 0 0 3px var(--bg), 0 0 0 5px var(--accent);
        }
        .slide-solid .go {
          color: var(--accent2);
          font-weight: 700;
        }
        .slide-solid .deco {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            110deg,
            transparent 40%,
            rgba(255, 255, 255, 0.55) 50%,
            transparent 60%
          );
          transform: translateX(-120%);
        }
        .slide-solid.is-active .deco {
          animation: solid-shine 3.2s ease-in-out 0.6s infinite;
        }
        .slide-solid.is-active .badge {
          animation: solid-pop 1.6s ease-in-out infinite;
        }
        @keyframes solid-shine {
          to {
            transform: translateX(120%);
          }
        }
        @keyframes solid-pop {
          0%,
          100% {
            transform: rotate(-4deg) scale(1);
          }
          50% {
            transform: rotate(3deg) scale(1.1);
          }
        }

        /* ---------- CHALK (pizarra verde / rojo) ---------- */
        .slide-chalk {
          background: radial-gradient(
              circle at 20% 30%,
              rgba(255, 255, 255, 0.05),
              transparent 40%
            ),
            linear-gradient(100deg, var(--bg), var(--bg2));
        }
        .slide-chalk .headline {
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--accent);
          -webkit-text-stroke: 0.6px rgba(255, 255, 255, 0.85);
          text-shadow: 0 0 1px #fff;
        }
        .slide-chalk .eyebrow {
          color: #fff;
          border-bottom: 2px solid var(--accent2);
          padding-bottom: 2px;
        }
        .slide-chalk .badge {
          color: #fff;
          background: var(--accent2);
          clip-path: polygon(
            0 0,
            100% 0,
            92% 50%,
            100% 100%,
            0 100%
          );
          padding-right: 1.3rem;
          transform-origin: left center;
        }
        .slide-chalk .deco {
          position: absolute;
          right: -40px;
          top: -40px;
          width: 160px;
          height: 160px;
          border-radius: 50%;
          background: var(--accent);
          opacity: 0.85;
        }
        .slide-chalk.is-active .badge {
          animation: chalk-sway 2.4s ease-in-out infinite;
        }
        .slide-chalk.is-active .eyebrow {
          animation: chalk-draw 1.2s ease-out both;
        }
        @keyframes chalk-sway {
          0%,
          100% {
            transform: rotate(-2deg);
          }
          50% {
            transform: rotate(2deg);
          }
        }
        @keyframes chalk-draw {
          from {
            clip-path: inset(0 100% 0 0);
          }
          to {
            clip-path: inset(0 0 0 0);
          }
        }

        /* ---------- controls ---------- */
        .dots {
          position: absolute;
          right: 0.75rem;
          bottom: 6px;
          z-index: 3;
          display: flex;
          gap: 6px;
        }
        .dot {
          width: 7px;
          height: 7px;
          padding: 0;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.8);
          background: rgba(0, 0, 0, 0.35);
        }
        .dot:hover {
          background: rgba(255, 255, 255, 0.7);
        }
        .dot.is-active {
          background: #fff;
        }
        .progress {
          position: absolute;
          left: 0;
          bottom: 0;
          z-index: 3;
          height: 3px;
          width: 100%;
          background: rgba(255, 255, 255, 0.85);
          transform-origin: left center;
          animation-name: banner-progress;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        @keyframes banner-progress {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .slide,
          .slide *,
          .progress {
            animation: none !important;
          }
          .slide {
            transition: opacity 200ms ease;
            transform: none;
          }
        }
      `}</style>
    </aside>
  );
}
