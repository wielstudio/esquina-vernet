'use client';

import React, { useEffect, useState } from 'react';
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

  // Full-screen viewer: its toolbar is the only nav (logo, order, close).
  return (
    <main style={{ height: '100dvh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <MenuViewer openingHours={config.openingHours} />
    </main>
  );
}
