import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

// Nur die echte Website (Netlify "salottinoweb", Production) ist für Google sichtbar.
// Entwürfe/Vorschauen erhalten X-Robots-Tag: noindex (siehe auch src/lib/indexing.ts).
const allowIndexing =
    process.env.SITE_NAME === 'salottinoweb' && process.env.CONTEXT === 'production';

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Wird beim Build fest eingebaut, da SITE_NAME/CONTEXT zur Laufzeit fehlen
    env: { ALLOW_INDEXING: allowIndexing ? '1' : '0' },
    // Kurzlink für Instagram-/WhatsApp-Stories: salottino.ch/panettone
    async redirects() {
        return [{ source: '/panettone', destination: '/de/panettone', permanent: false }];
    },
    async headers() {
        if (allowIndexing) return [];
        return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
    },
};

export default withNextIntl(nextConfig);
