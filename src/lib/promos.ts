/**
 * Promo catalogue transcribed from the venue's flyers (vernet-utils/promos).
 * Each promo keeps the colour palette of its original flyer so the carousel
 * and the banner feel consistent with the real communication of the bar.
 */

export type PromoStyle = 'neon' | 'solid' | 'chalk' | 'grunge' | 'gala';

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
  id: string;
  /** Path under /public. */
  image: string;
  imageAlt: string;
  /** Small label above the headline. */
  kicker: string;
  /** Main headline. */
  title: string;
  /** Short supporting lines transcribed from the flyer. */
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
    id: 'fiesta-karaoke-gratis',
    image: '/promos/cumple-gratis.webp',
    imageAlt: 'Flyer neón: Festejá tu cumple gratis, fiesta karaoke',
    kicker: '@esquinavernet',
    title: 'Festejá tu cumple gratis',
    lines: ['Fiesta karaoke', 'Envianos un msj y enterate todas las promos'],
    badge: 'GRATIS',
    cta: 'Hola! Quiero festejar mi cumple en Esquina Vernet, ¿me pasan las promos?',
    style: 'neon',
    palette: { bg: '#0a0420', bg2: '#2a0a4a', accent: '#ff4fd8', accent2: '#ffe66b', ink: '#fff4fd' },
  },
  {
    id: 'promo-fiesta-muzza',
    image: '/promos/promo-fiesta-muzza.webp',
    imageAlt: 'Flyer Promo Fiesta: 4 pizzas grandes de muzza por $50 mil',
    kicker: 'Solo delivery / take away',
    title: 'Promo Fiesta',
    lines: ['4 grandes de muzza', 'Solo WhatsApp 1164088664'],
    badge: '$50 MIL',
    cta: 'Hola! Quiero la Promo Fiesta: 4 grandes de muzza.',
    style: 'solid',
    palette: { bg: '#fde9cf', bg2: '#fcd9ae', accent: '#ff5a1f', accent2: '#6b2410', ink: '#4a1a0b' },
  },
  {
    id: 'delivery-pizzas',
    image: '/promos/delivery-pizzas.webp',
    imageAlt: 'Flyer de delivery: pizzas, empanadas y milapizzas',
    kicker: 'Delivery',
    title: 'Pizzas, empanadas y milapizzas',
    lines: ['Envía un msj y te pasamos el menú completo y las promos', 'El mejor precio y calidad'],
    cta: 'Hola! ¿Me pasan el menú completo y las promos de delivery?',
    style: 'chalk',
    palette: { bg: '#121212', bg2: '#1d1d1d', accent: '#2bb24c', accent2: '#ef4444', ink: '#f5f5f5' },
  },
  {
    id: 'delivery-burgers',
    image: '/promos/delivery-burgers.webp',
    imageAlt: 'Flyer de delivery: más de 20 variedades de burgers',
    kicker: '¿Tenés hambre?',
    title: '+20 variedades de burgers',
    lines: [
      'Pollo frito, papas con cheddar, salchi-papas',
      'Bastoncitos de muzzarella, milanesas especiales',
      'Mila pizzas para compartir y sandwiches',
    ],
    badge: 'Las mejores promos',
    cta: 'Hola! Quiero pedir delivery, ¿me pasan las promos de burgers?',
    style: 'neon',
    palette: { bg: '#050505', bg2: '#14081c', accent: '#39ff7a', accent2: '#ffa63d', ink: '#ffffff' },
  },
  {
    id: 'burger-2x1',
    image: '/promos/burger-2x1.webp',
    imageAlt: 'Flyer 2x1 en todas nuestras burgers',
    kicker: 'Día de la hamburguesa',
    title: '2x1 en todas nuestras burgers',
    lines: [
      'Venís con quien quieras y disfrutás las mejores burgers',
      'Solo consumición en el lugar, bebidas obligatorio',
      'Efectivo o transferencia',
    ],
    badge: '2x1',
    date: 'Jueves 28/5',
    pastEdition: true,
    cta: 'Hola! Quiero saber cuándo es el próximo 2x1 en burgers.',
    style: 'grunge',
    palette: { bg: '#140a05', bg2: '#2b1408', accent: '#f4b81c', accent2: '#ffffff', ink: '#ffe9b8' },
  },
  {
    id: 'noche-canto-bar',
    image: '/promos/noche-canto-bar.webp',
    imageAlt: 'Flyer Noche de Canto Bar con karaoke',
    kicker: 'Karaoke',
    title: 'Noche de Canto Bar',
    lines: ['Entrada gratis, consumición en el lugar', 'Tragos y bebidas, pizzas, burger y más'],
    date: 'Sábado 23 de julio',
    pastEdition: true,
    cta: 'Hola! Quiero saber cuándo es la próxima noche de canto bar.',
    style: 'neon',
    palette: { bg: '#0b0b0f', bg2: '#1a1022', accent: '#ff6fb5', accent2: '#ffe14d', ink: '#fff7fb' },
  },
  {
    id: 'stand-up-miercoles',
    image: '/promos/stand-up-miercoles.webp',
    imageAlt: 'Flyer Show Stand Up, especial miércoles',
    kicker: 'Especial miércoles',
    title: 'Show Stand Up',
    lines: ['Esquina Vernet', 'Avenida Vernet 101, Parque Chacabuco / CABA'],
    cta: 'Hola! Quiero reservar para el Stand Up del miércoles.',
    style: 'neon',
    palette: { bg: '#07060a', bg2: '#120b1c', accent: '#ffd21f', accent2: '#ff4fa3', ink: '#ffffff' },
  },
  {
    id: 'karaoke-gratis',
    image: '/promos/karaoke-gratis.webp',
    imageAlt: 'Flyer Gratis, vos no pagás, fiesta y diversión garantizada',
    kicker: 'Fiesta y diversión garantizada',
    title: 'Vos no pagás',
    lines: ['Cumple gratis en Esquina Vernet'],
    badge: 'GRATIS',
    cta: 'Hola! Quiero saber cómo es lo del cumple gratis.',
    style: 'neon',
    palette: { bg: '#12041f', bg2: '#3a0a45', accent: '#ffb3f0', accent2: '#faff5c', ink: '#fff0fb' },
  },
  {
    id: 'cumple-karaoke',
    image: '/promos/cumple-karaoke.webp',
    imageAlt: 'Flyer Festejá tu cumple con una espectacular noche de karaoke',
    kicker: 'Festejá tu cumple',
    title: 'Noche de karaoke',
    lines: ['Con una espectacular noche de karaoke'],
    cta: 'Hola! Quiero festejar mi cumple con una noche de karaoke.',
    style: 'neon',
    palette: { bg: '#0b0520', bg2: '#3b0a3f', accent: '#ff7ce8', accent2: '#fff35c', ink: '#fff0fb' },
  },
  {
    id: 'fiesta-karaoke-reel',
    image: '/promos/fiesta-karaoke-reel.webp',
    imageAlt: 'Historia: tu mejor fiesta de cumpleaños te espera acá',
    kicker: 'Cumpleaños',
    title: 'Fiesta karaoke',
    lines: ['Tu mejor fiesta de cumpleaños te espera acá', 'Avenida Vernet 101 CABA'],
    cta: 'Hola! Quiero reservar mi fiesta de cumpleaños.',
    style: 'neon',
    palette: { bg: '#05080f', bg2: '#240a3d', accent: '#58f2f0', accent2: '#e437ff', ink: '#f2ffff' },
  },
  {
    id: 'fiesta-de-leba',
    image: '/promos/fiesta-de-leba.webp',
    imageAlt: 'Flyer La Fiesta de Leba presenta Dúo Brillante',
    kicker: 'La Fiesta de Leba presenta',
    title: 'Dúo Brillante',
    lines: [
      'Un show de humor transformista',
      'Risas, brillo y mucho humor',
      'Reservas y consultas 11 7162-4262',
    ],
    date: 'Jueves 1 de octubre',
    pastEdition: true,
    cta: 'Hola! Quiero saber cuándo vuelve la Fiesta de Leba.',
    style: 'gala',
    palette: { bg: '#1a0830', bg2: '#4a1068', accent: '#ffc83d', accent2: '#c85cff', ink: '#fff3d6' },
  },
];

/** Three promos with clearly different palettes, rotated in the thin banner. */
export const BANNER_PROMO_IDS = [
  'fiesta-karaoke-gratis',
  'promo-fiesta-muzza',
  'delivery-pizzas',
] as const;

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

export const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 'banner-karaoke',
    style: 'neon',
    palette: PROMOS[0].palette,
    eyebrow: 'Fiesta karaoke',
    headline: 'Festejá tu cumple gratis',
    detail: 'Envianos un msj y enterate todas las promos',
    badge: 'GRATIS',
    cta: PROMOS[0].cta,
  },
  {
    id: 'banner-fiesta',
    style: 'solid',
    palette: PROMOS[1].palette,
    eyebrow: 'Promo Fiesta · solo delivery / take away',
    headline: '4 grandes de muzza',
    detail: 'Solo por WhatsApp 1164088664',
    badge: '$50 MIL',
    cta: PROMOS[1].cta,
  },
  {
    id: 'banner-delivery',
    style: 'chalk',
    palette: PROMOS[2].palette,
    eyebrow: 'Delivery',
    headline: 'Pizzas · Empanadas · Milapizzas',
    detail: 'Mandanos un msj y te pasamos el menú completo',
    badge: 'El mejor precio',
    cta: PROMOS[2].cta,
  },
];
