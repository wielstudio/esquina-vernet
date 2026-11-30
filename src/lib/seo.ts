import { MENU_PAGES } from './menu-data';
import { DEFAULT_SITE_CONFIG, VENUE_INFO } from './site-store';
import { SITE_URL } from './site-url';

const SCHEMA_DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const reserveUrl = `https://wa.me/${VENUE_INFO.phoneRaw}`;

/** schema.org Restaurant data for Google rich results and AI crawlers. */
export function restaurantJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BarOrPub',
    name: VENUE_INFO.name,
    url: `${SITE_URL}/`,
    telephone: `+${VENUE_INFO.phoneRaw}`,
    email: VENUE_INFO.email,
    image: `${SITE_URL}/venue/esquina.webp`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: VENUE_INFO.address,
      addressLocality: `${VENUE_INFO.neighborhood}, ${VENUE_INFO.city}`,
      addressRegion: 'CABA',
      addressCountry: 'AR',
    },
    hasMap: VENUE_INFO.mapsDirectUrl,
    servesCuisine: ['Pizza', 'Hamburguesas', 'Empanadas', 'Tapeos', 'Tragos'],
    hasMenu: `${SITE_URL}/carta/`,
    acceptsReservations: reserveUrl,
    priceRange: '$$',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: VENUE_INFO.googleRating,
      reviewCount: VENUE_INFO.googleReviewCount,
    },
    openingHoursSpecification: DEFAULT_SITE_CONFIG.openingHours
      .filter((d) => d.open)
      .map((d) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: SCHEMA_DAYS[d.dayIndex],
        opens: d.from,
        closes: d.to,
      })),
    sameAs: [VENUE_INFO.instagramUrl, VENUE_INFO.facebookUrl, VENUE_INFO.tiktokUrl],
  };
}

/** Plain-text summary for AI agents (https://llmstxt.org). */
export function buildLlmsTxt(): string {
  const hours = [1, 2, 3, 4, 5, 6, 0]
    .map((i) => DEFAULT_SITE_CONFIG.openingHours.find((d) => d.dayIndex === i)!)
    .map((d) => `- ${d.label}: ${d.open ? `${d.from} a ${d.to}` : 'cerrado'}`)
    .join('\n');

  const menu = MENU_PAGES.flatMap((p) => p.sections)
    .map((s) => {
      const items = s.items
        .map((it) => {
          const desc = it.desc ? `: ${it.desc.es}` : '';
          const price = it.price ? ` (${it.price})` : ' (precio a confirmar)';
          return `- ${it.name.es}${desc}${price}`;
        })
        .join('\n');
      return `### ${s.title.es}\n${items}`;
    })
    .join('\n\n');

  return `# ${VENUE_INFO.name}

> Bar de barrio en ${VENUE_INFO.fullAddress}. Pizzas, burgers, empanadas, tapeos, barra de tragos y noches de stand up.

## Datos clave
- Dirección: ${VENUE_INFO.fullAddress}
- Mapa: ${VENUE_INFO.mapsDirectUrl}
- Teléfono: ${VENUE_INFO.landlineDisplay}
- WhatsApp: ${VENUE_INFO.phoneDisplay}
- Email: ${VENUE_INFO.email}
- Instagram: ${VENUE_INFO.instagramUrl}
- Calificación Google: ${VENUE_INFO.googleRating} (${VENUE_INFO.googleReviewCount} reseñas)

## Reservas
- Reservas de mesa por WhatsApp: ${reserveUrl}
- Formulario web: ${SITE_URL}/#reservas

## Horarios
${hours}

## Menú
Menú online (ES/EN, descargable en PDF y con QR): ${SITE_URL}/carta/
Nota: menú de muestra, los textos son de prueba y los precios se cargan desde el panel.

${menu}

## Páginas
- [Inicio](${SITE_URL}/)
- [Menú](${SITE_URL}/carta/)
`;
}
