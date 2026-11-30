import type { Metadata } from 'next';
import { Allura, Anton, Plus_Jakarta_Sans } from 'next/font/google';
import StyledJsxRegistry from './StyledJsxRegistry';
import { Analytics } from '@/components/Analytics';
import { restaurantJsonLd } from '@/lib/seo';
import { SITE_URL } from '@/lib/site-url';
import './globals.css';

const allura = Allura({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
  display: 'swap',
});

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-impact',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: 'Esquina Vernet | Bar en Parque Chacabuco, Gastronomía y Stand Up',
  description:
    'Esquina Vernet en Av. Vernet 101, Parque Chacabuco, Buenos Aires. Bar de barrio, pizzas, hamburguesas, tapeos, barra de tragos y noches de stand up y cena show.',
  keywords: [
    'Esquina Vernet',
    'bar en Parque Chacabuco',
    'stand up en Buenos Aires',
    'cena show',
    'pizzas',
    'hamburguesas',
    'Av. Vernet 101',
  ],
  authors: [{ name: 'Esquina Vernet' }],
  openGraph: {
    title: 'Esquina Vernet | Esta esquina no se termina cuando termina la cena',
    description:
      'Bar de barrio, gastronomía para compartir y escenario en Av. Vernet 101, Parque Chacabuco, Buenos Aires.',
    locale: 'es_AR',
    type: 'website',
    siteName: 'Esquina Vernet',
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${allura.variable} ${anton.variable} ${plusJakartaSans.variable}`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=chillax@400,500,600&display=swap"
          crossOrigin="anonymous"
        />
        <link rel="alternate" type="text/plain" href={`${SITE_URL}/llms.txt`} title="llms.txt" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd()) }}
        />
      </head>
      <body>
        <StyledJsxRegistry>{children}</StyledJsxRegistry>
        <Analytics />
      </body>
    </html>
  );
}
