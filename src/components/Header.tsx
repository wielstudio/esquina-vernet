'use client';

import React, { useState } from 'react';
import { ClockIcon, CloseIcon, EsquinaVernetLogo, MenuIcon } from './Icons';

interface HeaderProps {
  promoBanner: string;
  promoBannerEnabled: boolean;
}

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Carta', href: '#carta' },
  { label: 'Shows', href: '#shows' },
  { label: 'Reservas', href: '#reservas' },
  { label: 'Contacto', href: '#contacto' },
];

export function Header({ promoBanner, promoBannerEnabled }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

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
        {promoBannerEnabled && promoBanner.trim().length > 0 && (
          <div
            style={{
              backgroundColor: 'var(--nique-surface)',
              borderBottom: '1px solid var(--nique-border)',
              padding: '0.35rem 1rem',
              textAlign: 'center',
              fontSize: '0.72rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--nique-primary)',
            }}
          >
            {promoBanner}
          </div>
        )}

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
          <a href="#inicio" aria-label="Esquina Vernet - Inicio">
            <EsquinaVernetLogo compact />
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <a
              href="#reservas"
              className="btn-editorial-primary"
              style={{
                padding: '0.55rem 1.15rem',
                fontSize: '0.78rem',
                letterSpacing: '0.75px',
              }}
            >
              Reservar mesa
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
      </header>

      {/* Nique Signature Floating Bottom White Pill Navbar */}
      <nav aria-label="Navegación principal" className="nique-floating-pill">
        <a
          href="#reservas"
          aria-label="Ver horarios en vivo"
          title="Horarios"
          className="pill-icon-btn"
        >
          <ClockIcon size={17} />
        </a>

        {NAV_LINKS.map((item) => (
          <a key={item.href} href={item.href} className="pill-link">
            {item.label}
          </a>
        ))}

        <a href="#reservas" className="pill-cta">
          Reservar mesa
        </a>
      </nav>

      <style jsx>{`
        .nique-floating-pill {
          display: none;
        }
        @media (min-width: 900px) {
          .mobile-menu-btn,
          .mobile-drawer {
            display: none !important;
          }
          .nique-floating-pill {
            position: fixed;
            bottom: 1.5rem;
            left: 50%;
            transform: translateX(-50%);
            z-index: 99;
            display: inline-flex;
            align-items: center;
            gap: 2px;
            height: 68px;
            padding: 10px 12px;
            background-color: #ffffff;
            color: #081212;
            border-radius: 500px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65);
          }
          .pill-icon-btn {
            width: 40px;
            height: 40px;
            border-radius: 500px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            color: #081212;
          }
          .pill-icon-btn:hover {
            background-color: #f3f3f3;
          }
          .pill-link {
            font-size: 15px;
            font-weight: 500;
            padding: 10px 16px;
            border-radius: 500px;
            color: #081212;
          }
          .pill-link:hover {
            background-color: #f3f3f3;
          }
          .pill-cta {
            font-size: 13px;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 0.75px;
            padding: 12px 20px;
            border-radius: 500px;
            background-color: #090a0a;
            color: #ffffff;
            margin-left: 6px;
            white-space: nowrap;
          }
          .pill-cta:hover {
            background-color: var(--accent-oxblood);
          }
        }
      `}</style>
    </>
  );
}
