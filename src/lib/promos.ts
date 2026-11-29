/**
 * Promo catalogue built from the venue's flyers (vernet-utils/promos).
 * The flyers were redrawn as CSS/SVG artwork (see components/PromoArt.tsx);
 * repeated flyers were merged and the copy reorganised for the web. Each
 * promo keeps the colour palette of its original flyer.
 */

export type PromoStyle = 'neon' | 'solid' | 'chalk' | 'grunge' | 'gala';

export type PromoArtId =
  | 'cumple-karaoke'
  | 'promo-fiesta'
  | 'delivery-pizzas'
  | 'delivery-burgers'
  | 'burger-2x1'
  | 'canto-bar'
  | 'stand-up'
  | 'fiesta-leba';

export interface PromoPalette {
  /** Card / banner background. */
  bg: string;
  /** Second stop for gradients. */
  bg2: string;
  /** Main accent (headline). */
  accent: string;
  /** Secondary accent (kicker, borders). */
  accent2: string;
  /** Body text colour. */
  ink: string;
}

export interface PromoItem {
  id: PromoArtId;
  /** Accessible description of the drawn artwork. */
  artLabel: string;
  /** Original flyers this promo was built from. */
  sources: string[];
  kicker: string;
  title: string;
  lines: string[];
  /** Highlight (price, "GRATIS", "2x1"...). */
  badge?: string;
  /** Fixed date printed on the flyer, if any. */
  date?: string;
  /** Flyer was tied to a past date: shown as previous edition. */
  pastEdition?: boolean;
  /** WhatsApp pre-filled message. */
  cta: string;
  style: PromoStyle;
  palette: PromoPalette;
}

export const PROMOS: PromoItem[] = [
  {
    id: 'cumple-karaoke',
    artLabel: 'Arte neón: Festejá tu cumple gratis, fiesta karaoke',
    sources: ['promo-7.png', 'promo-8.png', 'promo-9.png', 'promo11.png'],
    kicker: 'Fiesta karaoke',
    title: 'Festejá tu cumple gratis',
    lines: [
      'Vos no pagás: fiesta y diversión garantizada',
      'Una noche de karaoke para vos y tus invitados',
      'Escribinos y te pasamos todas las promos',
    ],
    badge: 'Gratis',
    cta: 'Hola! Quiero festejar mi cumple en Esquina Vernet, ¿me pasan las promos?',
    style: 'neon',
    palette: { bg: '#0a0420', bg2: '#2a0a4a', accent: '#ff4fd8', accent2: '#ffe66b', ink: '#fff4fd' },
  },
  {
    id: 'promo-fiesta',
    artLabel: 'Arte: Promo Fiesta, 4 pizzas grandes de muzza por $50 mil',
    sources: ['promo-2.png'],
    kicker: 'Solo delivery / take away',
    title: 'Promo Fiesta',
    lines: ['4 pizzas grandes de muzza', 'Pedila solo por WhatsApp al 11 6408-8664'],
    badge: '$50 mil',
    cta: 'Hola! Quiero la Promo Fiesta: 4 grandes de muzza.',
    style: 'solid',
    palette: { bg: '#fde9cf', bg2: '#fcd9ae', accent: '#ff5a1f', accent2: '#6b2410', ink: '#4a1a0b' },
  },
  {
    id: 'delivery-pizzas',
    artLabel: 'Arte pizarra: pizzas, empanadas y milapizzas por delivery',
    sources: ['promo-5.jpeg'],
    kicker: 'Delivery',
    title: 'Pizzas, empanadas y milapizzas',
    lines: ['Mandanos un mensaje y te pasamos el menú completo y las promos', 'El mejor precio y calidad'],
    cta: 'Hola! ¿Me pasan el menú completo y las promos de delivery?',
    style: 'chalk',
    palette: { bg: '#141414', bg2: '#222222', accent: '#2bb24c', accent2: '#ef4444', ink: '#f5f5f5' },
  },
  {
    id: 'delivery-burgers',
    artLabel: 'Arte neón: más de 20 variedades de burgers por delivery',
    sources: ['promo-6.jpeg'],
    kicker: '¿Tenés hambre?',
    title: '+20 variedades de burgers',
    lines: [
      'Pollo frito, papas con cheddar, salchipapas',
      'Bastoncitos de muzzarella, milanesas especiales y sandwiches',
    ],
    badge: 'Delivery',
    cta: 'Hola! Quiero pedir delivery, ¿me pasan las promos de burgers?',
    style: 'neon',
    palette: { bg: '#050505', bg2: '#16081f', accent: '#39ff7a', accent2: '#ffa63d', ink: '#ffffff' },
  },
  {
    id: 'stand-up',
    artLabel: 'Arte neón: Show de Stand Up, especial miércoles',
    sources: ['promo-4.png'],
    kicker: 'Especial miércoles',
    title: 'Show de Stand Up',
    lines: ['Humor en vivo en Esquina Vernet', 'Av. Vernet 101, Parque Chacabuco'],
    cta: 'Hola! Quiero reservar para el Stand Up del miércoles.',
    style: 'neon',
    palette: { bg: '#07060a', bg2: '#140c20', accent: '#ffd21f', accent2: '#ff4fa3', ink: '#ffffff' },
  },
  {
    id: 'burger-2x1',
    artLabel: 'Arte: 2x1 en todas nuestras burgers',
    sources: ['promo-3.png'],
    kicker: 'Día de la hamburguesa',
    title: '2x1 en todas nuestras burgers',
    lines: [
      'Vení con quien quieras',
      'Solo para consumir en el lugar, con bebida',
      'Efectivo o transferencia',
    ],
    badge: '2x1',
    date: 'Jueves 28/5',
    pastEdition: true,
    cta: 'Hola! Quiero saber cuándo es el próximo 2x1 en burgers.',
    style: 'grunge',
    palette: { bg: '#140a05', bg2: '#2e160a', accent: '#f4b81c', accent2: '#ffffff', ink: '#ffe9b8' },
  },
  {
    id: 'canto-bar',
    artLabel: 'Arte neón: Noche de Canto Bar, karaoke con entrada gratis',
    sources: ['promo-1.png'],
    kicker: 'Karaoke',
    title: 'Noche de Canto Bar',
    lines: ['Entrada gratis, consumición en el lugar', 'Tragos, pizzas, burgers y más'],
    badge: 'Entrada gratis',
    date: 'Sábado 23 de julio',
    pastEdition: true,
    cta: 'Hola! Quiero saber cuándo es la próxima noche de canto bar.',
    style: 'neon',
    palette: { bg: '#0b0b0f', bg2: '#1c1024', accent: '#ff6fb5', accent2: '#ffe14d', ink: '#fff7fb' },
  },
  {
    id: 'fiesta-leba',
    artLabel: 'Arte: La Fiesta de Leba presenta Dúo Brillante',
    sources: ['promo-10.png'],
    kicker: 'La Fiesta de Leba presenta',
    title: 'Dúo Brillante',
    lines: ['Show de humor transformista', 'Risas, brillo, música y mucho humor', 'Reservas: 11 7162-4262'],
    date: 'Jueves 1 de octubre',
    pastEdition: true,
    cta: 'Hola! Quiero saber cuándo vuelve la Fiesta de Leba.',
    style: 'gala',
    palette: { bg: '#1a0830', bg2: '#4a1068', accent: '#ffc83d', accent2: '#c85cff', ink: '#fff3d6' },
  },
];

const byId = (id: PromoArtId) => PROMOS.find((p) => p.id === id)!;

export interface BannerSlide {
  id: string;
  style: PromoStyle;
  palette: PromoPalette;
  eyebrow: string;
  headline: string;
  detail: string;
  badge: string;
  cta: string;
}

/** Three promos with clearly different palettes, rotated in the thin banner. */
export const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 'banner-karaoke',
    style: 'neon',
    palette: byId('cumple-karaoke').palette,
    eyebrow: 'Fiesta karaoke',
    headline: 'Festejá tu cumple gratis',
    detail: 'Envianos un msj y enterate todas las promos',
    badge: 'GRATIS',
    cta: byId('cumple-karaoke').cta,
  },
  {
    id: 'banner-fiesta',
    style: 'solid',
    palette: byId('promo-fiesta').palette,
    eyebrow: 'Promo Fiesta · solo delivery / take away',
    headline: '4 grandes de muzza',
    detail: 'Solo por WhatsApp 1164088664',
    badge: '$50 MIL',
    cta: byId('promo-fiesta').cta,
  },
  {
    id: 'banner-delivery',
    style: 'chalk',
    palette: byId('delivery-pizzas').palette,
    eyebrow: 'Delivery',
    headline: 'Pizzas · Empanadas · Milapizzas',
    detail: 'Mandanos un msj y te pasamos el menú completo',
    badge: 'El mejor precio',
    cta: byId('delivery-pizzas').cta,
  },
];
