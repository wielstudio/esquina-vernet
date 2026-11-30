'use client';

import { asset } from '@/lib/asset';
import React from 'react';
import { buildWhatsAppUrl, VENUE_INFO } from '@/lib/site-store';
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';
import { ScrollReveal } from './ScrollReveal';

export function ContactAndFooter() {
  const whatsappGeneral = buildWhatsAppUrl(
    'Hola Esquina Vernet, les escribo desde la web.'
  );

  return (
    <>
      <section
        id="contacto"
        className="section-rule"
        style={{
          paddingBlock: '5.5rem',
          backgroundColor: 'var(--paper-black)',
        }}
      >
        <div className="container">
          <ScrollReveal>
            <div className="contact-grid">
              <div>
                <span className="program-stamp" style={{ marginBottom: '0.95rem' }}>
                  05 · Ubicación
                </span>
                <h2
                  className="font-display"
                  style={{
                    fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)',
                    lineHeight: 1.04,
                    color: 'var(--ink-cream)',
                    marginBottom: '1rem',
                  }}
                >
                  Av. Vernet 101, Parque Chacabuco.
                </h2>
                <p
                  style={{
                    color: 'var(--ink-ash)',
                    maxWidth: '42ch',
                    marginBottom: '1.85rem',
                  }}
                >
                  La esquina te espera de noche. Escribinos para reservar mesa,
                  consultar la carta o traer tu propuesta al escenario.
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    marginBottom: '2rem',
                    fontSize: '0.94rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <MapPinIcon size={17} />
                    <span>{VENUE_INFO.fullAddress}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <PhoneIcon size={17} />
                    <a href={`tel:+${VENUE_INFO.landlineRaw}`}>
                      {VENUE_INFO.landlineDisplay}
                    </a>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <MailIcon size={17} />
                    <a href={`mailto:${VENUE_INFO.email}`}>{VENUE_INFO.email}</a>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <InstagramIcon size={17} />
                    <a
                      href={VENUE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--accent-sodium)' }}
                    >
                      {VENUE_INFO.instagramHandle}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                  <a
                    href={whatsappGeneral}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-primary"
                  >
                    <WhatsAppIcon size={18} />
                    Escribir por WhatsApp
                  </a>
                  <a
                    href={VENUE_INFO.mapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-secondary"
                  >
                    <MapPinIcon size={17} />
                    Cómo llegar
                  </a>
                </div>
              </div>

              <div className="map-wrapper">
                <iframe
                  title="Mapa de Esquina Vernet en Av. Vernet 101, Parque Chacabuco"
                  src={VENUE_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: '350px',
                    border: 0,
                    display: 'block',
                    filter: 'grayscale(55%) contrast(1.08) brightness(0.84)',
                  }}
                />
              </div>
            </div>
          </ScrollReveal>
        </div>

        <style jsx>{`
          .contact-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2.5rem;
            align-items: stretch;
          }
          @media (min-width: 900px) {
            .contact-grid {
              grid-template-columns: 0.95fr 1.15fr;
              gap: 3.5rem;
            }
          }
          .map-wrapper {
            display: flex;
            min-height: 380px;
            padding: 0.5rem;
            background: var(--paper-charcoal);
            border: 1px solid var(--rule-hairline);
          }
        `}</style>
      </section>

      <footer
        className="section-rule"
        style={{
          backgroundColor: '#050505',
          paddingBlock: '3rem 6rem',
        }}
      >
        <div className="container">
          <div className="footer-top">
            <div>
              <a
                href="#inicio"
                aria-label="Volver al inicio"
                className="footer-logos"
              >
                <img
                  src={asset('/logos/esquina-vernet-show.svg')}
                  alt="Esquina Vernet · Canto bar, cena show, stand up"
                  className="footer-logo"
                  width={260}
                  height={141}
                />
              </a>
              <p
                className="font-mono-program"
                style={{
                  marginTop: '0.9rem',
                  fontSize: '0.76rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-ash)',
                }}
              >
                Av. Vernet 101 · Parque Chacabuco · Buenos Aires
              </p>
              <p
                style={{
                  marginTop: '0.4rem',
                  fontSize: '0.88rem',
                  color: 'var(--accent-brass)',
                }}
              >
                Gastronomía, barra y escenario en una misma esquina.
              </p>
            </div>

            <nav
              aria-label="Enlaces del pie de página"
              className="font-mono-program"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.5rem',
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--ink-ash)',
              }}
            >
              <a
                href={VENUE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <InstagramIcon size={15} />
                Instagram
              </a>
              <a
                href={VENUE_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <TikTokIcon size={15} />
                TikTok
              </a>
              <a
                href={VENUE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <FacebookIcon size={15} />
                Facebook
              </a>
              <a
                href={whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <WhatsAppIcon size={15} />
                WhatsApp
              </a>
              <a
                href={`tel:+${VENUE_INFO.landlineRaw}`}
                className="footer-link"
                title={VENUE_INFO.landlineDisplay}
              >
                <PhoneIcon size={15} />
                {VENUE_INFO.landlineDisplay}
              </a>
              <a href={`mailto:${VENUE_INFO.email}`} className="footer-link">
                <MailIcon size={15} />
                {VENUE_INFO.email}
              </a>
              <a
                href={VENUE_INFO.mapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                <MapPinIcon size={15} />
                Mapa
              </a>
              <a href="/admin" className="footer-link">
                Admin
              </a>
            </nav>
          </div>

          <div
            className="font-mono-program"
            style={{
              marginTop: '2.25rem',
              paddingTop: '1.35rem',
              borderTop: '1px solid var(--rule-hairline)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '0.75rem',
              fontSize: '0.72rem',
              color: 'var(--ink-dim)',
            }}
          >
            <span>
              © {new Date().getFullYear()} Esquina Vernet. Todos los derechos
              reservados.
            </span>
            <span>Parque Chacabuco · Buenos Aires</span>
          </div>
        </div>

        <style jsx>{`
          .footer-top {
            display: flex;
            flex-direction: column;
            gap: 1.75rem;
            justify-content: space-between;
          }
          @media (min-width: 768px) {
            .footer-top {
              flex-direction: row;
              align-items: flex-end;
            }
          }
          .footer-link {
            display: inline-flex;
            align-items: center;
            gap: 0.45rem;
            transition: color var(--transition-tactile);
          }
          .footer-link:hover {
            color: var(--accent-sodium);
          }
          .footer-logos {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 1.25rem;
          }
          .footer-logo {
            display: block;
            width: clamp(200px, 22vw, 280px);
            height: auto;
            opacity: 0.92;
            transition: opacity var(--transition-tactile),
              filter var(--transition-tactile);
          }
          .footer-logo:hover {
            opacity: 1;
            filter: drop-shadow(0 0 14px rgba(250, 206, 141, 0.35));
          }
        `}</style>
      </footer>
    </>
  );
}
