'use client';

import { asset } from '@/lib/asset';
import React, { useState } from 'react';
import { ScrollReveal } from './ScrollReveal';

interface Product {
  id: string;
  image: string;
  name: string;
  category: 'Pizzas' | 'Hamburguesas' | 'Para compartir' | 'Postres';
}

const PRODUCTS: Product[] = [
  { id: 'pizza-rucula', image: asset('/products/pizza-rucula.webp'), name: 'Pizza con rúcula y jamón', category: 'Pizzas' },
  { id: 'burger-papas', image: asset('/products/burger-papas.webp'), name: 'Burger gratinada con papas', category: 'Hamburguesas' },
  { id: 'pizza-muzzarella', image: asset('/products/pizza-muzzarella.webp'), name: 'Pizza de muzzarella', category: 'Pizzas' },
  { id: 'papas-bowls', image: asset('/products/papas-bowls.webp'), name: 'Bowls de papas', category: 'Para compartir' },
  { id: 'pizza-napolitana', image: asset('/products/pizza-napolitana.webp'), name: 'Pizza napolitana', category: 'Pizzas' },
  { id: 'burger-bastones', image: asset('/products/burger-bastones.webp'), name: 'Burger con bastoncitos de muzzarella', category: 'Hamburguesas' },
  { id: 'milapizza', image: asset('/products/milapizza.webp'), name: 'Milapizza con papas', category: 'Para compartir' },
  { id: 'pizza-tomate', image: asset('/products/pizza-tomate.webp'), name: 'Pizza de tomate fresco', category: 'Pizzas' },
  { id: 'burgers-gratinadas', image: asset('/products/burgers-gratinadas.webp'), name: 'Burgers gratinadas', category: 'Hamburguesas' },
  { id: 'pizza-fugazzeta', image: asset('/products/pizza-fugazzeta.webp'), name: 'Pizza con aceitunas', category: 'Pizzas' },
  { id: 'pizza-salame', image: asset('/products/pizza-salame.webp'), name: 'Pizza de salame', category: 'Pizzas' },
  { id: 'postre-frutos-rojos', image: asset('/products/postre-frutos-rojos.webp'), name: 'Postre de frutos rojos', category: 'Postres' },
];

/** Slow, automatic, seamless marquee of pizzas, burgers and more. */
export function ProductsCarousel() {
  const [paused, setPaused] = useState(false);
  const track = [...PRODUCTS, ...PRODUCTS];

  return (
    <section
      id="productos"
      className="section-rule"
      style={{
        paddingBlock: '4.5rem',
        backgroundColor: 'var(--paper-charcoal)',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <ScrollReveal>
          <span className="nique-eyebrow">Para pedir con hambre</span>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
              color: 'var(--ink-cream)',
              marginBottom: '2rem',
            }}
          >
            Pizzas, burgers y más
          </h2>
        </ScrollReveal>
      </div>

      <div
        className="viewport"
        role="region"
        aria-label="Carrusel de productos: pizzas, hamburguesas y más"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div className={`track ${paused ? 'is-paused' : ''}`}>
          {track.map((item, idx) => {
            const duplicate = idx >= PRODUCTS.length;
            return (
              <figure
                key={`${item.id}-${idx}`}
                className="card"
                aria-hidden={duplicate ? true : undefined}
              >
                <div className="photo">
                  <img
                    src={item.image}
                    alt={duplicate ? '' : item.name}
                    loading="lazy"
                    draggable={false}
                  />
                  <span className="category">{item.category}</span>
                </div>
                <figcaption>{item.name}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .viewport {
          position: relative;
          width: 100%;
          overflow: hidden;
          mask-image: linear-gradient(
            to right,
            transparent,
            #000 6%,
            #000 94%,
            transparent
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            #000 6%,
            #000 94%,
            transparent
          );
        }
        .track {
          display: flex;
          gap: 1.25rem;
          width: max-content;
          animation: products-scroll 110s linear infinite;
          will-change: transform;
        }
        .track.is-paused {
          animation-play-state: paused;
        }
        @keyframes products-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .card {
          width: clamp(300px, 34vw, 480px);
          flex-shrink: 0;
        }
        .photo {
          position: relative;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          border-radius: 12px;
          border: 1px solid var(--nique-border);
          background: var(--nique-surface);
          transition: border-color var(--transition-tactile);
        }
        .card:hover .photo {
          border-color: var(--nique-primary);
        }
        .photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .card:hover .photo img {
          transform: scale(1.06);
        }
        .category {
          position: absolute;
          left: 0.7rem;
          top: 0.7rem;
          padding: 0.2rem 0.65rem;
          font-size: 0.66rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--nique-dark-ink);
          background: var(--nique-button-bg);
          border-radius: 999px;
        }
        figcaption {
          margin-top: 0.7rem;
          font-size: 0.92rem;
          color: var(--ink-cream);
        }

        @media (prefers-reduced-motion: reduce) {
          .viewport {
            overflow-x: auto;
            mask-image: none;
            -webkit-mask-image: none;
          }
          .track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
