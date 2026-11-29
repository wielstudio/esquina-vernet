'use client';

import React, { useState } from 'react';

export interface CarouselFrameItem {
  id: string;
  label: string;
  tag: 'Archivo visual' | 'Imagen próximamente' | 'Imagen del local';
  aspectRatio?: '4/5' | '3/4' | '16/10' | '4/3';
  imageUrl?: string;
  alt?: string;
}

interface InfiniteFrameCarouselProps {
  items: CarouselFrameItem[];
  ariaLabel: string;
  durationSeconds?: number;
  cardWidth?: string;
  onImageClick?: (item: CarouselFrameItem) => void;
}

export function InfiniteFrameCarousel({
  items,
  ariaLabel,
  durationSeconds = 68,
  cardWidth = 'clamp(240px, 28vw, 340px)',
  onImageClick,
}: InfiniteFrameCarouselProps) {
  const [paused, setPaused] = useState(false);

  if (!items || items.length === 0) return null;

  // Duplicate items for seamless -50% infinite loop
  const trackItems = [...items, ...items];

  return (
    <div
      className="marquee-viewport"
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className={`marquee-track ${paused ? 'is-paused' : ''}`}
        style={{
          animationDuration: `${durationSeconds}s`,
        }}
      >
        {trackItems.map((item, idx) => {
          const isDuplicate = idx >= items.length;
          const hasImage = Boolean(item.imageUrl && item.imageUrl.trim().length > 0);
          const ratio = item.aspectRatio ?? '4/5';

          return (
            <figure
              key={`${item.id}-${idx}`}
              aria-hidden={isDuplicate ? true : undefined}
              className="marquee-frame-item"
              style={{
                width: cardWidth,
                flexShrink: 0,
              }}
            >
              <div
                className="empty-editorial-frame"
                style={{ aspectRatio: ratio }}
                onClick={
                  hasImage && onImageClick ? () => onImageClick(item) : undefined
                }
                role={hasImage && onImageClick ? 'button' : undefined}
                tabIndex={hasImage && onImageClick && !isDuplicate ? 0 : undefined}
                onKeyDown={
                  hasImage && onImageClick
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onImageClick(item);
                        }
                      }
                    : undefined
                }
              >
                {hasImage ? (
                  <img
                    src={item.imageUrl}
                    alt={item.alt || item.label}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                ) : (
                  <div className="frame-empty-inner">
                    <span className="frame-corner frame-tl" aria-hidden="true" />
                    <span className="frame-corner frame-tr" aria-hidden="true" />
                    <span className="frame-corner frame-bl" aria-hidden="true" />
                    <span className="frame-corner frame-br" aria-hidden="true" />

                    <span className="font-mono-program frame-tag">
                      {item.tag}
                    </span>
                    <span className="font-mono-program frame-label">
                      {item.label}
                    </span>
                  </div>
                )}
              </div>
            </figure>
          );
        })}
      </div>

      <style jsx>{`
        .marquee-viewport {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding-block: 0.25rem;
        }
        .marquee-track {
          display: flex;
          gap: 1.25rem;
          width: max-content;
          animation-name: marquee-scroll;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        .marquee-track.is-paused {
          animation-play-state: paused;
        }
        @keyframes marquee-scroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .empty-editorial-frame {
          position: relative;
          width: 100%;
          background-color: var(--nique-surface);
          border: 1px solid var(--nique-border);
          border-radius: 10px;
          overflow: hidden;
          transition: border-color var(--transition-tactile);
        }
        .empty-editorial-frame:hover {
          border-color: var(--nique-primary);
        }
        .frame-empty-inner {
          position: relative;
          width: 100%;
          height: 100%;
          padding: 1.15rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background-image: linear-gradient(
            to bottom,
            rgba(237, 230, 218, 0.015),
            transparent
          );
        }
        .frame-corner {
          position: absolute;
          width: 8px;
          height: 8px;
          border-color: var(--accent-brass);
          border-style: solid;
          opacity: 0.45;
        }
        .frame-tl {
          top: 8px;
          left: 8px;
          border-width: 1px 0 0 1px;
        }
        .frame-tr {
          top: 8px;
          right: 8px;
          border-width: 1px 1px 0 0;
        }
        .frame-bl {
          bottom: 8px;
          left: 8px;
          border-width: 0 0 1px 1px;
        }
        .frame-br {
          bottom: 8px;
          right: 8px;
          border-width: 0 1px 1px 0;
        }
        .frame-tag {
          font-size: 0.66rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--accent-brass);
        }
        .frame-label {
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--ink-dim);
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-viewport {
            overflow-x: auto;
            scrollbar-width: thin;
          }
          .marquee-track {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}
