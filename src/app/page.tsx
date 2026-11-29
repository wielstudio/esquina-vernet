'use client';

import React, { useEffect, useState } from 'react';
import { BrandProposition } from '@/components/BrandProposition';
import { ContactAndFooter } from '@/components/ContactAndFooter';
import { FloatingUtilities } from '@/components/FloatingUtilities';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { MenuSection } from '@/components/MenuSection';
import { ProductsCarousel } from '@/components/ProductsCarousel';
import { PromosCarousel } from '@/components/PromosCarousel';
import { ReservationsSection } from '@/components/ReservationsSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { StandUpSection } from '@/components/StandUpSection';
import {
  DEFAULT_SITE_CONFIG,
  loadSiteConfig,
  saveSiteConfig,
  VENUE_INFO,
  type ReservationRequest,
  type SiteConfig,
} from '@/lib/site-store';

export default function HomePage() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [preselectedShow, setPreselectedShow] = useState<{
    title: string;
    fecha: string;
  } | null>(null);

  useEffect(() => {
    setConfig(loadSiteConfig());
    const sync = () => setConfig(loadSiteConfig());
    window.addEventListener('esquina-vernet-config-updated', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('esquina-vernet-config-updated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const handleReserveShow = (showTitle: string, fecha: string) => {
    setPreselectedShow({ title: showTitle, fecha });
    const target = document.getElementById('reservas');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReservationSubmit = (req: ReservationRequest) => {
    const updated: SiteConfig = {
      ...config,
      reservations: [req, ...config.reservations],
    };
    setConfig(updated);
    saveSiteConfig(updated);
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BarOrPub',
    name: VENUE_INFO.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: VENUE_INFO.address,
      addressLocality: VENUE_INFO.neighborhood,
      addressRegion: 'Ciudad Autónoma de Buenos Aires',
      addressCountry: 'AR',
    },
    telephone: VENUE_INFO.phoneDisplay,
    sameAs: [VENUE_INFO.instagramUrl],
    servesCuisine: ['Pizzas', 'Hamburguesas', 'Tapeos', 'Tragos'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header
        promoBanner={config.promoBanner}
        promoBannerEnabled={config.promoBannerEnabled}
        openingHours={config.openingHours}
      />

      <main>
        <Hero
          facadeImageUrl={config.facadeImageUrl}
          venueGalleryUrls={config.venueGalleryUrls}
        />

        <BrandProposition
          highlights={config.highlights}
          kitchenGalleryUrls={config.kitchenGalleryUrls}
        />

        <ProductsCarousel />

        <PromosCarousel />

        <StandUpSection
          events={config.events}
          stageGalleryUrls={config.stageGalleryUrls}
          onReserveShow={handleReserveShow}
        />

        <MenuSection
          menuImageUrl={config.menuImageUrl}
          menuPageUrls={config.menuPageUrls}
        />

        <ReviewsSection reviews={config.reviews} />

        <ReservationsSection
          openingHours={config.openingHours}
          preselectedShow={preselectedShow}
          onReservationSubmit={handleReservationSubmit}
        />
      </main>

      <ContactAndFooter />

      <FloatingUtilities />
    </>
  );
}
