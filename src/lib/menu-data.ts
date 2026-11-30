/**
 * Mock menu for the /carta viewer. Sample texts only, not the venue's real
 * menu, and no prices ("$ precio" placeholders). Replace with real data.
 */

export type Lang = 'es' | 'en';
export type L10n = Record<Lang, string>;

export interface MenuItem {
  name: L10n;
  desc?: L10n;
  /** Price set from /admin; the "$ precio" placeholder shows when empty. */
  price?: string;
}

export interface MenuSectionData {
  id: string;
  kicker: L10n;
  title: L10n;
  layout?: 'list' | 'grid';
  items: MenuItem[];
}

export interface MenuPage {
  id: string;
  /** Closing page with hours, address, socials, phone and a QR. */
  info?: boolean;
  sections: MenuSectionData[];
}

const t = (es: string, en: string): L10n => ({ es, en });

/** Day names by dayIndex (0 = Sunday), matching OpeningHourDay. */
export const DAY_NAMES: L10n[] = [
  { es: 'Domingo', en: 'Sunday' },
  { es: 'Lunes', en: 'Monday' },
  { es: 'Martes', en: 'Tuesday' },
  { es: 'Miércoles', en: 'Wednesday' },
  { es: 'Jueves', en: 'Thursday' },
  { es: 'Viernes', en: 'Friday' },
  { es: 'Sábado', en: 'Saturday' },
];

export const MENU_PAGES: MenuPage[] = [
  {
    id: 'p1',
    sections: [
      {
        id: 'pizzas',
        kicker: t('A la piedra', 'Stone baked'),
        title: t('Pizzas', 'Pizzas'),
        items: [
          { name: t('Muzzarella', 'Mozzarella'), desc: t('Salsa de tomate, muzzarella, orégano y aceitunas.', 'Tomato sauce, mozzarella, oregano and olives.') },
          { name: t('Napolitana', 'Napoletana'), desc: t('Muzzarella, rodajas de tomate, ajo y perejil.', 'Mozzarella, sliced tomato, garlic and parsley.') },
          { name: t('Fugazzeta', 'Fugazzeta'), desc: t('Rellena de muzzarella con cebolla dorada.', 'Stuffed with mozzarella and golden onions.') },
          { name: t('Rúcula y crudo', 'Arugula & prosciutto'), desc: t('Muzzarella, jamón crudo, rúcula fresca y parmesano.', 'Mozzarella, prosciutto, fresh arugula and parmesan.') },
          { name: t('Salame', 'Salami'), desc: t('Muzzarella y rodajas de salame de campo.', 'Mozzarella and country-style salami.') },
          { name: t('Tomate fresco', 'Fresh tomato'), desc: t('Tomate en cubos, albahaca y aceite de oliva.', 'Diced tomato, basil and olive oil.') },
          { name: t('Especial Vernet', 'Vernet special'), desc: t('Jamón, morrones asados, huevo y aceitunas.', 'Ham, roasted peppers, egg and olives.') },
        ],
      },
    ],
  },
  {
    id: 'p2',
    sections: [
      {
        id: 'empanadas',
        kicker: t('Al horno', 'Oven baked'),
        title: t('Empanadas', 'Empanadas'),
        layout: 'grid',
        items: [
          { name: t('Carne a cuchillo', 'Hand-cut beef') },
          { name: t('Jamón y queso', 'Ham & cheese') },
          { name: t('Pollo', 'Chicken') },
          { name: t('Humita', 'Sweet corn') },
          { name: t('Caprese', 'Caprese') },
          { name: t('Cebolla y queso', 'Onion & cheese') },
        ],
      },
      {
        id: 'milapizzas',
        kicker: t('Para dos', 'For two'),
        title: t('Milapizzas', 'Milanesa pizzas'),
        items: [
          { name: t('Napolitana con papas', 'Napoletana with fries'), desc: t('Milanesa de ternera, salsa, muzzarella y tomate.', 'Breaded veal, sauce, mozzarella and tomato.') },
          { name: t('Fugazzeta con papas', 'Fugazzeta with fries'), desc: t('Cebolla dorada y muzzarella gratinada.', 'Golden onions and melted mozzarella.') },
          { name: t('Cheddar y panceta', 'Cheddar & bacon'), desc: t('Cheddar fundido, panceta crocante y verdeo.', 'Melted cheddar, crispy bacon and scallions.') },
        ],
      },
      {
        id: 'compartir',
        kicker: t('Tapeos', 'Bites'),
        title: t('Para compartir', 'To share'),
        items: [
          { name: t('Papas Vernet', 'Vernet fries'), desc: t('Cheddar, panceta y verdeo.', 'Cheddar, bacon and scallions.') },
          { name: t('Bastones de muzzarella', 'Mozzarella sticks'), desc: t('Con salsa de tomate casera.', 'With homemade tomato sauce.') },
          { name: t('Tabla de fiambres y quesos', 'Cold cuts & cheese board'), desc: t('Para picar entre amigos.', 'Made for sharing with friends.') },
        ],
      },
    ],
  },
  {
    id: 'p3',
    sections: [
      {
        id: 'burgers',
        kicker: t('Con papas', 'With fries'),
        title: t('Burgers', 'Burgers'),
        items: [
          { name: t('Clásica', 'Classic'), desc: t('Medallón de carne, lechuga, tomate y cheddar.', 'Beef patty, lettuce, tomato and cheddar.') },
          { name: t('Gratinada', 'Au gratin'), desc: t('Doble queso gratinado al horno y papas.', 'Double oven-melted cheese and fries.') },
          { name: t('Bastones', 'Mozzarella stick burger'), desc: t('Con bastones de muzzarella y salsa barbacoa.', 'With mozzarella sticks and BBQ sauce.') },
          { name: t('Cheddar & bacon', 'Cheddar & bacon'), desc: t('Cheddar, panceta crocante y cebolla caramelizada.', 'Cheddar, crispy bacon and caramelized onion.') },
          { name: t('Doble Vernet', 'Double Vernet'), desc: t('Dos medallones, doble cheddar y salsa de la casa.', 'Two patties, double cheddar and house sauce.') },
        ],
      },
      {
        id: 'postres',
        kicker: t('Para cerrar', 'To finish'),
        title: t('Postres', 'Desserts'),
        items: [
          { name: t('Copa de frutos rojos', 'Berry cup'), desc: t('Crema, frutos rojos y crumble.', 'Cream, berries and crumble.') },
          { name: t('Flan casero', 'Homemade flan'), desc: t('Con dulce de leche y crema.', 'With dulce de leche and cream.') },
          { name: t('Brownie con helado', 'Brownie with ice cream'), desc: t('Tibio, con helado de americana.', 'Warm, with vanilla ice cream.') },
        ],
      },
    ],
  },
  {
    id: 'p4',
    sections: [
      {
        id: 'tragos',
        kicker: t('Barra', 'Bar'),
        title: t('Tragos', 'Cocktails'),
        layout: 'grid',
        items: [
          { name: t('Fernet con coca', 'Fernet & cola') },
          { name: t('Gin tonic', 'Gin & tonic') },
          { name: t('Aperol spritz', 'Aperol spritz') },
          { name: t('Campari con naranja', 'Campari & orange') },
          { name: t('Mojito', 'Mojito') },
          { name: t('Caipirinha', 'Caipirinha') },
        ],
      },
      {
        id: 'cervezas',
        kicker: t('Bien frías', 'Ice cold'),
        title: t('Cervezas', 'Beers'),
        layout: 'grid',
        items: [
          { name: t('Pinta rubia', 'Golden ale pint') },
          { name: t('Pinta roja', 'Red ale pint') },
          { name: t('Pinta negra', 'Stout pint') },
          { name: t('Porrón', 'Bottled beer') },
        ],
      },
      {
        id: 'vinos',
        kicker: t('Copa o botella', 'Glass or bottle'),
        title: t('Vinos', 'Wines'),
        layout: 'grid',
        items: [
          { name: t('Malbec', 'Malbec') },
          { name: t('Cabernet', 'Cabernet') },
          { name: t('Torrontés', 'Torrontés') },
          { name: t('Espumante', 'Sparkling wine') },
        ],
      },
      {
        id: 'sin-alcohol',
        kicker: t('Sin alcohol', 'Alcohol free'),
        title: t('Bebidas', 'Soft drinks'),
        layout: 'grid',
        items: [
          { name: t('Gaseosas', 'Sodas') },
          { name: t('Agua con o sin gas', 'Still or sparkling water') },
          { name: t('Limonada con menta', 'Mint lemonade') },
          { name: t('Jugo exprimido', 'Fresh orange juice') },
        ],
      },
    ],
  },
  {
    id: 'p5',
    info: true,
    sections: [],
  },
];

export const MENU_UI: Record<string, L10n> = {
  title: t('Menú', 'Menu'),
  subtitle: t('Pizzas, burgers, tapeos y barra', 'Pizzas, burgers, bites and bar'),
  price: t('$ precio', '$ price'),
  disclaimer: t(
    'Los textos son de prueba, no es una carta real.',
    'Sample texts only, this is not a real menu.'
  ),
  page: t('Página', 'Page'),
  index: t('Índice', 'Contents'),
  order: t('Pedir', 'Order'),
  infoKicker: t('Visitanos', 'Visit us'),
  infoTitle: t('Info y contacto', 'Info & contact'),
  hoursKicker: t('Te esperamos', 'We are open'),
  hoursTitle: t('Horarios', 'Opening hours'),
  closed: t('Cerrado', 'Closed'),
  whereTitle: t('Dónde estamos', 'Find us'),
  socialTitle: t('Redes', 'Social'),
  qrPageTitle: t('Llevate el menú', 'Take the menu with you'),
  qrPageText: t(
    'Escaneá el código para abrirlo en tu celular.',
    'Scan the code to open it on your phone.'
  ),
  of: t('de', 'of'),
  close: t('Cerrar menú', 'Close menu'),
  download: t('Descargar', 'Download'),
  image: t('Imagen (PNG)', 'Image (PNG)'),
  pdf: t('PDF', 'PDF'),
  qr: t('Escanear QR', 'Scan QR'),
  qrTitle: t('Escaneá para ver la carta', 'Scan to open the menu'),
  qrHint: t('Apuntá la cámara del celular al código.', 'Point your phone camera at the code.'),
  qrDownload: t('Descargar QR', 'Download QR'),
  generating: t('Generando…', 'Generating…'),
  zoomIn: t('Acercar', 'Zoom in'),
  zoomOut: t('Alejar', 'Zoom out'),
  fit: t('Ajustar', 'Fit'),
  address: t('Av. Vernet 101 · Parque Chacabuco', 'Av. Vernet 101 · Parque Chacabuco'),
};

const MENU_STORAGE_KEY = 'esquina-vernet-menu-v1';

/** Menu pages with the edits saved from /admin applied (mock: localStorage). */
export function loadMenuPages(): MenuPage[] {
  if (typeof window === 'undefined') return MENU_PAGES;
  try {
    const raw = window.localStorage.getItem(MENU_STORAGE_KEY);
    if (!raw) return MENU_PAGES;
    const parsed = JSON.parse(raw) as MenuPage[];
    return Array.isArray(parsed) && parsed.length ? parsed : MENU_PAGES;
  } catch {
    return MENU_PAGES;
  }
}

export function saveMenuPages(pages: MenuPage[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(pages));
}

export function resetMenuPages(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(MENU_STORAGE_KEY);
}
