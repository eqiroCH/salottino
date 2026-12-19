import { MetadataRoute } from 'next';
import { allowIndexing } from '@/lib/indexing';

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing) {
    // Entwurf/Vorschau: für Suchmaschinen komplett gesperrt
    return { rules: { userAgent: '*', disallow: '/' } };
  }
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/',
    },
    sitemap: 'https://salottino.ch/sitemap.xml',
  };
}
