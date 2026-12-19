import { redirects, routes, origin } from './shared/site'

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],
  typescript: { strict: true },
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      meta: [{ name: 'theme-color', content: '#f5f2eb' }],
    },
  },
  i18n: {
    baseUrl: origin,
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en', file: 'en.json' },
      { code: 'fr', language: 'fr', file: 'fr.json' },
    ],
  },
  nitro: {
    preset: 'node-server',
    compressPublicAssets: { gzip: true, brotli: true },
    prerender: { routes: [...routes, '/sitemap.xml'], crawlLinks: false, failOnError: true },
  },
  routeRules: {
    ...Object.fromEntries(
      Object.entries(redirects).map(([from, to]) => [from, { redirect: { to, statusCode: 301 } }]),
    ),
    '/art/fil-vivant.v1.json': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    '/images/**': { headers: { 'cache-control': 'public, max-age=86400, stale-while-revalidate=604800' } },
  },
})
