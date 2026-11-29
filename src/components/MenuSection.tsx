'use client';

import React, { useState } from 'react';
import { buildWhatsAppUrl } from '@/lib/site-store';
import { CloseIcon, WhatsAppIcon } from './Icons';
import {
  InfiniteFrameCarousel,
  type CarouselFrameItem,
} from './InfiniteFrameCarousel';
import { ScrollReveal } from './ScrollReveal';

interface MenuSectionProps {
  menuImageUrl?: string;
  menuPageUrls?: string[];
}

const DEFAULT_MENU_FRAMES: CarouselFrameItem[] = [
  { id: 'mf-1', label: 'Pizzas y entradas', tag: 'Imagen próximamente', aspectRatio: '3/4' },
  { id: 'mf-2', label: 'Burgers y tapeos', tag: 'Imagen próximamente', aspectRatio: '3/4' },
  { id: 'mf-3', label: 'Barra y tragos', tag: 'Imagen próximamente', aspectRatio: '3/4' },
  { id: 'mf-4', label: 'Cervezas y vinos', tag: 'Imagen próximamente', aspectRatio: '3/4' },
];

export function MenuSection({
  menuImageUrl,
  menuPageUrls = [],
}: MenuSectionProps) {
  const [modalImage, setModalImage] = useState<string | null>(null);
  const allMenuPages = [
    ...(menuImageUrl && menuImageUrl.trim().length > 0 ? [menuImageUrl] : []),
    ...menuPageUrls.filter((u) => u && u.trim().length > 0),
  ];
  const hasRealMenu = allMenuPages.length > 0;
  const whatsappMenuUrl = buildWhatsAppUrl(
    'Hola Esquina Vernet, quiero consultar el menú vigente.'
  );

  const carouselItems: CarouselFrameItem[] = hasRealMenu
    ? allMenuPages.map((url, idx) => ({
        id: `mp-${idx}`,
        label: `Página ${idx + 1}`,
        tag: 'Archivo visual',
        aspectRatio: '3/4',
        imageUrl: url,
        alt: `Página ${idx + 1} de la carta de Esquina Vernet`,
      }))
    : DEFAULT_MENU_FRAMES;

  return (
    <section
      id="carta"
      className="section-rule"
      style={{
        paddingBlock: '5.5rem',
        backgroundColor: 'var(--paper-black)',
      }}
    >
      <div className="container">
        <ScrollReveal>
          {/* Inserted Physical Sheet / Folded Handout */}
          <div className="menu-sheet">
            <div className="sheet-crease" aria-hidden="true" />

            <div className="sheet-left">
              <div>
                <span className="nique-eyebrow">Impreso de mesa</span>
                <h2
                  className="font-display"
                  style={{
                    fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)',
                    lineHeight: 0.98,
                    color: 'var(--ink-cream)',
                    marginBottom: '0.85rem',
                  }}
                >
                  La carta
                </h2>
                <p
                  style={{
                    fontSize: '1.02rem',
                    color: 'var(--ink-ash)',
                    maxWidth: '34ch',
                    lineHeight: 1.65,
                  }}
                >
                  Para compartir, repetir y acompañar con una ronda.
                </p>
              </div>

              <div
                className="font-mono-program"
                style={{
                  marginTop: '2.5rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--rule-hairline)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-dim)',
                }}
              >
                PIZZAS · BURGERS · TAPEOS · BARRA
              </div>
            </div>

            <div className="sheet-right">
              {/* INTERNAL NOTE: Reserve space for the authentic menu PDF or image. */}
              {hasRealMenu ? (
                <div>
                  <div
                    style={{
                      backgroundColor: '#0e0d0c',
                      border: '1px solid var(--rule-hairline)',
                      padding: '0.75rem',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <img
                      src={allMenuPages[0]}
                      alt="Carta oficial de Esquina Vernet"
                      style={{
                        width: '100%',
                        maxHeight: '480px',
                        objectFit: 'contain',
                        display: 'block',
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                    <button
                      type="button"
                      onClick={() => setModalImage(allMenuPages[0])}
                      className="btn-editorial-primary"
                    >
                      Ampliar carta
                    </button>
                    <a
                      href={whatsappMenuUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial-secondary"
                    >
                      <WhatsAppIcon size={17} />
                      Consultar menú por WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '100%',
                    gap: '2rem',
                  }}
                >
                  <div>
                    <span
                      className="font-mono-program"
                      style={{
                        display: 'block',
                        fontSize: '0.7rem',
                        letterSpacing: '0.14em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-brass)',
                        marginBottom: '0.85rem',
                      }}
                    >
                      EDICIÓN DE SALÓN
                    </span>
                    <h3
                      className="font-display"
                      style={{
                        fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                        lineHeight: 1.12,
                        color: 'var(--ink-cream)',
                        marginBottom: '0.85rem',
                      }}
                    >
                      Carta próximamente disponible
                    </h3>
                    <p
                      style={{
                        fontSize: '0.94rem',
                        color: 'var(--ink-ash)',
                        maxWidth: '42ch',
                        lineHeight: 1.65,
                      }}
                    >
                      Estamos preparando la versión digital fiel a nuestra carta
                      impresa. Escribinos y te la pasamos al instante por
                      WhatsApp.
                    </p>
                  </div>

                  <div>
                    <a
                      href={whatsappMenuUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial-primary"
                    >
                      <WhatsAppIcon size={18} />
                      Consultar menú por WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Menu Pages Continuous Carousel */}
      <div style={{ marginTop: '3rem' }}>
        <InfiniteFrameCarousel
          items={carouselItems}
          ariaLabel="Páginas de la carta de Esquina Vernet"
          durationSeconds={78}
          cardWidth="clamp(200px, 19vw, 260px)"
          onImageClick={(item) => {
            if (item.imageUrl) setModalImage(item.imageUrl);
          }}
        />
      </div>

      {/* Enlarged Modal Viewer for Real Menu */}
      {modalImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada de la carta"
          onClick={() => setModalImage(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            backgroundColor: 'rgba(10, 9, 8, 0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '960px',
              width: '100%',
              maxHeight: '90vh',
              background: 'var(--paper-sheet)',
              border: '1px solid var(--rule-strong)',
              padding: '1rem',
              overflow: 'auto',
            }}
          >
            <button
              type="button"
              onClick={() => setModalImage(null)}
              aria-label="Cerrar vista ampliada"
              style={{
                position: 'sticky',
                top: 0,
                marginLeft: 'auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                border: '1px solid var(--rule-hairline)',
                background: 'var(--paper-black)',
                color: 'var(--ink-cream)',
                marginBottom: '0.75rem',
              }}
            >
              <CloseIcon size={18} />
            </button>
            <img
              src={modalImage}
              alt="Carta oficial de Esquina Vernet ampliada"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </div>
      )}

      <style jsx>{`
        .menu-sheet {
          position: relative;
          display: grid;
          grid-template-columns: 1fr;
          background-color: var(--nique-surface);
          border: 1px solid var(--nique-border);
          border-radius: 10px;
          overflow: hidden;
        }
        .sheet-crease {
          display: none;
        }
        .sheet-left,
        .sheet-right {
          padding: 2.25rem 1.75rem;
        }
        .sheet-left {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-bottom: 1px dashed var(--rule-hairline);
        }
        @media (min-width: 900px) {
          .menu-sheet {
            grid-template-columns: 0.9fr 1.1fr;
          }
          .sheet-left,
          .sheet-right {
            padding: 3.5rem 3rem;
          }
          .sheet-left {
            border-bottom: none;
            border-right: 1px dashed var(--rule-hairline);
          }
        }
      `}</style>
    </section>
  );
}
