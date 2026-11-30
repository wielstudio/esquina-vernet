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
          <div className="footer-grid">
            <div className="footer-brand">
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
              <p className="footer-tagline">
                Gastronomía, barra y escenario en una misma esquina.
              </p>
            </div>

            <nav aria-label="Redes sociales" className="footer-col">
              <h3 className="footer-heading">Redes</h3>
              <a href={VENUE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
                <InstagramIcon size={16} />
                Instagram
              </a>
              <a href={VENUE_INFO.tiktokUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
                <TikTokIcon size={16} />
                TikTok
              </a>
              <a href={VENUE_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
                <FacebookIcon size={16} />
                Facebook
              </a>
              <a href={whatsappGeneral} target="_blank" rel="noopener noreferrer" className="footer-link">
                <WhatsAppIcon size={16} />
                WhatsApp
              </a>
            </nav>

            <div className="footer-col">
              <h3 className="footer-heading">Contacto</h3>
              <a href={`tel:+${VENUE_INFO.landlineRaw}`} className="footer-link">
                <PhoneIcon size={16} />
                {VENUE_INFO.landlineDisplay}
              </a>
              <a href={`mailto:${VENUE_INFO.email}`} className="footer-link">
                <MailIcon size={16} />
                {VENUE_INFO.email}
              </a>
              <a href={VENUE_INFO.mapsDirectUrl} target="_blank" rel="noopener noreferrer" className="footer-link">
                <MapPinIcon size={16} />
                Av. Vernet 101, Parque Chacabuco
              </a>
            </div>

            <nav aria-label="Secciones del sitio" className="footer-col">
              <h3 className="footer-heading">Sitio</h3>
              <a href="#promos" className="footer-link">Promos</a>
              <a href={asset('/carta/')} className="footer-link">Menú</a>
              <a href="#shows" className="footer-link">Shows</a>
              <a href="#reservas" className="footer-link">Reservas</a>
              <a href={asset('/admin/')} className="footer-link">Admin</a>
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
          .footer-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2.25rem;
          }
          @media (min-width: 640px) {
            .footer-grid {
              grid-template-columns: repeat(3, 1fr);
            }
            .footer-brand {
              grid-column: 1 / -1;
            }
          }
          @media (min-width: 1000px) {
            .footer-grid {
              grid-template-columns: 1.4fr 1fr 1.2fr 0.8fr;
              gap: 3rem;
            }
            .footer-brand {
              grid-column: auto;
            }
          }
          .footer-tagline {
            margin-top: 0.9rem;
            max-width: 30ch;
            font-size: 0.92rem;
            line-height: 1.5;
            color: var(--accent-brass);
          }
          .footer-col {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 0.7rem;
            font-size: 0.92rem;
            color: var(--ink-ash);
          }
          .footer-heading {
            margin-bottom: 0.3rem;
            font-size: 0.95rem;
            font-weight: 600;
            color: var(--ink-cream);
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
