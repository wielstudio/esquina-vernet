'use client';

export type EventStatus = 'Próximamente' | 'Últimos lugares' | 'Agotado';

export interface StandUpEvent {
  id: string;
  fecha: string;
  hora: string;
  titulo: string;
  estado: EventStatus;
  descripcion?: string;
}

export interface OpeningHourDay {
  dayIndex: number; // 0 = Domingo, 1 = Lunes, ... 6 = Sábado
  label: string;
  open: boolean;
  from: string; // HH:MM
  to: string;   // HH:MM (puede cruzar medianoche, ej. 02:00)
}

export interface SocialPost {
  id: string;
  titulo: string;
  formato: 'Feed' | 'Reel' | 'Historia';
  estado: 'Borrador' | 'Programado' | 'Publicado';
  fechaObjetivo: string;
  copy: string;
  hashtags: string;
}

export interface ReviewItem {
  id: string;
  autor: string;
  fuente: 'Google' | 'Instagram';
  texto: string;
  fecha: string;
  rating?: number;
  detalle?: string;
}

export interface FeaturedHighlight {
  id: string;
  categoria: string;
  titulo: string;
  detalle: string;
}

export interface ReservationRequest {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  fecha: string;
  horario: string;
  personas: string;
  motivo: 'Cena' | 'Stand Up' | 'Cumpleaños' | 'Otro';
  comentarios: string;
  showAsociado?: string;
  creadaEn: string;
}

export interface SiteConfig {
  promoBanner: string;
  promoBannerEnabled: boolean;
  facadeImageUrl: string;
  menuImageUrl: string;
  venueGalleryUrls: string[];
  kitchenGalleryUrls: string[];
  stageGalleryUrls: string[];
  menuPageUrls: string[];
  openingHours: OpeningHourDay[];
  events: StandUpEvent[];
  socialPosts: SocialPost[];
  reviews: ReviewItem[];
  highlights: FeaturedHighlight[];
  reservations: ReservationRequest[];
}

export const VENUE_INFO = {
  name: 'Esquina Vernet',
  address: 'Av. Vernet 101',
  neighborhood: 'Parque Chacabuco',
  city: 'Buenos Aires',
  fullAddress: 'Av. Vernet 101, Parque Chacabuco, Buenos Aires',
  phoneDisplay: '+54 9 11 6408-8664',
  phoneRaw: '5491164088664',
  googleRating: 4.4,
  googleReviewCount: 739,
  facebookRecommendPct: 92,
  facebookReviewCount: 244,
  landlineDisplay: '(011) 6408-8664',
  landlineRaw: '541164088664',
  email: 'vernetbar@gmail.com',
  facebookUrl: 'https://www.facebook.com/EsquinaVernet',
  instagramHandle: '@esquinavernet',
  instagramUrl: 'https://www.instagram.com/esquinavernet/',
  // Placeholder: confirm the venue's real TikTok handle.
  tiktokUrl: 'https://www.tiktok.com/@esquinavernet',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Av.+Vernet+101,+Parque+Chacabuco,+Buenos+Aires&output=embed',
  mapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+Vernet+101,+Parque+Chacabuco,+Buenos+Aires',
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  promoBanner:
    'Gastronomía, barra y noches de Stand Up · Reservas abiertas por WhatsApp',
  promoBannerEnabled: true,
  facadeImageUrl: '',
  menuImageUrl: '',
  venueGalleryUrls: [],
  kitchenGalleryUrls: [],
  stageGalleryUrls: [],
  menuPageUrls: [],
  openingHours: [
    { dayIndex: 1, label: 'Lunes', open: false, from: '19:00', to: '01:00' },
    { dayIndex: 2, label: 'Martes', open: false, from: '19:00', to: '01:00' },
    { dayIndex: 3, label: 'Miércoles', open: true, from: '19:00', to: '01:00' },
    { dayIndex: 4, label: 'Jueves', open: true, from: '19:00', to: '01:30' },
    { dayIndex: 5, label: 'Viernes', open: true, from: '19:00', to: '02:30' },
    { dayIndex: 6, label: 'Sábado', open: true, from: '19:00', to: '02:30' },
    { dayIndex: 0, label: 'Domingo', open: true, from: '19:00', to: '00:30' },
  ],
  events: [],
  socialPosts: [
    {
      id: 'post-1',
      titulo: 'Noche de esquina en Parque Chacabuco',
      formato: 'Feed',
      estado: 'Borrador',
      fechaObjetivo: '',
      copy: 'Una esquina para comer, brindar y quedarse. Pizzas, burgers, tapeos, barra y escenario en Av. Vernet 101.',
      hashtags: '#EsquinaVernet #ParqueChacabuco #BuenosAires #BarCultural',
    },
  ],
  reviews: [],
  highlights: [
    {
      id: 'hl-1',
      categoria: 'Gastronomía',
      titulo: 'Pizzas, burgers y tapeos para compartir',
      detalle:
        'Platos pensados para pedir al centro de la mesa, acompañar con otra ronda y disfrutar sin apuro.',
    },
    {
      id: 'hl-2',
      categoria: 'Barra',
      titulo: 'Cerveza, tragos y bebidas de noche',
      detalle:
        'Una barra activa toda la noche para arrancar la charla antes del show o estirar la sobremesa.',
    },
    {
      id: 'hl-3',
      categoria: 'Escenario',
      titulo: 'Stand Up, cenas show y fechas especiales',
      detalle:
        'Cuando baja la luz, el salón se transforma en punto de encuentro cultural del barrio.',
    },
  ],
  reservations: [],
};

const STORAGE_KEY = 'esquina-vernet-site-config-v1';

export function loadSiteConfig(): SiteConfig {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      venueGalleryUrls: Array.isArray(parsed.venueGalleryUrls)
        ? parsed.venueGalleryUrls
        : [],
      kitchenGalleryUrls: Array.isArray(parsed.kitchenGalleryUrls)
        ? parsed.kitchenGalleryUrls
        : [],
      stageGalleryUrls: Array.isArray(parsed.stageGalleryUrls)
        ? parsed.stageGalleryUrls
        : [],
      menuPageUrls: Array.isArray(parsed.menuPageUrls)
        ? parsed.menuPageUrls
        : [],
      openingHours:
        Array.isArray(parsed.openingHours) && parsed.openingHours.length === 7
          ? parsed.openingHours
          : DEFAULT_SITE_CONFIG.openingHours,
      events: Array.isArray(parsed.events) ? parsed.events : [],
      socialPosts: Array.isArray(parsed.socialPosts)
        ? parsed.socialPosts
        : DEFAULT_SITE_CONFIG.socialPosts,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      highlights:
        Array.isArray(parsed.highlights) && parsed.highlights.length > 0
          ? parsed.highlights
          : DEFAULT_SITE_CONFIG.highlights,
      reservations: Array.isArray(parsed.reservations) ? parsed.reservations : [],
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export function saveSiteConfig(config: SiteConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    window.dispatchEvent(new CustomEvent('esquina-vernet-config-updated'));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export const RESERVE_MESSAGE =
  'Hola Esquina Vernet, quiero reservar una mesa.';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${VENUE_INFO.phoneRaw}?text=${encodeURIComponent(message)}`;
}

function parseMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

export function getBuenosAiresNow(): {
  dayIndex: number;
  minutesNow: number;
  timeFormatted: string;
} {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const hour = Number(hourStr) % 24;
  const minute = Number(minuteStr);

  return {
    dayIndex: dayMap[weekdayStr] ?? now.getDay(),
    minutesNow: hour * 60 + minute,
    timeFormatted: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
  };
}

export function evaluateOpenStatus(hours: OpeningHourDay[]): {
  isOpen: boolean;
  today: OpeningHourDay | undefined;
  timeFormatted: string;
} {
  const { dayIndex, minutesNow, timeFormatted } = getBuenosAiresNow();
  const today = hours.find((d) => d.dayIndex === dayIndex);
  const yesterdayIndex = (dayIndex + 6) % 7;
  const yesterday = hours.find((d) => d.dayIndex === yesterdayIndex);

  let isOpen = false;

  if (today && today.open) {
    const start = parseMinutes(today.from);
    const end = parseMinutes(today.to);
    if (end > start) {
      if (minutesNow >= start && minutesNow < end) isOpen = true;
    } else {
      // Crosses midnight
      if (minutesNow >= start) isOpen = true;
    }
  }

  // Also check if yesterday's shift crossed midnight into early morning today
  if (!isOpen && yesterday && yesterday.open) {
    const yStart = parseMinutes(yesterday.from);
    const yEnd = parseMinutes(yesterday.to);
    if (yEnd <= yStart && minutesNow < yEnd) {
      isOpen = true;
    }
  }

  return { isOpen, today, timeFormatted };
}

// Reseñas de Google Maps. Las `real-*` son reales; las `mock-*` son placeholders
// hasta cargar más reseñas reales (reemplazar/borrar).
export const MOCK_REVIEWS: ReviewItem[] = [
  {
    id: 'real-1',
    autor: 'Val Kravetz',
    fuente: 'Google',
    rating: 5,
    fecha: 'hace 2 meses',
    detalle: 'Comida 5 · Servicio 5 · Ambiente 5',
    texto:
      'Fuimos con amigas a festejar cumples varios. Vivo a dos cuadras, el lugar se llena y la gente se re copa. La atención de 10, desde la mesera, Joel y su novia y Pau la cantante. La hamburguesa abundante y exquisita. Volveremos. Anoche lo dimos todo! Karaoke buena onda y morfi, ¿qué más querés?',
  },
  {
    id: 'real-2',
    autor: 'Melinita Verde',
    fuente: 'Google',
    fecha: 'hace 2 meses',
    texto:
      'Fui con amigas por un cumple. La comida riquísima, la animación del show de karaoke muy buena, ni tengo nada malo para decir. Lo súper recomiendo. No es un lugar para bailar por una cuestión de espacio, pero sí para pasar un lindo momento.',
  },
  {
    id: 'real-3',
    autor: 'Anibal Detoffoli',
    fuente: 'Google',
    fecha: 'hace 5 meses',
    texto:
      'Una locura la fiesta que se arma en cada cumpleaños. Muchos me lo recomendaban pero no me animaba, ahora no nos sacan más de acá. La comida súper accesible con esos menús fijos de cumples, los tragos son enormes y de calidad. Sin palabras, asombrado por la buena atención y predisposición para ayudarme a organizar; en otros lados fueron muy cortantes, acá me sentí de la familia.',
  },
  {
    id: 'real-4',
    autor: 'Maria Mañoso',
    fuente: 'Google',
    fecha: 'hace 1 semana',
    texto:
      'Hermoso lugar. Excelente atención, buena energía. Si querés pasar una linda noche, no dejes de conocer Esquina Vernet. Súper divertido, la pasamos genial. Gracias.',
  },
  { id: 'mock-1', autor: 'Martín R.', fuente: 'Google', rating: 4, fecha: 'hace 1 mes', texto: 'Bar de barrio de los de antes, buenos tragos y tapeos para compartir. Volvemos seguro.' },
  { id: 'mock-2', autor: 'Camila S.', fuente: 'Google', rating: 5, fecha: 'hace 1 mes', texto: 'Las pizzas son enormes y el ambiente es muy cálido. Súper recomendable.' },
  { id: 'mock-3', autor: 'Nicolás P.', fuente: 'Google', rating: 4, fecha: 'hace 2 meses', texto: 'Noche de stand up muy divertida. La comida llegó rápido y el precio es razonable.' },
  { id: 'mock-4', autor: 'Sofía G.', fuente: 'Google', rating: 5, fecha: 'hace 3 meses', texto: 'Un lugar con onda en Parque Chacabuco. Los mozos son amables y la barra, increíble.' },
];
