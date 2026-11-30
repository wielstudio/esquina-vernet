'use client';

import React, { useEffect, useState } from 'react';
import { EsquinaVernetLogo } from '@/components/Icons';
import {
  DEFAULT_SITE_CONFIG,
  loadSiteConfig,
  saveSiteConfig,
  type EventStatus,
  type ReviewItem,
  type SiteConfig,
  type SocialPost,
  type StandUpEvent,
} from '@/lib/site-store';
import {
  loadMenuPages,
  MENU_PAGES,
  resetMenuPages,
  saveMenuPages,
  type MenuItem,
  type MenuPage,
} from '@/lib/menu-data';

type AdminTab =
  | 'menu'
  | 'redes'
  | 'standup'
  | 'horarios'
  | 'medios'
  | 'reservas'
  | 'resenas';

export default function AdminPage() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [activeTab, setActiveTab] = useState<AdminTab>('menu');
  const [savedNotice, setSavedNotice] = useState('');

  // Social Media Post Editor state
  const [postTitle, setPostTitle] = useState('');
  const [postFormat, setPostFormat] = useState<SocialPost['formato']>('Feed');
  const [postStatus, setPostStatus] =
    useState<SocialPost['estado']>('Borrador');
  const [postDate, setPostDate] = useState('');
  const [postCopy, setPostCopy] = useState('');
  const [postHashtags, setPostHashtags] = useState(
    '#EsquinaVernet #ParqueChacabuco #BuenosAires'
  );
  const [editingPostId, setEditingPostId] = useState<string | null>(null);

  // Stand Up Event Editor state
  const [evFecha, setEvFecha] = useState('');
  const [evHora, setEvHora] = useState('21:30');
  const [evTitulo, setEvTitulo] = useState('');
  const [evEstado, setEvEstado] = useState<EventStatus>('Próximamente');
  const [evDesc, setEvDesc] = useState('');

  // Review Editor state
  const [revAutor, setRevAutor] = useState('');
  const [revFuente, setRevFuente] = useState<ReviewItem['fuente']>('Google');
  const [revTexto, setRevTexto] = useState('');
  const [revFecha, setRevFecha] = useState('');

  // Menu editor state (feeds the /carta viewer)
  const [menuPages, setMenuPages] = useState<MenuPage[]>(MENU_PAGES);
  const [menuSectionId, setMenuSectionId] = useState('pizzas');

  useEffect(() => {
    setConfig(loadSiteConfig());
    setMenuPages(loadMenuPages());
  }, []);

  const persist = (next: SiteConfig, message = 'Cambios guardados en el sitio.') => {
    setConfig(next);
    saveSiteConfig(next);
    setSavedNotice(message);
    window.setTimeout(() => setSavedNotice(''), 2600);
  };

  const handleSavePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postCopy.trim()) return;

    if (editingPostId) {
      const updatedPosts = config.socialPosts.map((p) =>
        p.id === editingPostId
          ? {
              ...p,
              titulo: postTitle.trim(),
              formato: postFormat,
              estado: postStatus,
              fechaObjetivo: postDate,
              copy: postCopy.trim(),
              hashtags: postHashtags.trim(),
            }
          : p
      );
      persist({ ...config, socialPosts: updatedPosts }, 'Posteo actualizado.');
      setEditingPostId(null);
    } else {
      const newPost: SocialPost = {
        id: `post-${Date.now()}`,
        titulo: postTitle.trim(),
        formato: postFormat,
        estado: postStatus,
        fechaObjetivo: postDate,
        copy: postCopy.trim(),
        hashtags: postHashtags.trim(),
      };
      persist(
        { ...config, socialPosts: [newPost, ...config.socialPosts] },
        'Posteo creado en el editor.'
      );
    }

    setPostTitle('');
    setPostCopy('');
    setPostDate('');
  };

  const handleEditPost = (post: SocialPost) => {
    setEditingPostId(post.id);
    setPostTitle(post.titulo);
    setPostFormat(post.formato);
    setPostStatus(post.estado);
    setPostDate(post.fechaObjetivo);
    setPostCopy(post.copy);
    setPostHashtags(post.hashtags);
  };

  const handleDeletePost = (id: string) => {
    persist(
      {
        ...config,
        socialPosts: config.socialPosts.filter((p) => p.id !== id),
      },
      'Posteo eliminado.'
    );
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evFecha.trim() || !evTitulo.trim()) return;
    const newEv: StandUpEvent = {
      id: `ev-${Date.now()}`,
      fecha: evFecha.trim(),
      hora: evHora,
      titulo: evTitulo.trim(),
      estado: evEstado,
      descripcion: evDesc.trim() || undefined,
    };
    persist(
      { ...config, events: [...config.events, newEv] },
      'Fecha de Stand Up agregada.'
    );
    setEvFecha('');
    setEvTitulo('');
    setEvDesc('');
  };

  const handleUpdateEventStatus = (id: string, estado: EventStatus) => {
    persist({
      ...config,
      events: config.events.map((ev) => (ev.id === id ? { ...ev, estado } : ev)),
    });
  };

  const handleDeleteEvent = (id: string) => {
    persist({
      ...config,
      events: config.events.filter((ev) => ev.id !== id),
    });
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'facadeImageUrl' | 'menuImageUrl'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        persist(
          { ...config, [field]: reader.result },
          field === 'facadeImageUrl'
            ? 'Foto real de fachada actualizada.'
            : 'Imagen real de la carta actualizada.'
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const menuSections = menuPages.flatMap((p) => p.sections);
  const menuSection =
    menuSections.find((sec) => sec.id === menuSectionId) ?? menuSections[0];

  const persistMenu = (next: MenuPage[], message = 'Menú actualizado.') => {
    setMenuPages(next);
    saveMenuPages(next);
    setSavedNotice(message);
    window.setTimeout(() => setSavedNotice(''), 2600);
  };

  const updateMenuItems = (
    sectionId: string,
    update: (items: MenuItem[]) => MenuItem[],
    message?: string
  ) => {
    persistMenu(
      menuPages.map((p) => ({
        ...p,
        sections: p.sections.map((sec) =>
          sec.id === sectionId ? { ...sec, items: update(sec.items) } : sec
        ),
      })),
      message
    );
  };

  const editMenuItem = (
    index: number,
    field: 'name' | 'desc' | 'price',
    value: string
  ) => {
    updateMenuItems(menuSection.id, (items) =>
      items.map((it, i) => {
        if (i !== index) return it;
        if (field === 'price') return { ...it, price: value };
        const prev = it[field] ?? { es: '', en: '' };
        // Keep EN in sync while it mirrors ES (items created here).
        const en = prev.en === prev.es ? value : prev.en;
        return { ...it, [field]: { es: value, en } };
      })
    );
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAutor.trim() || !revTexto.trim()) return;
    const newRev: ReviewItem = {
      id: `rev-${Date.now()}`,
      autor: revAutor.trim(),
      fuente: revFuente,
      texto: revTexto.trim(),
      fecha: revFecha.trim(),
    };
    persist({ ...config, reviews: [newRev, ...config.reviews] }, 'Reseña agregada.');
    setRevAutor('');
    setRevTexto('');
    setRevFecha('');
  };

  return (
    <div
      className="admin-light"
      style={{ minHeight: '100vh', backgroundColor: 'var(--paper-black)' }}
    >
      {/* Top Admin Header */}
      <header
        style={{
          borderBottom: '1px solid var(--rule-hairline)',
          backgroundColor: 'var(--paper-black)',
          position: 'sticky',
          top: 0,
          zIndex: 40,
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '72px',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <a href="/" aria-label="Volver al sitio principal">
              <EsquinaVernetLogo compact />
            </a>
            <span
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--accent-brass)',
                borderLeft: '1px solid var(--rule-hairline)',
                paddingLeft: '1rem',
              }}
            >
              Panel Admin Mock
            </span>
          </div>

          <a href="/" className="btn-editorial-secondary" style={{ padding: '0.5rem 1rem' }}>
            Ver sitio público
          </a>
        </div>
      </header>

      <main className="container" style={{ paddingBlock: '2.5rem 4rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <div>
            <h1
              className="font-display"
              style={{ fontSize: '2.4rem', color: 'var(--ink-cream)' }}
            >
              Gestión de Esquina Vernet
            </h1>
            <p style={{ color: 'var(--ink-ash)', fontSize: '0.94rem' }}>
              Editá posteos de redes sociales, fechas de Stand Up, horarios en
              vivo, carta, fachada y reservas.
            </p>
          </div>

          {savedNotice && (
            <span
              role="status"
              style={{
                padding: '0.45rem 0.9rem',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(72, 168, 104, 0.16)',
                border: '1px solid rgba(72, 168, 104, 0.38)',
                color: '#8ce0a8',
                fontSize: '0.84rem',
              }}
            >
              {savedNotice}
            </span>
          )}
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Secciones de administración"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.55rem',
            marginBottom: '2rem',
            borderBottom: '1px solid var(--rule-hairline)',
            paddingBottom: '1rem',
          }}
        >
          {(
            [
              ['menu', 'Menú'],
              ['redes', 'Editor Social Media'],
              ['standup', 'Agenda Stand Up'],
              ['horarios', 'Horarios y Banner'],
              ['medios', 'Fachada y Carta'],
              ['resenas', 'Reseñas'],
              ['reservas', `Reservas (${config.reservations.length})`],
            ] as [AdminTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => setActiveTab(id)}
              className={activeTab === id ? 'btn-editorial-primary' : 'btn-editorial-secondary'}
              style={{ padding: '0.55rem 1rem', fontSize: '0.85rem' }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* TAB 0: Menu editor (/carta) */}
        {activeTab === 'menu' && menuSection && (
          <div className="admin-card">
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <h2 className="font-display admin-card-title">Editar el menú</h2>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-ash)' }}>
                  Los cambios se ven al instante en el menú online, en el PDF
                  descargable y en el que abre el QR.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <a
                  href="../carta/"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial-secondary"
                  style={{ padding: '0.55rem 1rem', fontSize: '0.85rem' }}
                >
                  Ver menú
                </a>
                <button
                  type="button"
                  className="btn-editorial-secondary"
                  style={{ padding: '0.55rem 1rem', fontSize: '0.85rem' }}
                  onClick={() => {
                    resetMenuPages();
                    setMenuPages(MENU_PAGES);
                    setSavedNotice('Menú restaurado.');
                    window.setTimeout(() => setSavedNotice(''), 2600);
                  }}
                >
                  Restaurar original
                </button>
              </div>
            </div>

            <div className="admin-chips" role="tablist" aria-label="Secciones del menú">
              {menuSections.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  role="tab"
                  aria-selected={sec.id === menuSection.id}
                  className={
                    sec.id === menuSection.id
                      ? 'btn-editorial-primary'
                      : 'btn-editorial-secondary'
                  }
                  style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem' }}
                  onClick={() => setMenuSectionId(sec.id)}
                >
                  {sec.title.es} ({sec.items.length})
                </button>
              ))}
            </div>

            <div className="admin-menu-head" aria-hidden="true">
              <span>Producto</span>
              <span>Descripción</span>
              <span>Precio</span>
              <span />
            </div>
            {menuSection.items.map((item, i) => (
              <div key={menuSection.id + '-' + i} className="admin-menu-row">
                <input
                  aria-label="Producto"
                  value={item.name.es}
                  onChange={(e) => editMenuItem(i, 'name', e.target.value)}
                />
                <input
                  aria-label="Descripción"
                  placeholder="Opcional"
                  value={item.desc?.es ?? ''}
                  onChange={(e) => editMenuItem(i, 'desc', e.target.value)}
                />
                <input
                  aria-label="Precio"
                  placeholder="$ precio"
                  value={item.price ?? ''}
                  onChange={(e) => editMenuItem(i, 'price', e.target.value)}
                />
                <button
                  type="button"
                  className="btn-editorial-secondary"
                  style={{ padding: '0.45rem 0.7rem', fontSize: '0.78rem' }}
                  onClick={() =>
                    updateMenuItems(
                      menuSection.id,
                      (items) => items.filter((_, j) => j !== i),
                      'Producto eliminado.'
                    )
                  }
                >
                  Eliminar
                </button>
              </div>
            ))}
            <div>
              <button
                type="button"
                className="btn-editorial-primary"
                onClick={() =>
                  updateMenuItems(
                    menuSection.id,
                    (items) => [
                      ...items,
                      { name: { es: 'Nuevo producto', en: 'Nuevo producto' } },
                    ],
                    'Producto agregado.'
                  )
                }
              >
                Agregar producto
              </button>
            </div>
          </div>
        )}

        {/* TAB 1: Social Media Post Editor */}
        {activeTab === 'redes' && (
          <div className="admin-two-col">
            <form onSubmit={handleSavePost} className="admin-card">
              <h2 className="font-display admin-card-title">
                {editingPostId
                  ? 'Editar posteo de redes'
                  : 'Nuevo posteo para redes sociales'}
              </h2>

              <div className="admin-field">
                <label htmlFor="sm-title">Título interno / campaña</label>
                <input
                  id="sm-title"
                  type="text"
                  required
                  placeholder="Ej. Viernes de Stand Up y birra"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                />
              </div>

              <div className="admin-row-3">
                <div className="admin-field">
                  <label htmlFor="sm-format">Formato</label>
                  <select
                    id="sm-format"
                    value={postFormat}
                    onChange={(e) =>
                      setPostFormat(e.target.value as SocialPost['formato'])
                    }
                  >
                    <option value="Feed">Feed</option>
                    <option value="Reel">Reel</option>
                    <option value="Historia">Historia</option>
                  </select>
                </div>

                <div className="admin-field">
                  <label htmlFor="sm-status">Estado</label>
                  <select
                    id="sm-status"
                    value={postStatus}
                    onChange={(e) =>
                      setPostStatus(e.target.value as SocialPost['estado'])
                    }
                  >
                    <option value="Borrador">Borrador</option>
                    <option value="Programado">Programado</option>
                    <option value="Publicado">Publicado</option>
                  </select>
                </div>

                <div className="admin-field">
                  <label htmlFor="sm-date">Fecha objetivo</label>
                  <input
                    id="sm-date"
                    type="date"
                    value={postDate}
                    onChange={(e) => setPostDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="admin-field">
                <label htmlFor="sm-copy">Copy del posteo</label>
                <textarea
                  id="sm-copy"
                  rows={4}
                  required
                  placeholder="Escribí el texto para Instagram..."
                  value={postCopy}
                  onChange={(e) => setPostCopy(e.target.value)}
                />
              </div>

              <div className="admin-field">
                <label htmlFor="sm-tags">Hashtags</label>
                <input
                  id="sm-tags"
                  type="text"
                  value={postHashtags}
                  onChange={(e) => setPostHashtags(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="submit" className="btn-editorial-primary">
                  {editingPostId ? 'Guardar cambios' : 'Guardar posteo'}
                </button>
                {editingPostId && (
                  <button
                    type="button"
                    className="btn-editorial-secondary"
                    onClick={() => {
                      setEditingPostId(null);
                      setPostTitle('');
                      setPostCopy('');
                    }}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>

            {/* Preview & Saved Posts */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="admin-card">
                <h3 className="font-display admin-card-title">
                  Vista previa @esquinavernet
                </h3>
                <div
                  style={{
                    padding: '1.15rem',
                    borderRadius: 'var(--radius-sm)',
                    background: '#fbf7f0',
                    border: '1px solid var(--rule-hairline)',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--accent-brass)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    @esquinavernet · {postFormat} · {postStatus}
                  </div>
                  <p style={{ fontSize: '0.93rem', marginBottom: '0.6rem' }}>
                    {postCopy || 'Tu copy de Instagram va a aparecer acá...'}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {postHashtags}
                  </p>
                </div>
              </div>

              <div className="admin-card">
                <h3 className="font-display admin-card-title">
                  Posteos guardados ({config.socialPosts.length})
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {config.socialPosts.map((p) => (
                    <div key={p.id} className="admin-list-item">
                      <div>
                        <strong style={{ display: 'block', fontSize: '0.95rem' }}>
                          {p.titulo}
                        </strong>
                        <span style={{ fontSize: '0.78rem', color: 'var(--accent-brass)' }}>
                          {p.formato} · {p.estado}
                          {p.fechaObjetivo ? ` · ${p.fechaObjetivo}` : ''}
                        </span>
                        <p
                          style={{
                            fontSize: '0.85rem',
                            color: 'var(--ink-ash)',
                            marginTop: '0.35rem',
                          }}
                        >
                          {p.copy}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.6rem' }}>
                        <button
                          type="button"
                          onClick={() => handleEditPost(p)}
                          className="btn-editorial-secondary"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePost(p.id)}
                          className="btn-editorial-secondary"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Stand Up Events */}
        {activeTab === 'standup' && (
          <div className="admin-two-col">
            <form onSubmit={handleAddEvent} className="admin-card">
              <h2 className="font-display admin-card-title">
                Publicar fecha de Stand Up
              </h2>
              <div className="admin-row-3">
                <div className="admin-field">
                  <label htmlFor="ev-fecha">Fecha</label>
                  <input
                    id="ev-fecha"
                    type="text"
                    required
                    placeholder="Ej. Vie 12 Dic"
                    value={evFecha}
                    onChange={(e) => setEvFecha(e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="ev-hora">Hora</label>
                  <input
                    id="ev-hora"
                    type="time"
                    required
                    value={evHora}
                    onChange={(e) => setEvHora(e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor="ev-estado">Estado</label>
                  <select
                    id="ev-estado"
                    value={evEstado}
                    onChange={(e) => setEvEstado(e.target.value as EventStatus)}
                  >
                    <option value="Próximamente">Próximamente</option>
                    <option value="Últimos lugares">Últimos lugares</option>
                    <option value="Agotado">Agotado</option>
                  </select>
                </div>
              </div>

              <div className="admin-field">
                <label htmlFor="ev-titulo">Nombre del show o artista</label>
                <input
                  id="ev-titulo"
                  type="text"
                  required
                  placeholder="Ej. Noche de Stand Up en Vernet"
                  value={evTitulo}
                  onChange={(e) => setEvTitulo(e.target.value)}
                />
              </div>

              <div className="admin-field">
                <label htmlFor="ev-desc">Descripción breve (opcional)</label>
                <textarea
                  id="ev-desc"
                  rows={3}
                  value={evDesc}
                  onChange={(e) => setEvDesc(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-editorial-primary">
                Agregar fecha a la agenda
              </button>
            </form>

            <div className="admin-card">
              <h2 className="font-display admin-card-title">
                Fechas publicadas ({config.events.length})
              </h2>
              {config.events.length === 0 ? (
                <p style={{ color: 'var(--ink-ash)', fontSize: '0.92rem' }}>
                  No hay fechas publicadas todavía. En la web se muestra el
                  mensaje editorial invitando a seguir @esquinavernet.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {config.events.map((ev) => (
                    <div key={ev.id} className="admin-list-item">
                      <strong>{ev.titulo}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--accent-brass)' }}>
                        {ev.fecha} · {ev.hora} hs
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.5rem',
                          marginTop: '0.65rem',
                        }}
                      >
                        <select
                          aria-label={`Estado de ${ev.titulo}`}
                          value={ev.estado}
                          onChange={(e) =>
                            handleUpdateEventStatus(
                              ev.id,
                              e.target.value as EventStatus
                            )
                          }
                          style={{ width: 'auto', padding: '0.35rem 0.65rem' }}
                        >
                          <option value="Próximamente">Próximamente</option>
                          <option value="Últimos lugares">Últimos lugares</option>
                          <option value="Agotado">Agotado</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(ev.id)}
                          className="btn-editorial-secondary"
                          style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                        >
                          Quitar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: Opening Hours & Promo Banner */}
        {activeTab === 'horarios' && (
          <div className="admin-two-col">
            <div className="admin-card">
              <h2 className="font-display admin-card-title">
                Horarios configurables por día
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {config.openingHours.map((day) => (
                  <div
                    key={day.dayIndex}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '105px 80px 1fr 1fr',
                      gap: '0.5rem',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
                      {day.label}
                    </span>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.82rem',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={day.open}
                        onChange={(e) => {
                          const nextHours = config.openingHours.map((d) =>
                            d.dayIndex === day.dayIndex
                              ? { ...d, open: e.target.checked }
                              : d
                          );
                          persist({ ...config, openingHours: nextHours });
                        }}
                        style={{ width: 'auto' }}
                      />
                      Abierto
                    </label>
                    <input
                      type="time"
                      disabled={!day.open}
                      value={day.from}
                      onChange={(e) => {
                        const nextHours = config.openingHours.map((d) =>
                          d.dayIndex === day.dayIndex
                            ? { ...d, from: e.target.value }
                            : d
                        );
                        persist({ ...config, openingHours: nextHours });
                      }}
                    />
                    <input
                      type="time"
                      disabled={!day.open}
                      value={day.to}
                      onChange={(e) => {
                        const nextHours = config.openingHours.map((d) =>
                          d.dayIndex === day.dayIndex
                            ? { ...d, to: e.target.value }
                            : d
                        );
                        persist({ ...config, openingHours: nextHours });
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="admin-card">
              <h2 className="font-display admin-card-title">
                Banner promocional del header
              </h2>
              <div className="admin-field">
                <label
                  style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <input
                    type="checkbox"
                    checked={config.promoBannerEnabled}
                    onChange={(e) =>
                      persist({
                        ...config,
                        promoBannerEnabled: e.target.checked,
                      })
                    }
                    style={{ width: 'auto' }}
                  />
                  Mostrar banner en la parte superior
                </label>
              </div>
              <div className="admin-field">
                <label htmlFor="promo-text">Texto del banner</label>
                <textarea
                  id="promo-text"
                  rows={3}
                  value={config.promoBanner}
                  onChange={(e) =>
                    persist({ ...config, promoBanner: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: Real Facade & Menu Media */}
        {activeTab === 'medios' && (
          <div className="admin-two-col">
            <div className="admin-card">
              <h2 className="font-display admin-card-title">
                Foto real de fachada nocturna (Hero)
              </h2>
              <p
                style={{
                  fontSize: '0.88rem',
                  color: 'var(--ink-ash)',
                  marginBottom: '1rem',
                }}
              >
                Cargá la fotografía real de la fachada de Av. Vernet 101 para
                reemplazar el espacio reservado del hero.
              </p>
              <div className="admin-field">
                <label htmlFor="facade-file">Subir archivo de imagen</label>
                <input
                  id="facade-file"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, 'facadeImageUrl')}
                />
              </div>
              <div className="admin-field">
                <label htmlFor="facade-url">O pegar URL de imagen</label>
                <input
                  id="facade-url"
                  type="url"
                  placeholder="https://..."
                  value={config.facadeImageUrl}
                  onChange={(e) =>
                    persist({ ...config, facadeImageUrl: e.target.value })
                  }
                />
              </div>
              {config.facadeImageUrl && (
                <button
                  type="button"
                  className="btn-editorial-secondary"
                  onClick={() => persist({ ...config, facadeImageUrl: '' })}
                >
                  Restaurar espacio reservado
                </button>
              )}
            </div>

            <div className="admin-card">
              <h2 className="font-display admin-card-title">
                Imagen real de la carta
              </h2>
              <p
                style={{
                  fontSize: '0.88rem',
                  color: 'var(--ink-ash)',
                  marginBottom: '1rem',
                }}
              >
                Cuando cargues la imagen oficial de la carta, se habilitará el
                visor ampliado en la sección “La carta”.
              </p>
              <div className="admin-field">
                <label htmlFor="menu-file">Subir archivo de imagen</label>
                <input
                  id="menu-file"
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, 'menuImageUrl')}
                />
              </div>
              <div className="admin-field">
                <label htmlFor="menu-url">O pegar URL de imagen</label>
                <input
                  id="menu-url"
                  type="url"
                  placeholder="https://..."
                  value={config.menuImageUrl}
                  onChange={(e) =>
                    persist({ ...config, menuImageUrl: e.target.value })
                  }
                />
              </div>
              {config.menuImageUrl && (
                <button
                  type="button"
                  className="btn-editorial-secondary"
                  onClick={() => persist({ ...config, menuImageUrl: '' })}
                >
                  Restaurar estado “Carta próximamente disponible”
                </button>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: Verified Reviews */}
        {activeTab === 'resenas' && (
          <div className="admin-two-col">
            <form onSubmit={handleAddReview} className="admin-card">
              <h2 className="font-display admin-card-title">
                Agregar reseña verificada
              </h2>
              <div className="admin-field">
                <label htmlFor="rev-autor">Nombre del cliente</label>
                <input
                  id="rev-autor"
                  type="text"
                  required
                  value={revAutor}
                  onChange={(e) => setRevAutor(e.target.value)}
                />
              </div>
              <div className="admin-row-2">
                <div className="admin-field">
                  <label htmlFor="rev-fuente">Fuente</label>
                  <select
                    id="rev-fuente"
                    value={revFuente}
                    onChange={(e) =>
                      setRevFuente(e.target.value as ReviewItem['fuente'])
                    }
                  >
                    <option value="Google">Google</option>
                    <option value="Instagram">Instagram</option>
                  </select>
                </div>
                <div className="admin-field">
                  <label htmlFor="rev-fecha">Fecha (opcional)</label>
                  <input
                    id="rev-fecha"
                    type="text"
                    placeholder="Ej. Noviembre 2026"
                    value={revFecha}
                    onChange={(e) => setRevFecha(e.target.value)}
                  />
                </div>
              </div>
              <div className="admin-field">
                <label htmlFor="rev-texto">Texto de la reseña</label>
                <textarea
                  id="rev-texto"
                  rows={3}
                  required
                  value={revTexto}
                  onChange={(e) => setRevTexto(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-editorial-primary">
                Publicar reseña
              </button>
            </form>

            <div className="admin-card">
              <h2 className="font-display admin-card-title">
                Reseñas publicadas ({config.reviews.length})
              </h2>
              {config.reviews.length === 0 ? (
                <p style={{ color: 'var(--ink-ash)', fontSize: '0.92rem' }}>
                  No hay reseñas cargadas todavía.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {config.reviews.map((r) => (
                    <div key={r.id} className="admin-list-item">
                      <p style={{ fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                        “{r.texto}”
                      </p>
                      <span style={{ fontSize: '0.8rem', color: 'var(--accent-brass)' }}>
                        {r.autor} · {r.fuente}
                      </span>
                      <div style={{ marginTop: '0.5rem' }}>
                        <button
                          type="button"
                          className="btn-editorial-secondary"
                          style={{ padding: '0.3rem 0.7rem', fontSize: '0.78rem' }}
                          onClick={() =>
                            persist({
                              ...config,
                              reviews: config.reviews.filter((x) => x.id !== r.id),
                            })
                          }
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: Reservations */}
        {activeTab === 'reservas' && (
          <div className="admin-card">
            <h2 className="font-display admin-card-title">
              Solicitudes de reserva recibidas ({config.reservations.length})
            </h2>
            {config.reservations.length === 0 ? (
              <p style={{ color: 'var(--ink-ash)', fontSize: '0.94rem' }}>
                Todavía no ingresaron solicitudes desde el formulario web.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {config.reservations.map((res) => (
                  <div key={res.id} className="admin-list-item">
                    <strong>
                      {res.nombre} · {res.personas} personas ({res.motivo})
                    </strong>
                    <div style={{ fontSize: '0.84rem', color: 'var(--accent-brass)' }}>
                      {res.fecha} · {res.horario} hs · {res.telefono} · {res.email}
                    </div>
                    {res.comentarios && (
                      <p
                        style={{
                          fontSize: '0.86rem',
                          color: 'var(--ink-ash)',
                          marginTop: '0.3rem',
                        }}
                      >
                        {res.comentarios}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      <style jsx>{`
        .admin-two-col {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        @media (min-width: 960px) {
          .admin-two-col {
            grid-template-columns: 1fr 1fr;
          }
        }
        .admin-card {
          background: var(--paper-charcoal);
          border: 1px solid var(--rule-hairline);
          border-radius: var(--radius-md);
          padding: 1.65rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .admin-card-title {
          font-size: 1.55rem;
          color: var(--ink-cream);
          margin-bottom: 0.25rem;
        }
        .admin-field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .admin-row-3 {
          display: grid;
          grid-template-columns: 1fr;
          gap: 0.75rem;
        }
        .admin-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
        }
        @media (min-width: 600px) {
          .admin-row-3 {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        label {
          font-size: 0.82rem;
          font-weight: 500;
          color: #3d362f;
        }
        input,
        select,
        textarea {
          width: 100%;
          padding: 0.7rem 0.85rem;
          border-radius: var(--radius-sm);
          border: 1px solid #d6c6a8;
          background: #ffffff;
          color: #161310;
          font-size: 0.92rem;
          transition: border-color var(--transition-tactile),
            box-shadow var(--transition-tactile);
        }
        input::placeholder,
        textarea::placeholder {
          color: #9a8f82;
        }
        input:hover,
        select:hover,
        textarea:hover {
          border-color: #b9a380;
        }
        input:focus,
        select:focus,
        textarea:focus {
          outline: none;
          border-color: #c98a2e;
          box-shadow: 0 0 0 3px rgba(227, 174, 87, 0.3);
        }
        select option {
          background: #ffffff;
          color: #161310;
        }
        .admin-card {
          box-shadow: 0 1px 2px rgba(22, 19, 16, 0.06),
            0 8px 24px rgba(22, 19, 16, 0.05);
        }
        .admin-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }
        .admin-menu-head,
        .admin-menu-row {
          display: grid;
          grid-template-columns: 1.1fr 2fr 0.7fr auto;
          gap: 0.6rem;
          align-items: center;
        }
        .admin-menu-head {
          font-size: 0.74rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #7a6f62;
        }
        @media (max-width: 720px) {
          .admin-menu-head {
            display: none;
          }
          .admin-menu-row {
            grid-template-columns: 1fr 1fr;
            padding-bottom: 0.8rem;
            border-bottom: 1px solid var(--rule-hairline);
          }
        }
        .admin-list-item {
          padding: 1rem;
          border-radius: var(--radius-sm);
          background: #fbf7f0;
          border: 1px solid var(--rule-hairline);
        }
      `}</style>
    </div>
  );
}
