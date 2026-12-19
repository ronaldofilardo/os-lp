import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { NextConfig } from 'next'

const PROJECT_ROOT = path.dirname(fileURLToPath(import.meta.url))

const PRIVATE_172_RANGE = Array.from({ length: 16 }, (_, index) => `172.${16 + index}.*.*`)

const extraOrigins = (process.env.ALLOWED_DEV_ORIGINS ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter((origin) => origin.length > 0)

export const DEV_ORIGINS: readonly string[] = [
  '192.168.*.*',
  '10.*.*.*',
  ...PRIVATE_172_RANGE,
  '*.local',
  ...extraOrigins,
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: PROJECT_ROOT,
  },
  // Só vale em `next dev`: permite abrir o servidor local pelo IP da rede (ex.: celular).
  allowedDevOrigins: [...DEV_ORIGINS],
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      {
        source: '/artigos/historico-omni-sistemas-trajetoria-1997',
        destination: '/artigos/historico-omni-sistemas-trajetoria-1996',
        permanent: true,
      },
      {
        source: '/sobre',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/contato',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/privacidade',
        destination: '/privacy',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Link',
            value: '<https://omni-sistemas.com/llms.txt>; rel="describedby"',
          },
        ],
      },
    ]
  },
}

export default nextConfig
