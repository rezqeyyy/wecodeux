import type { MetadataRoute } from 'next';
import { bases } from '@/domain/catalog';
import { projects } from '@/content/projects';
import { site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/services',
    ...bases.map((b) => `/services/${b.slug}`),
    '/pricing',
    '/order',
    '/track',
    '/work',
    ...projects.map((p) => `/work/${p.slug}`),
    '/how-it-works',
    '/questions',
    '/contact',
    '/privacy',
  ].map((p) => ({ url: site.url + p }));
}
