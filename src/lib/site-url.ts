import { BASE_PATH } from './asset';

/** Public origin + base path, used for canonical URLs, sitemap and llms.txt. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? `https://wielstudio.github.io${BASE_PATH}`
).replace(/\/$/, '');
