import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Kurzlink für Instagram-/WhatsApp-Stories: salottino.ch/panettone
    async redirects() {
        return [{ source: '/panettone', destination: '/de/panettone', permanent: false }];
    },
};

export default withNextIntl(nextConfig);

