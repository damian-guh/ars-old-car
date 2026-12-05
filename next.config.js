/** @type {import('next').NextConfig} */
module.exports = {
  output: 'standalone',
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  compiler: {
    styledComponents: true,
  },
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'www.datocms-assets.com' },
      { protocol: 'http', hostname: 'localhost' },
      { protocol: 'https', hostname: 'arsoldcar.pl' },
      { protocol: 'https', hostname: 'dev.arsoldcar.pl' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
};
