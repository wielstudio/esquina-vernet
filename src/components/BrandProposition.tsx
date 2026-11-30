'use client';

import { asset } from '@/lib/asset';
import React from 'react';
import { buildWhatsAppUrl, type FeaturedHighlight } from '@/lib/site-store';
import { WhatsAppIcon } from './Icons';
import {
  InfiniteFrameCarousel,
  type CarouselFrameItem,
} from './InfiniteFrameCarousel';
import { ScrollReveal } from './ScrollReveal';

interface BrandPropositionProps {
  highlights: FeaturedHighlight[];
  kitchenGalleryUrls?: string[];
}

const DEFAULT_KITCHEN_FRAMES: CarouselFrameItem[] = [
  {
    id: 'kf-1',
    label: 'La barra',
    tag: 'Imagen del local',
    aspectRatio: '4/5',
    imageUrl: asset('/venue/barra.webp'),
    alt: 'La barra de Esquina Vernet con luces de neón',
  },
  {
    id: 'kf-2',
    label: 'Pizzas al horno',
    tag: 'Imagen del local',
    aspectRatio: '4/5',
    imageUrl: asset('/products/pizza-muzzarella.webp'),
    alt: 'Pizza de muzzarella al horno',
  },
  {
    id: 'kf-3',
    label: 'La esquina de Vernet',
    tag: 'Imagen del local',
    aspectRatio: '4/5',
    imageUrl: asset('/venue/esquina.webp'),
    alt: 'Fachada de Esquina Vernet de noche, con guirnaldas de luces',
  },
  {
    id: 'kf-4',
    label: 'Burgers de la casa',
    tag: 'Imagen del local',
    aspectRatio: '4/5',
    imageUrl: asset('/products/burger-papas.webp'),
    alt: 'Hamburguesa de la casa con papas',
  },
  {
    id: 'kf-5',
    label: 'Tapeos para la mesa',
    tag: 'Imagen del local',
    aspectRatio: '4/5',
    imageUrl: asset('/products/papas-bowls.webp'),
    alt: 'Bowls de papas para compartir',
  },
];

export function BrandProposition({
  highlights,
  kitchenGalleryUrls = [],
}: BrandPropositionProps) {
  const whatsappCarta = buildWhatsAppUrl(
    'Hola Esquina Vernet, quería consultar por la carta.'
  );

  const kitchenItems: CarouselFrameItem[] =
    kitchenGalleryUrls.length > 0
      ? kitchenGalleryUrls.map((url, idx) => ({
          id: `kg-${idx}`,
          label: `Cocina y barra · ${idx + 1}`,
          tag: 'Imagen del local',
          aspectRatio: '4/5',
          imageUrl: url,
          alt: `Fotografía de cocina y barra de Esquina Vernet ${idx + 1}`,
        }))
      : DEFAULT_KITCHEN_FRAMES;

  return (
    <section
      className="section-rule"
      style={{
        paddingBlock: '5.5rem',
        backgroundColor: 'var(--paper-black)',
      }}
    >
      <div className="container">
        <ScrollReveal>
          <div className="mesa-grid">
            <div>
              <span className="nique-eyebrow">La mesa antes del show</span>

              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.3rem, 4.3vw, 3.7rem)',
                  lineHeight: 1.02,
                  color: 'var(--ink-cream)',
                  maxWidth: '18ch',
                  marginBottom: '1.25rem',
                }}
              >
                Primero se pide algo para compartir. Después, otra ronda.
              </h2>

              <p
                style={{
                  fontSize: '1.02rem',
                  color: 'var(--ink-ash)',
                  maxWidth: '42ch',
                  marginBottom: '1.75rem',
                }}
              >
                Pizzas, burgers, tapeos y una barra lista para acompañar la
                noche.
              </p>

              <a
                href={whatsappCarta}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-secondary"
              >
                <WhatsAppIcon size={17} />
                Consultar carta por WhatsApp
              </a>
            </div>

            {/* Typographic Kitchen Commitment */}
            <div className="typographic-plate">
              <div
                className="font-mono-program"
                style={{
                  fontSize: '0.7rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-brass)',
                  marginBottom: '1.4rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>COCINA &amp; BARRA</span>
                <span>ARCHIVO REAL</span>
              </div>

              <p
                className="font-display"
                style={{
                  fontSize: 'clamp(1.65rem, 2.5vw, 2.2rem)',
                  lineHeight: 1.2,
                  color: 'var(--ink-cream)',
                  fontStyle: 'italic',
                  marginBottom: '1.75rem',
                }}
              >
                “Las fotos de la carta llegan desde la cocina, no desde un banco
                de imágenes.”
              </p>

              {highlights.length > 0 && (
                <div
                  style={{
                    borderTop: '1px solid var(--rule-hairline)',
                    paddingTop: '1rem',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.85rem 1.4rem',
                    fontSize: '0.84rem',
                    color: 'var(--ink-ash)',
                  }}
                >
                  {highlights.map((h) => (
                    <span key={h.id}>{h.categoria}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Empty Image Carousel for Food & Bar Atmosphere */}
      <div style={{ marginTop: '3.25rem' }}>
        <InfiniteFrameCarousel
          items={kitchenItems}
          ariaLabel="Galería de cocina y barra de Esquina Vernet"
          durationSeconds={76}
          cardWidth="clamp(220px, 22vw, 300px)"
        />
      </div>

      <style jsx>{`
        .mesa-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: start;
        }
        @media (min-width: 920px) {
          .mesa-grid {
            grid-template-columns: 1.1fr 0.9fr;
            gap: 4rem;
          }
        }
        .typographic-plate {
          padding: 2.25rem;
          background: var(--nique-surface);
          border: 1px solid var(--nique-border);
          border-radius: 10px;
        }
      `}</style>
    </section>
  );
}
