/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'apod.nasa.gov',
      },
      {
        protocol: 'https',
        hostname: 'science.nasa.gov',
      },
      {
        protocol: 'https',
        hostname: 'assets.science.nasa.gov',
      }
    ],
  }
}

module.exports = nextConfig
