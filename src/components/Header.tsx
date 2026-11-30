'use client';

import React, { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  evaluateOpenStatus,
  RESERVE_MESSAGE,
  VENUE_INFO,
  type OpeningHourDay,
} from '@/lib/site-store';
import { asset } from '@/lib/asset';
import { CloseIcon, EsquinaVernetLogo, MenuIcon } from './Icons';
import { PromoBanner } from './PromoBanner';

interface HeaderProps {
  promoBanner: string;
  promoBannerEnabled: boolean;
  openingHours: OpeningHourDay[];
}

// Section links point at the home page so they also work from /carta.
const home = (hash: string) => `${asset('/')}${hash}`;

const NAV_LINKS = [
  { label: 'Inicio', href: home('#inicio') },
  { label: 'Promos', href: home('#promos') },
  { label: 'Menú', href: asset('/carta/') },
  { label: 'Shows', href: home('#shows') },
  { label: 'Reservas', href: home('#reservas') },
  { label: 'Contacto', href: home('#contacto') },
];

const HIGHLIGHT_LINKS = [
  { label: 'Stand up', href: home('#shows') },
  { label: 'Karaoke', href: home('#promos') },
];

export function Header({
  promoBanner,
  promoBannerEnabled,
  openingHours,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState<ReturnType<
    typeof evaluateOpenStatus
  > | null>(null);

  // Evaluated on the client only to avoid hydration mismatches.
  useEffect(() => {
    setStatus(evaluateOpenStatus(openingHours));
    const timer = window.setInterval(
      () => setStatus(evaluateOpenStatus(openingHours)),
      30000
    );
    return () => window.clearInterval(timer);
  }, [openingHours]);

  const today = status?.today;
  const hoursLabel =
    today && today.open ? `Hoy ${today.from}–${today.to}` : 'Hoy cerrado';

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backgroundColor: 'rgba(5, 5, 5, 0.88)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderBottom: '1px solid var(--nique-border)',
        }}
      >
        <div
          style={{
            backgroundColor: 'var(--nique-surface)',
            borderBottom: '1px solid var(--nique-border)',
            padding: '0.35rem 0',
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              columnGap: '1.25rem',
              rowGap: '0.15rem',
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--nique-primary)',
            }}
          >
            <span className="topbar-address">
              {VENUE_INFO.address} · {VENUE_INFO.neighborhood}
              {promoBannerEnabled && promoBanner.trim().length > 0 && (
                <> · {promoBanner}</>
              )}
            </span>

            {status && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  whiteSpace: 'nowrap',
                }}
              >
                <span>{hoursLabel}</span>
                <span aria-hidden="true">·</span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: status.isOpen ? '#9ae6b4' : '#d98c96',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: status.isOpen ? '#6ee797' : '#d98c96',
                    }}
                  />
                  {status.isOpen ? 'Abierto ahora' : 'Cerrado ahora'}
                </span>
              </span>
            )}
          </div>
        </div>

        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '66px',
            gap: '1rem',
          }}
        >
          <a href={home('#inicio')} aria-label="Esquina Vernet - Inicio" className="header-logo">
            <EsquinaVernetLogo compact />
          </a>

          <nav aria-label="Navegación principal" className="desktop-nav">
            <span className="nav-tagline">
              {HIGHLIGHT_LINKS.map((item, i) => (
                <React.Fragment key={item.href}>
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <a href={item.href}>{item.label}</a>
                </React.Fragment>
              ))}
            </span>
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <a
              href={buildWhatsAppUrl(RESERVE_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-editorial-primary header-cta"
              style={{
                padding: '0.55rem 1.15rem',
                fontSize: '0.78rem',
                letterSpacing: '0.75px',
                whiteSpace: 'nowrap',
              }}
            >
              Reservar<span className="cta-long"> mesa</span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="mobile-menu-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                borderRadius: '500px',
                border: '1px solid var(--nique-border)',
                background: 'transparent',
                color: 'var(--nique-white)',
              }}
            >
              {mobileOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            className="mobile-drawer"
            style={{
              borderTop: '1px solid var(--nique-border)',
              backgroundColor: 'var(--nique-surface)',
              padding: '1rem 1.25rem 1.35rem',
            }}
          >
            <nav
              aria-label="Menú móvil"
              style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    color: 'var(--nique-white)',
                    paddingBlock: '0.35rem',
                    borderBottom: '1px solid var(--nique-border)',
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}

        <PromoBanner />
      </header>

      <style jsx>{`
        .desktop-nav {
          display: none;
        }
        .header-logo {
          flex: 0 1 auto;
          min-width: 0;
        }
        .header-logo :global(svg) {
          display: block;
          max-width: 100%;
          height: auto;
        }
        @media (max-width: 639px) {
          .topbar-address {
            display: none;
          }
          .header-logo :global(svg) {
            width: 150px;
          }
          .cta-long {
            display: none;
          }
          :global(.header-cta) {
            padding: 0.5rem 0.95rem !important;
          }
        }
        @media (max-width: 1180px) and (min-width: 900px) {
          .nav-tagline {
            display: none !important;
          }
        }
        .nav-link {
          border-radius: 500px;
          color: var(--ink-cream);
          transition: background-color var(--transition-tactile),
            color var(--transition-tactile);
        }
        .nav-tagline {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          margin-right: 0.75rem;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #ffc812;
        }
        .nav-tagline a {
          color: #ffc812;
          transition: color var(--transition-tactile);
        }
        .nav-tagline a:hover {
          color: #fff;
        }
        .nav-link {
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.75px;
          text-transform: uppercase;
          padding: 0.55rem 1rem;
          border: 1px solid transparent;
        }
        .nav-link:hover {
          background-color: rgba(255, 255, 255, 0.06);
          color: var(--accent-brass);
        }
        .nav-link:hover {
          border-color: var(--nique-border);
        }
        @media (min-width: 900px) {
          .mobile-menu-btn,
          .mobile-drawer {
            display: none !important;
          }
          .desktop-nav {
            display: inline-flex;
            align-items: center;
            gap: 0.25rem;
          }
        }
      `}</style>
    </>
  );
}
