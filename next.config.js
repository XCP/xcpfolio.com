/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      { source: '/.well-known/:path*', headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }] },
      {
        source: '/.well-known/wallet-app.json',
        headers: [{ key: 'Content-Type', value: 'application/json; charset=utf-8' }],
      },
      { source: '/wallet-app/:path*', headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }] },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/:asset.json',
        destination: '/data/assets/:asset.json',
      },
    ];
  },
};

module.exports = nextConfig;
