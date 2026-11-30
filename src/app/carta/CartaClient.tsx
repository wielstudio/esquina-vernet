'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/components/Header';
import { MenuViewer } from '@/components/MenuViewer';
import {
  DEFAULT_SITE_CONFIG,
  loadSiteConfig,
  type SiteConfig,
} from '@/lib/site-store';

export function CartaClient() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);

  useEffect(() => {
    setConfig(loadSiteConfig());
  }, []);

  // Full-screen viewer under the site nav: the page itself never scrolls.
  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Header
        promoBanner={config.promoBanner}
        promoBannerEnabled={config.promoBannerEnabled}
        openingHours={config.openingHours}
      />
      <main style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        <MenuViewer />
      </main>
    </div>
  );
}
