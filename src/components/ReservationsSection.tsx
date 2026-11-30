'use client';

import React, { useEffect, useState } from 'react';
import {
  buildWhatsAppUrl,
  evaluateOpenStatus,
  VENUE_INFO,
  type OpeningHourDay,
  type ReservationRequest,
} from '@/lib/site-store';
import {
  ClockIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';
import { ScrollReveal } from './ScrollReveal';

interface ReservationsSectionProps {
  openingHours: OpeningHourDay[];
  preselectedShow?: { title: string; fecha: string } | null;
  onReservationSubmit: (req: ReservationRequest) => void;
}

export function ReservationsSection({
  openingHours,
  preselectedShow,
  onReservationSubmit,
}: ReservationsSectionProps) {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [email, setEmail] = useState('');
  const [fecha, setFecha] = useState('');
  const [horario, setHorario] = useState('21:00');
  const [personas, setPersonas] = useState('2');
  const [motivo, setMotivo] = useState<ReservationRequest['motivo']>('Cena');
  const [comentarios, setComentarios] = useState('');
  const [submittedReq, setSubmittedReq] = useState<ReservationRequest | null>(
    null
  );

  const [liveStatus, setLiveStatus] = useState<{
    isOpen: boolean;
    today: OpeningHourDay | undefined;
    timeFormatted: string;
  }>({
    isOpen: false,
    today: undefined,
    timeFormatted: '--:--',
  });

  useEffect(() => {
    setLiveStatus(evaluateOpenStatus(openingHours));
    const timer = window.setInterval(() => {
      setLiveStatus(evaluateOpenStatus(openingHours));
    }, 30000);
    return () => window.clearInterval(timer);
  }, [openingHours]);

  useEffect(() => {
    if (preselectedShow) {
      setMotivo('Stand Up');
      if (preselectedShow.fecha) setFecha(preselectedShow.fecha);
      setComentarios((prev) =>
        prev.includes(preselectedShow.title)
          ? prev
          : `Show seleccionado: ${preselectedShow.title}`
      );
    }
  }, [preselectedShow]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: ReservationRequest = {
      id: `res-${Date.now()}`,
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      email: email.trim(),
      fecha,
      horario,
      personas,
      motivo,
      comentarios: comentarios.trim(),
      showAsociado: preselectedShow?.title,
      creadaEn: new Date().toISOString(),
    };
    onReservationSubmit(newReq);
    setSubmittedReq(newReq);
  };

  const whatsappConfirmHref = submittedReq
    ? buildWhatsAppUrl(
        `Hola Esquina Vernet! Solicito reserva:\n• Nombre: ${submittedReq.nombre}\n• Teléfono: ${submittedReq.telefono}\n• Fecha: ${submittedReq.fecha}\n• Horario: ${submittedReq.horario}\n• Personas: ${submittedReq.personas}\n• Motivo: ${submittedReq.motivo}${
          submittedReq.comentarios
            ? `\n• Comentarios: ${submittedReq.comentarios}`
            : ''
        }`
      )
    : '#';

  return (
    <section
      id="reservas"
      className="section-rule"
      style={{
        paddingBlock: '5.5rem',
        backgroundColor: 'var(--paper-warm)',
      }}
    >
      <div className="container">
        <ScrollReveal>
          <div style={{ marginBottom: '2.75rem' }}>
            <span className="nique-eyebrow">Reservas</span>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.4rem, 4.4vw, 3.7rem)',
                lineHeight: 1.0,
                color: 'var(--ink-cream)',
                marginBottom: '0.75rem',
              }}
            >
              Tu mesa está en la esquina.
            </h2>
            <p
              style={{
                color: 'var(--ink-ash)',
                fontSize: '1.02rem',
                maxWidth: '46ch',
              }}
            >
              Dejanos tus datos y te confirmamos disponibilidad por WhatsApp.
            </p>
          </div>

          <div className="reservas-layout">
            {/* Personal & Direct Reservation Form */}
            <div className="reservas-form-panel">
              {submittedReq ? (
                <div style={{ paddingBlock: '1rem' }}>
                  <span
                    className="font-mono-program"
                    style={{
                      display: 'inline-block',
                      fontSize: '0.72rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-sodium)',
                      marginBottom: '0.65rem',
                    }}
                  >
                    TICKET DE SOLICITUD
                  </span>
                  <h3
                    className="font-display"
                    style={{
                      fontSize: '2.2rem',
                      color: 'var(--ink-cream)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    Gracias, {submittedReq.nombre}.
                  </h3>
                  <p
                    style={{
                      color: 'var(--ink-ash)',
                      marginBottom: '1.5rem',
                      maxWidth: '46ch',
                    }}
                  >
                    Anotamos tu pedido para el{' '}
                    <strong style={{ color: 'var(--ink-cream)' }}>
                      {submittedReq.fecha || 'día a confirmar'}
                    </strong>{' '}
                    a las{' '}
                    <strong style={{ color: 'var(--ink-cream)' }}>
                      {submittedReq.horario} hs
                    </strong>{' '}
                    ({submittedReq.personas} personas · {submittedReq.motivo}).
                    Envialo por WhatsApp para que lo confirmemos al instante.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                    <a
                      href={whatsappConfirmHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-editorial-primary"
                    >
                      <WhatsAppIcon size={18} />
                      Confirmar por WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedReq(null)}
                      className="btn-editorial-secondary"
                    >
                      Hacer otra reserva
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="form-grid">
                  <div className="form-field">
                    <label htmlFor="res-nombre">Nombre y apellido</label>
                    <input
                      id="res-nombre"
                      type="text"
                      required
                      placeholder="Ej. Sofía Martínez"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="res-telefono">Teléfono o WhatsApp</label>
                    <input
                      id="res-telefono"
                      type="tel"
                      required
                      placeholder="+54 9 11 ..."
                      value={telefono}
                      onChange={(e) => setTelefono(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="res-email">Email</label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      placeholder="tuemail@ejemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="res-fecha">Fecha</label>
                    <input
                      id="res-fecha"
                      type="date"
                      required
                      value={fecha}
                      onChange={(e) => setFecha(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="res-horario">Horario</label>
                    <input
                      id="res-horario"
                      type="time"
                      required
                      value={horario}
                      onChange={(e) => setHorario(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="res-personas">Cantidad de personas</label>
                    <select
                      id="res-personas"
                      value={personas}
                      onChange={(e) => setPersonas(e.target.value)}
                    >
                      <option value="1">1 persona</option>
                      <option value="2">2 personas</option>
                      <option value="3">3 personas</option>
                      <option value="4">4 personas</option>
                      <option value="5">5 personas</option>
                      <option value="6">6 personas</option>
                      <option value="8+">8 o más personas</option>
                    </select>
                  </div>

                  <div className="form-field form-field-full">
                    <label htmlFor="res-motivo">Motivo</label>
                    <select
                      id="res-motivo"
                      value={motivo}
                      onChange={(e) =>
                        setMotivo(e.target.value as ReservationRequest['motivo'])
                      }
                    >
                      <option value="Cena">Cena</option>
                      <option value="Stand Up">Stand Up</option>
                      <option value="Cumpleaños">Cumpleaños</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>

                  <div className="form-field form-field-full">
                    <label htmlFor="res-comentarios">Comentarios</label>
                    <textarea
                      id="res-comentarios"
                      rows={3}
                      placeholder="Preferencia de mesa, show o consulta particular..."
                      value={comentarios}
                      onChange={(e) => setComentarios(e.target.value)}
                    />
                  </div>

                  <div className="form-field-full">
                    <button
                      type="submit"
                      className="btn-editorial-primary"
                      style={{ width: '100%' }}
                    >
                      Solicitar reserva
                    </button>
                    <p
                      style={{
                        marginTop: '0.85rem',
                        fontSize: '0.84rem',
                        color: 'var(--ink-ash)',
                        lineHeight: 1.55,
                      }}
                    >
                      Para shows especiales, la reserva puede requerir
                      confirmación previa.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Side Panel: Venue Details & Live Opening Hours */}
            <aside className="reservas-side-panel">
              <div style={{ marginBottom: '2rem' }}>
                <span
                  className="font-mono-program"
                  style={{
                    display: 'block',
                    fontSize: '0.7rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-brass)',
                    marginBottom: '1rem',
                  }}
                >
                  FICHA DE ESQUINA
                </span>

                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.9rem',
                    fontSize: '0.93rem',
                    color: 'var(--ink-ash)',
                  }}
                >
                  <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'flex-start' }}>
                    <MapPinIcon size={18} />
                    <span>Av. Vernet 101 · Parque Chacabuco · Buenos Aires</span>
                  </li>
                  <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'center' }}>
                    <PhoneIcon size={18} />
                    <a
                      href={`tel:+${VENUE_INFO.phoneRaw}`}
                      style={{ color: 'var(--ink-cream)' }}
                    >
                      {VENUE_INFO.phoneDisplay}
                    </a>
                  </li>
                  <li style={{ display: 'flex', gap: '0.7rem', alignItems: 'center' }}>
                    <InstagramIcon size={18} />
                    <a
                      href={VENUE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--accent-sodium)' }}
                    >
                      {VENUE_INFO.instagramHandle}
                    </a>
                  </li>
                </ul>

                <div style={{ marginTop: '1.25rem' }}>
                  <a
                    href={VENUE_INFO.mapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-secondary"
                    style={{ padding: '0.55rem 1.05rem', fontSize: '0.82rem' }}
                  >
                    Cómo llegar
                  </a>
                </div>
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--rule-hairline)',
                  paddingTop: '1.5rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '0.85rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ClockIcon size={17} />
                    <span
                      className="font-mono-program"
                      style={{
                        fontSize: '0.75rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--ink-cream)',
                      }}
                    >
                      Horarios
                    </span>
                  </div>

                  <span
                    className="font-mono-program"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.7rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      padding: '0.25rem 0.6rem',
                      border: liveStatus.isOpen
                        ? '1px solid rgba(110, 231, 151, 0.35)'
                        : '1px solid var(--accent-oxblood)',
                      color: liveStatus.isOpen ? '#9ae6b4' : '#d98c96',
                    }}
                  >
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: liveStatus.isOpen ? '#6ee797' : '#d98c96',
                      }}
                    />
                    {liveStatus.isOpen ? 'Abierto ahora' : 'Cerrado ahora'}
                  </span>
                </div>

                <p
                  className="font-mono-program"
                  style={{
                    fontSize: '0.72rem',
                    color: 'var(--ink-dim)',
                    marginBottom: '0.85rem',
                  }}
                >
                  Hoy ({liveStatus.today?.label ?? '—'}) · {liveStatus.timeFormatted}{' '}
                  hs
                </p>

                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                    fontSize: '0.86rem',
                  }}
                >
                  {openingHours.map((day) => {
                    const isToday = liveStatus.today?.dayIndex === day.dayIndex;
                    return (
                      <li
                        key={day.dayIndex}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '0.35rem 0.5rem',
                          borderLeft: isToday
                            ? '2px solid var(--accent-sodium)'
                            : '2px solid transparent',
                          backgroundColor: isToday
                            ? 'rgba(201, 130, 54, 0.08)'
                            : 'transparent',
                          color: isToday ? 'var(--ink-cream)' : 'var(--ink-ash)',
                          fontWeight: isToday ? 600 : 400,
                        }}
                      >
                        <span>{day.label}</span>
                        <span className="font-mono-program" style={{ fontSize: '0.8rem' }}>
                          {day.open ? `${day.from} – ${day.to}` : 'Cerrado'}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </ScrollReveal>
      </div>

      <style jsx>{`
        .reservas-layout {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        @media (min-width: 960px) {
          .reservas-layout {
            grid-template-columns: 1.35fr 0.85fr;
            gap: 2.5rem;
          }
        }
        .reservas-form-panel,
        .reservas-side-panel {
          padding: 2rem;
          background-color: var(--nique-bg);
          border: 1px solid var(--nique-border);
          border-radius: 10px;
        }
        /* Light form panel for legibility: remap ink tokens to dark tones */
        .reservas-form-panel {
          --ink-cream: #161310;
          --ink-ash: #5a5148;
          --nique-white: #161310;
          --nique-muted: #5a5148;
          --accent-sodium: #b0561c;
          color: #161310;
          color-scheme: light;
          background-color: #f7f0e3;
          border-color: #e4d6bd;
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }
        @media (min-width: 640px) {
          .form-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        .form-field {
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }
        .form-field-full {
          grid-column: 1 / -1;
        }
        label {
          font-size: 0.85rem;
          font-weight: 500;
          color: #3d362f;
        }
        input,
        select,
        textarea {
          width: 100%;
          padding: 14px 18px;
          border-radius: 10px;
          border: 1px solid #d6c6a8;
          background: #ffffff;
          color: #161310;
          font-size: 1rem;
          transition: border-color var(--transition-tactile),
            box-shadow var(--transition-tactile);
        }
        input,
        select {
          height: 54px;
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
        .reservas-form-panel :global(.btn-editorial-primary) {
          background: #161310;
          border-color: #161310;
          color: #face8d;
        }
      `}</style>
    </section>
  );
}
