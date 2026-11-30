'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { asset, BASE_PATH } from '@/lib/asset';
import {
  DAY_NAMES,
  loadMenuPages,
  MENU_PAGES,
  MENU_UI,
  type Lang,
  type MenuPage,
  type MenuSectionData,
} from '@/lib/menu-data';
import {
  buildWhatsAppUrl,
  VENUE_INFO,
  type OpeningHourDay,
} from '@/lib/site-store';
import {
  CloseIcon,
  EsquinaVernetLogo,
  EsquinaVernetStackedLogo,
  DownloadIcon,
  FacebookIcon,
  FileIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  TikTokIcon,
  WhatsAppIcon,
  ImageIcon,
  MinusIcon,
  PlusIcon,
  QrIcon,
} from './Icons';

/** Pages are laid out at A4 size in CSS px and scaled to fit the viewer. */
const PAGE_W = 794;
const PAGE_H = 1123;
const PAGE_BG = '#0c0b0a';
const LANG_KEY = 'esquina-vernet-lang';
const ORDER_MESSAGE: Record<Lang, string> = {
  es: 'Hola Esquina Vernet, quiero hacer un pedido.',
  en: 'Hi Esquina Vernet, I would like to place an order.',
};

function Section({ section, lang }: { section: MenuSectionData; lang: Lang }) {
  const price = MENU_UI.price[lang];
  return (
    <section className="m-section" data-section={section.id}>
      <span className="m-kicker">{section.kicker[lang]}</span>
      <h2 className="m-title">{section.title[lang]}</h2>
      <div className={section.layout === 'grid' ? 'm-grid' : 'm-list'}>
        {section.items.map((item, i) => (
          <div key={`${item.name.es}-${i}`} className="m-item">
            <div className="m-row">
              <span className="m-name">{item.name[lang]}</span>
              <span className="m-leader" aria-hidden="true" />
              <span className="m-price">{item.price?.trim() || price}</span>
            </div>
            {item.desc && <p className="m-desc">{item.desc[lang]}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}


/** Monday-first order for the hours table. */
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

function InfoBody({
  lang,
  hours,
  qrSvg,
  menuUrl,
}: {
  lang: Lang;
  hours: OpeningHourDay[];
  qrSvg: string;
  menuUrl: string;
}) {
  const ui = (key: keyof typeof MENU_UI) => MENU_UI[key][lang];
  const byDay = new Map(hours.map((h) => [h.dayIndex, h]));
  return (
    <section className="m-info" data-section="info">
      <span className="m-kicker">{ui('hoursKicker')}</span>
      <h2 className="m-title">{ui('hoursTitle')}</h2>
      <div className="m-hours">
        {WEEK_ORDER.map((d) => {
          const h = byDay.get(d);
          return (
            <div key={d} className="m-row m-hours-row">
              <span className="m-name">{DAY_NAMES[d][lang]}</span>
              <span className="m-leader" aria-hidden="true" />
              <span className={h?.open ? 'm-price' : 'm-closed'}>
                {h?.open ? `${h.from} – ${h.to}` : ui('closed')}
              </span>
            </div>
          );
        })}
      </div>

      <div className="m-info-cols">
        <div>
          <h3 className="m-subtitle">{ui('whereTitle')}</h3>
          <ul className="m-contact">
            <li><MapPinIcon size={18} /> {VENUE_INFO.fullAddress}</li>
            <li><PhoneIcon size={18} /> {VENUE_INFO.landlineDisplay}</li>
            <li><WhatsAppIcon size={18} /> {VENUE_INFO.phoneDisplay}</li>
          </ul>
        </div>
        <div>
          <h3 className="m-subtitle">{ui('socialTitle')}</h3>
          <ul className="m-contact">
            <li><InstagramIcon size={18} /> {VENUE_INFO.instagramHandle}</li>
            <li><TikTokIcon size={18} /> {VENUE_INFO.instagramHandle}</li>
            <li><FacebookIcon size={18} /> /EsquinaVernet</li>
          </ul>
        </div>
      </div>

      <div className="m-qr">
        <div className="m-qr-code" dangerouslySetInnerHTML={{ __html: qrSvg }} />
        <div>
          <p className="m-qr-title">{ui('qrPageTitle')}</p>
          <p className="m-qr-text">{ui('qrPageText')}</p>
          <p className="m-qr-url">{menuUrl.replace(/^https?:\/\//, '')}</p>
        </div>
      </div>
    </section>
  );
}

function Page({
  page,
  index,
  total,
  lang,
  hours,
  qrSvg,
  menuUrl,
}: {
  page: MenuPage;
  index: number;
  total: number;
  lang: Lang;
  hours: OpeningHourDay[];
  qrSvg: string;
  menuUrl: string;
}) {
  return (
    <article className="m-page" data-page={index}>
      <div className="m-frame" aria-hidden="true" />
      <header className="m-head">
        <EsquinaVernetStackedLogo width={120} className="m-head-logo" />
        <span className="m-head-script">{MENU_UI.title[lang]}</span>
      </header>

      <div className="m-body">
        {page.info ? (
          <InfoBody lang={lang} hours={hours} qrSvg={qrSvg} menuUrl={menuUrl} />
        ) : (
          page.sections.map((s) => <Section key={s.id} section={s} lang={lang} />)
        )}
      </div>

      <footer className="m-foot">
        <p className="m-disclaimer">{MENU_UI.disclaimer[lang]}</p>
        <div className="m-foot-row">
          <span>{MENU_UI.address[lang]}</span>
          <span>
            {index + 1} / {total}
          </span>
        </div>
      </footer>
    </article>
  );
}

function triggerDownload(href: string, filename: string) {
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function MenuViewer({
  openingHours,
}: {
  openingHours: OpeningHourDay[];
}) {
  const [lang, setLang] = useState<Lang>('es');
  const [zoom, setZoom] = useState<number | null>(null); // null = fit width
  const [fitScale, setFitScale] = useState(0.8);
  const [current, setCurrent] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [qrSvg, setQrSvg] = useState('');
  const [pageQrSvg, setPageQrSvg] = useState('');
  const [currentUrl, setCurrentUrl] = useState('');
  const [busy, setBusy] = useState<null | 'png' | 'pdf'>(null);
  const [pages, setPages] = useState(MENU_PAGES);
  useEffect(() => setPages(loadMenuPages()), []);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scale = zoom ?? fitScale;
  const ui = (key: keyof typeof MENU_UI) => MENU_UI[key][lang];
  const total = pages.length;

  // Language: ?lang=en wins, then the saved preference.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    const saved = window.localStorage.getItem(LANG_KEY);
    const initial = fromUrl === 'en' || fromUrl === 'es' ? fromUrl : saved;
    if (initial === 'en' || initial === 'es') setLang(initial);
  }, []);

  const changeLang = (next: Lang) => {
    setLang(next);
    window.localStorage.setItem(LANG_KEY, next);
    const url = new URL(window.location.href);
    if (next === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    window.history.replaceState(null, '', url);
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'es-AR';
  }, [lang]);

  // Fit-to-width scale follows the viewer size.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const pad = el.clientWidth < 640 ? 24 : 64;
      setFitScale(Math.min(1, (el.clientWidth - pad) / PAGE_W));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Track the page in view for the "Página x de n" indicator.
  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setCurrent(Number((e.target as HTMLElement).dataset.index));
          }
        });
      },
      { root, threshold: 0.5 }
    );
    pageRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [scale]);

  // Table of contents: every section with its page number.
  const toc = pages.flatMap((p, pageIndex) =>
    p.info
      ? [{ id: 'info', title: MENU_UI.infoTitle, kicker: MENU_UI.infoKicker, pageIndex }]
      : p.sections.map((s) => ({ id: s.id, title: s.title, kicker: s.kicker, pageIndex }))
  );
  const [activeSection, setActiveSection] = useState(toc[0].id);

  const sectionTop = (id: string) => {
    const scroller = scrollerRef.current;
    const el = scroller?.querySelector<HTMLElement>(`[data-section="${id}"]`);
    const slot = el?.closest<HTMLElement>('.page-slot');
    if (!scroller || !el || !slot) return null;
    return slot.offsetTop + el.offsetTop * scale;
  };

  const goToSection = (id: string) => {
    const top = sectionTop(id);
    if (top !== null) scrollerRef.current?.scrollTo({ top: top - 24, behavior: 'smooth' });
  };

  const onScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const y = scroller.scrollTop + scroller.clientHeight * 0.3;
    let active = toc[0].id;
    for (const entry of toc) {
      const top = sectionTop(entry.id);
      if (top !== null && top <= y) active = entry.id;
    }
    setActiveSection(active);
  };

  const goTo = (i: number) => {
    const target = pageRefs.current[Math.max(0, Math.min(total - 1, i))];
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const menuUrl = useCallback(() => {
    const base = `${window.location.origin}${BASE_PATH}/carta/`;
    return lang === 'en' ? `${base}?lang=en` : base;
  }, [lang]);

  // QR code for the current language.
  useEffect(() => {
    if (!qrOpen) return;
    let alive = true;
    import('qrcode').then((QR) =>
      QR.toString(menuUrl(), {
        type: 'svg',
        margin: 1,
        color: { dark: '#0c0b0a', light: '#ffffff' },
      }).then((svg) => alive && setQrSvg(svg))
    );
    return () => {
      alive = false;
    };
  }, [qrOpen, menuUrl]);

  // QR printed on the closing page (dark on gold to match the sheet).
  useEffect(() => {
    let alive = true;
    const url = menuUrl();
    setCurrentUrl(url);
    import('qrcode').then((QR) =>
      QR.toString(url, {
        type: 'svg',
        margin: 1,
        color: { dark: '#0c0b0a', light: '#face8d' },
      }).then((svg) => alive && setPageQrSvg(svg))
    );
    return () => {
      alive = false;
    };
  }, [menuUrl]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setQrOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const pageNodes = () =>
    pageRefs.current
      .map((el) => el?.querySelector<HTMLElement>('.m-page'))
      .filter((el): el is HTMLElement => Boolean(el));

  const renderCanvases = async () => {
    const { toCanvas, getFontEmbedCSS } = await import('html-to-image');
    const nodes = pageNodes();
    const fontEmbedCSS = await getFontEmbedCSS(nodes[0]).catch(() => '');
    const canvases: HTMLCanvasElement[] = [];
    for (const node of nodes) {
      canvases.push(
        await toCanvas(node, {
          pixelRatio: 2,
          backgroundColor: PAGE_BG,
          fontEmbedCSS,
          width: PAGE_W,
          height: PAGE_H,
          style: { transform: 'none' },
        })
      );
    }
    return canvases;
  };

  const downloadPng = async () => {
    setMenuOpen(false);
    setBusy('png');
    try {
      const pages = await renderCanvases();
      const gap = 40;
      const out = document.createElement('canvas');
      out.width = pages[0].width;
      out.height = pages.reduce((h, c) => h + c.height, 0) + gap * (pages.length - 1);
      const ctx = out.getContext('2d')!;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, out.width, out.height);
      let y = 0;
      pages.forEach((c) => {
        ctx.drawImage(c, 0, y);
        y += c.height + gap;
      });
      triggerDownload(out.toDataURL('image/png'), `carta-esquina-vernet-${lang}.png`);
    } finally {
      setBusy(null);
    }
  };

  const downloadPdf = async () => {
    setMenuOpen(false);
    setBusy('pdf');
    try {
      const [{ jsPDF }, pages] = await Promise.all([import('jspdf'), renderCanvases()]);
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      pages.forEach((c, i) => {
        if (i > 0) pdf.addPage();
        pdf.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 210, 297);
      });
      pdf.save(`carta-esquina-vernet-${lang}.pdf`);
    } finally {
      setBusy(null);
    }
  };

  const downloadQr = async () => {
    const QR = await import('qrcode');
    const url = await QR.toDataURL(menuUrl(), { width: 1024, margin: 2 });
    triggerDownload(url, `qr-carta-esquina-vernet-${lang}.png`);
  };

  return (
    <div className="viewer">
      <div className="toolbar" role="toolbar" aria-label="Visor de carta">
        <div className="tb-group">
          <a href={asset('/')} className="tb-logo" aria-label="Esquina Vernet - Inicio">
            <EsquinaVernetLogo compact />
          </a>
          <span className="tb-divider" aria-hidden="true" />
          <span className="tb-title">{ui('title')}</span>
          <span className="tb-page" aria-live="polite">
            <span className="tb-page-label">{ui('page')} </span>
            {current + 1} {ui('of')} {total}
          </span>
        </div>

        <div className="tb-group tb-zoom">
          <button type="button" className="tb-btn icon" onClick={() => setZoom(Math.max(0.3, +(scale - 0.1).toFixed(2)))} aria-label={ui('zoomOut')} title={ui('zoomOut')}>
            <MinusIcon size={16} />
          </button>
          <button type="button" className="tb-btn tb-pct" onClick={() => setZoom(null)} title={ui('fit')}>
            {Math.round(scale * 100)}%
          </button>
          <button type="button" className="tb-btn icon" onClick={() => setZoom(Math.min(2, +(scale + 0.1).toFixed(2)))} aria-label={ui('zoomIn')} title={ui('zoomIn')}>
            <PlusIcon size={16} />
          </button>
        </div>

        <div className="tb-group">
          <div className="lang" role="group" aria-label="Idioma / Language">
            {(['es', 'en'] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                className={`lang-btn ${lang === l ? 'is-active' : ''}`}
                aria-pressed={lang === l}
                onClick={() => changeLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="dl">
            <button
              type="button"
              className="tb-btn"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
              disabled={busy !== null}
            >
              <DownloadIcon size={16} />
              <span className="tb-label">{busy ? ui('generating') : ui('download')}</span>
            </button>
            {menuOpen && (
              <div className="dl-menu" role="menu">
                <button type="button" role="menuitem" onClick={downloadPng}>
                  <ImageIcon size={16} /> {ui('image')}
                </button>
                <button type="button" role="menuitem" onClick={downloadPdf}>
                  <FileIcon size={16} /> {ui('pdf')}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    setQrOpen(true);
                  }}
                >
                  <QrIcon size={16} /> {ui('qr')}
                </button>
              </div>
            )}
          </div>

          <button type="button" className="tb-btn tb-qr" onClick={() => setQrOpen(true)} aria-label={ui('qr')} title={ui('qr')}>
            <QrIcon size={16} />
            <span className="tb-label">QR</span>
          </button>

          <a href={asset('/')} className="tb-btn tb-close" aria-label={ui('close')} title={ui('close')}>
            <CloseIcon size={16} />
            <span className="tb-label">{ui('close')}</span>
          </a>

          <a
            href={buildWhatsAppUrl(ORDER_MESSAGE[lang])}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-primary tb-order"
          >
            {ui('order')}
          </a>
        </div>
      </div>

      <div className="viewer-body">
      <nav className="toc" aria-label={ui('index')}>
        <span className="toc-heading">{ui('index')}</span>
        <ol className="toc-list">
          {toc.map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                className={`toc-item ${activeSection === entry.id ? 'is-active' : ''}`}
                aria-current={activeSection === entry.id}
                onClick={() => goToSection(entry.id)}
              >
                <span className="toc-text">
                  <span className="toc-kicker">{entry.kicker[lang]}</span>
                  <span className="toc-title">{entry.title[lang]}</span>
                </span>
                <span className="toc-page">{entry.pageIndex + 1}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="scroller" ref={scrollerRef} onScroll={onScroll}>
        <div className="pages">
          {pages.map((page, i) => (
            <div
              key={page.id}
              ref={(el) => {
                pageRefs.current[i] = el;
              }}
              data-index={i}
              className="page-slot"
              style={{ width: PAGE_W * scale, height: PAGE_H * scale }}
            >
              <div className="page-scale" style={{ transform: `scale(${scale})` }}>
                <Page
                  page={page}
                  index={i}
                  total={total}
                  lang={lang}
                  hours={openingHours}
                  qrSvg={pageQrSvg}
                  menuUrl={currentUrl}
                />
              </div>
            </div>
          ))}
        </div>

        <nav className="pager" aria-label={ui('page')}>
          {pages.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={`pager-dot ${current === i ? 'is-active' : ''}`}
              aria-label={`${ui('page')} ${i + 1}`}
              aria-current={current === i}
              onClick={() => goTo(i)}
            />
          ))}
        </nav>
      </div>
      </div>

      {qrOpen && (
        <div className="qr-backdrop" onClick={() => setQrOpen(false)}>
          <div
            className="qr-card"
            role="dialog"
            aria-modal="true"
            aria-label={ui('qrTitle')}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="qr-close" onClick={() => setQrOpen(false)} aria-label={ui('close')}>
              <CloseIcon size={18} />
            </button>
            <EsquinaVernetStackedLogo width={130} className="qr-logo" />
            <h2 className="qr-title">{ui('qrTitle')}</h2>
            <div className="qr-code" dangerouslySetInnerHTML={{ __html: qrSvg }} />
            <p className="qr-hint">{ui('qrHint')}</p>
            <button type="button" className="btn-editorial-primary" onClick={downloadQr}>
              <DownloadIcon size={16} /> {ui('qrDownload')}
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        .viewer {
          position: relative;
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
          background: radial-gradient(circle at 50% 0%, #1a1611 0%, #050505 60%);
        }

        /* Toolbar */
        .toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.6rem clamp(0.75rem, 2vw, 1.5rem);
          background: rgba(12, 11, 10, 0.92);
          border-bottom: 1px solid var(--nique-border);
          backdrop-filter: blur(8px);
          z-index: 5;
        }
        .tb-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .tb-logo {
          display: inline-flex;
          align-items: center;
          flex-shrink: 0;
        }
        .tb-divider {
          width: 1px;
          height: 22px;
          margin-inline: 0.35rem;
          background: var(--nique-border-strong);
        }
        .tb-order {
          height: 38px;
          padding: 0 1.15rem !important;
          font-size: 0.8rem !important;
          white-space: nowrap;
        }
        .tb-title {
          font-family: var(--font-script), Georgia, serif;
          font-size: 1.7rem;
          line-height: 1;
          color: var(--nique-primary);
        }
        .tb-page {
          font-size: 0.78rem;
          letter-spacing: 0.06em;
          color: var(--ink-ash);
          white-space: nowrap;
        }
        .tb-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          height: 36px;
          padding: 0 0.85rem;
          border-radius: 999px;
          border: 1px solid var(--nique-border);
          background: rgba(255, 255, 255, 0.03);
          color: var(--ink-cream);
          font-size: 0.8rem;
          white-space: nowrap;
          cursor: pointer;
          transition: border-color var(--transition-tactile),
            color var(--transition-tactile),
            background-color var(--transition-tactile);
        }
        .tb-btn:hover:not(:disabled) {
          border-color: var(--nique-primary);
          color: var(--nique-primary);
        }
        .tb-btn:disabled {
          opacity: 0.6;
          cursor: progress;
        }
        .tb-btn.icon {
          width: 36px;
          padding: 0;
        }
        .tb-pct {
          min-width: 62px;
          font-variant-numeric: tabular-nums;
        }
        .lang {
          display: inline-flex;
          padding: 3px;
          border-radius: 999px;
          border: 1px solid var(--nique-border);
        }
        .lang-btn {
          height: 28px;
          min-width: 38px;
          border: 0;
          border-radius: 999px;
          background: transparent;
          color: var(--ink-ash);
          font-size: 0.74rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: background-color var(--transition-tactile),
            color var(--transition-tactile);
        }
        .lang-btn:hover {
          color: var(--ink-cream);
        }
        .lang-btn.is-active {
          background: var(--nique-primary);
          color: #161310;
        }
        .dl {
          position: relative;
        }
        .dl-menu {
          position: absolute;
          right: 0;
          top: calc(100% + 8px);
          min-width: 190px;
          padding: 0.4rem;
          display: flex;
          flex-direction: column;
          background: #151311;
          border: 1px solid var(--nique-border-strong);
          border-radius: 12px;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
        }
        .dl-menu button {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.6rem 0.75rem;
          border: 0;
          border-radius: 8px;
          background: transparent;
          color: var(--ink-cream);
          font-size: 0.85rem;
          text-align: left;
          cursor: pointer;
          transition: background-color var(--transition-tactile),
            color var(--transition-tactile);
        }
        .dl-menu button:hover {
          background: rgba(250, 206, 141, 0.12);
          color: var(--nique-primary);
        }

        /* Body: index on the left, pages on the right */
        .viewer-body {
          flex: 1;
          min-height: 0;
          display: flex;
        }
        .toc {
          flex: 0 0 248px;
          overflow-y: auto;
          padding: 1.5rem 0.9rem 1.5rem 1.25rem;
          border-right: 1px solid var(--nique-border);
          background: rgba(12, 11, 10, 0.6);
        }
        .toc-heading {
          display: block;
          margin: 0 0 0.9rem 0.6rem;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--ink-dim);
        }
        .toc-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .toc-item {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.55rem 0.6rem;
          border: 0;
          border-left: 2px solid transparent;
          border-radius: 0 8px 8px 0;
          background: transparent;
          color: var(--ink-ash);
          text-align: left;
          cursor: pointer;
          transition: background-color var(--transition-tactile),
            color var(--transition-tactile),
            border-color var(--transition-tactile);
        }
        .toc-item:hover {
          background: rgba(255, 255, 255, 0.04);
          color: var(--ink-cream);
        }
        .toc-item.is-active {
          border-left-color: var(--nique-primary);
          background: rgba(250, 206, 141, 0.08);
          color: var(--ink-cream);
        }
        .toc-text {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .toc-kicker {
          font-family: var(--font-script), Georgia, serif;
          font-size: 1.05rem;
          line-height: 1;
          color: var(--nique-primary);
        }
        .toc-title {
          font-size: 0.95rem;
          font-weight: 600;
        }
        .toc-page {
          font-size: 0.75rem;
          font-variant-numeric: tabular-nums;
          color: var(--ink-dim);
        }

        /* Pages */
        .scroller {
          position: relative;
          flex: 1;
          min-height: 0;
          overflow: auto;
          scroll-behavior: smooth;
        }
        .pages {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
          padding: 28px 12px 72px;
          min-width: min-content;
        }
        .page-slot {
          position: relative;
          flex-shrink: 0;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6),
            0 0 0 1px rgba(250, 206, 141, 0.14);
        }
        .page-scale {
          position: absolute;
          top: 0;
          left: 0;
          width: ${PAGE_W}px;
          height: ${PAGE_H}px;
          transform-origin: 0 0;
        }
        .pager {
          position: sticky;
          bottom: 16px;
          display: flex;
          justify-content: center;
          gap: 0.45rem;
          width: max-content;
          margin: -56px auto 0;
          padding: 0.45rem 0.7rem;
          border-radius: 999px;
          background: rgba(12, 11, 10, 0.85);
          border: 1px solid var(--nique-border);
        }
        .pager-dot {
          width: 8px;
          height: 8px;
          padding: 0;
          border: 0;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.28);
          cursor: pointer;
          transition: width var(--transition-tactile),
            background-color var(--transition-tactile);
        }
        .pager-dot:hover {
          background: rgba(250, 206, 141, 0.7);
        }
        .pager-dot.is-active {
          width: 22px;
          background: var(--nique-primary);
        }

        /* QR modal */
        .qr-backdrop {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: grid;
          place-items: center;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.72);
          backdrop-filter: blur(6px);
        }
        .qr-card {
          position: relative;
          width: min(360px, 100%);
          padding: 2rem 1.75rem 1.75rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.9rem;
          text-align: center;
          background: #0f0d0b;
          border: 1px solid rgba(250, 206, 141, 0.3);
          border-radius: 18px;
        }
        .qr-close {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border-radius: 999px;
          border: 1px solid var(--nique-border);
          background: transparent;
          color: var(--ink-cream);
          cursor: pointer;
          transition: border-color var(--transition-tactile),
            color var(--transition-tactile);
        }
        .qr-close:hover {
          border-color: var(--nique-primary);
          color: var(--nique-primary);
        }
        .qr-logo {
          display: block;
        }
        .qr-title {
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--ink-cream);
        }
        .qr-code {
          width: 220px;
          height: 220px;
          padding: 10px;
          border-radius: 12px;
          background: #fff;
        }
        .qr-code :global(svg) {
          width: 100%;
          height: 100%;
          display: block;
        }
        .qr-hint {
          font-size: 0.85rem;
          color: var(--ink-ash);
        }

        /* Below 900px the index becomes a scrollable chip row */
        @media (max-width: 899px) {
          .viewer-body {
            flex-direction: column;
          }
          .toc {
            flex: 0 0 auto;
            overflow-x: auto;
            overflow-y: hidden;
            padding: 0.55rem 0.75rem;
            border-right: 0;
            border-bottom: 1px solid var(--nique-border);
            scrollbar-width: none;
          }
          .toc::-webkit-scrollbar {
            display: none;
          }
          .toc-heading,
          .toc-kicker,
          .toc-page {
            display: none;
          }
          .toc-list {
            flex-direction: row;
            gap: 0.4rem;
            width: max-content;
          }
          .toc-item {
            padding: 0.35rem 0.85rem;
            border: 1px solid var(--nique-border);
            border-radius: 999px;
          }
          .toc-item.is-active {
            border-color: var(--nique-primary);
            background: var(--nique-primary);
            color: #161310;
          }
          .toc-title {
            font-size: 0.8rem;
            white-space: nowrap;
          }
        }
        @media (max-width: 760px) {
          .tb-label,
          .tb-page-label,
          .tb-zoom {
            display: none;
          }
          .tb-title,
          .tb-divider,
          .tb-page,
          .tb-qr {
            display: none;
          }
          .tb-logo :global(svg) {
            width: 112px;
            height: auto;
          }
          .tb-close {
            width: 36px;
            padding: 0;
          }
          .lang-btn {
            min-width: 30px;
          }
          .toolbar {
            gap: 0.4rem;
          }
          .tb-group {
            gap: 0.35rem;
          }
        }
      `}</style>

      {/* Page styles are global so html-to-image clones carry them. */}
      <style jsx global>{`
        .m-page {
          position: relative;
          width: ${PAGE_W}px;
          height: ${PAGE_H}px;
          display: flex;
          flex-direction: column;
          padding: 64px 72px 48px;
          overflow: hidden;
          color: #f3ece0;
          font-family: var(--font-sans), system-ui, sans-serif;
          background: radial-gradient(
              120% 60% at 50% 0%,
              rgba(250, 206, 141, 0.1),
              transparent 60%
            ),
            radial-gradient(80% 40% at 50% 100%, rgba(250, 206, 141, 0.05), transparent 70%),
            ${PAGE_BG};
        }
        .m-frame {
          position: absolute;
          inset: 24px;
          border: 1px solid rgba(250, 206, 141, 0.28);
          border-radius: 4px;
          pointer-events: none;
        }
        .m-frame::after {
          content: '';
          position: absolute;
          inset: 6px;
          border: 1px solid rgba(250, 206, 141, 0.1);
          border-radius: 2px;
        }
        .m-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 14px;
          margin-bottom: 26px;
          border-bottom: 1px solid rgba(250, 206, 141, 0.2);
        }
        .m-head-logo {
          display: block;
        }
        .m-head-script {
          font-family: var(--font-script), Georgia, serif;
          font-size: 40px;
          color: #face8d;
        }
        .m-body {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 30px;
        }
        .m-section {
          display: flex;
          flex-direction: column;
        }
        .m-kicker {
          font-family: var(--font-script), Georgia, serif;
          font-size: 30px;
          line-height: 1;
          color: #face8d;
        }
        .m-title {
          font-family: var(--font-impact), Impact, sans-serif;
          font-size: 40px;
          line-height: 1.05;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #f3ece0;
          padding-bottom: 10px;
          margin-bottom: 14px;
          border-bottom: 2px solid #face8d;
          align-self: flex-start;
        }
        .m-list {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }
        .m-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 44px;
          row-gap: 11px;
        }
        .m-row {
          display: flex;
          align-items: baseline;
          gap: 10px;
        }
        .m-name {
          font-size: 18px;
          font-weight: 600;
          color: #f3ece0;
        }
        .m-leader {
          flex: 1;
          min-width: 16px;
          border-bottom: 1px dotted rgba(250, 206, 141, 0.45);
          transform: translateY(-4px);
        }
        .m-price {
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.04em;
          color: #face8d;
          white-space: nowrap;
        }
        .m-desc {
          margin-top: 3px;
          font-size: 13.5px;
          line-height: 1.45;
          color: rgba(243, 236, 224, 0.58);
          max-width: 46ch;
        }
        .m-info {
          display: flex;
          flex-direction: column;
        }
        .m-hours {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }
        .m-closed {
          font-size: 14px;
          font-weight: 600;
          color: rgba(243, 236, 224, 0.4);
          white-space: nowrap;
        }
        .m-info-cols {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-top: 34px;
        }
        .m-subtitle {
          font-family: var(--font-impact), Impact, sans-serif;
          font-size: 24px;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #face8d;
          margin-bottom: 12px;
        }
        .m-contact {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
          font-size: 15px;
          color: #f3ece0;
        }
        .m-contact li {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .m-contact svg {
          flex-shrink: 0;
          color: #face8d;
        }
        .m-qr {
          display: flex;
          align-items: center;
          gap: 28px;
          margin-top: 36px;
          padding: 22px;
          border: 1px solid rgba(250, 206, 141, 0.3);
          border-radius: 12px;
          background: rgba(250, 206, 141, 0.05);
        }
        .m-qr-code {
          flex: 0 0 150px;
          width: 150px;
          height: 150px;
          border-radius: 8px;
          overflow: hidden;
        }
        .m-qr-code svg {
          width: 100%;
          height: 100%;
          display: block;
        }
        .m-qr-title {
          font-family: var(--font-script), Georgia, serif;
          font-size: 38px;
          line-height: 1;
          color: #face8d;
        }
        .m-qr-text {
          margin-top: 8px;
          font-size: 15px;
          color: rgba(243, 236, 224, 0.75);
        }
        .m-qr-url {
          margin-top: 6px;
          font-size: 12px;
          letter-spacing: 0.04em;
          color: rgba(243, 236, 224, 0.45);
          word-break: break-all;
        }
        .m-foot {
          margin-top: 18px;
          padding-top: 12px;
          border-top: 1px solid rgba(250, 206, 141, 0.2);
          text-align: center;
        }
        .m-disclaimer {
          font-size: 12.5px;
          font-style: italic;
          color: #face8d;
          opacity: 0.85;
        }
        .m-foot-row {
          display: flex;
          justify-content: space-between;
          margin-top: 6px;
          font-size: 11px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: rgba(243, 236, 224, 0.45);
        }
      `}</style>
    </div>
  );
}
