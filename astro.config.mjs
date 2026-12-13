// @ts-check
import { defineConfig, envField } from 'astro/config';
import { AstroPWAIntegration } from '@vite-pwa/astro';
import yaml from '@rollup/plugin-yaml';
import path from 'node:path';

// https://astro.build/config
export default defineConfig({
  site: 'https://actograduacion-bthsanjulian.web.app',
  integrations: [
    AstroPWAIntegration({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: [
        'favicon.ico',
        'apple-touch-icon-180x180.png',
        'img/escudo-bth.png',
        'img/people.svg',
        'img/birrete.svg',
      ],
      manifest: {
        id: '/',
        name: 'Colación BTH San Julián',
        short_name: 'BTH San Julián',
        description:
          'Acto de colación y entrega de títulos a nivel Técnico Medio - Módulo Tecnológico Productivo BTH San Julián',
        lang: 'es',
        dir: 'ltr',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#1a9f3f',
        background_color: '#ededed',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        shortcuts: [
          {
            name: 'Programa Especial',
            short_name: 'Programa',
            url: '/',
          },
          {
            name: 'Orden de Desfile',
            short_name: 'Desfile',
            url: '/desfile',
          },
          {
            name: 'Plantel Docente',
            short_name: 'Plantel',
            url: '/plantel',
          },
        ],
      },
      generateSW: {
        globPatterns: ['**/*.{js,css,html}'],
        globIgnores: ['**/node_modules/**/*', '**/404.html'],
        navigateFallback: null,
        ignoreURLParametersMatching: [/.*/],
        cleanupOutdatedCaches: true,
        parallel: {
          enabled: true,
          concurrency: 6,
        },
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'google-fonts-stylesheets',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-webfonts',
              expiration: {
                maxEntries: 30,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
      experimental: {
        directoryAndTrailingSlashHandler: true,
      },
    }),
  ],
  vite: {
    plugins: [yaml()],
    server: {
      fs: {
        allow: [
          process.cwd(),
          path.resolve('../..')
        ]
      }
    }
  },
  env: {
    schema: {
      FIREBASE_API_KEY: envField.string({ context: "client", access: "public", optional: true }),
      FIREBASE_AUTH_DOMAIN: envField.string({ context: "client", access: "public", optional: true }),
      FIREBASE_DATABASE_URL: envField.string({ context: "client", access: "public", optional: true }),
      FIREBASE_PROJECT_ID: envField.string({
        context: "client",
        access: "public",
        optional: true,
        default: "actograduacion-bthsanjulian",
      }),
      FIREBASE_STORAGE_BUCKET: envField.string({ context: "client", access: "public", optional: true }),
      FIREBASE_MESSAGING_SENDER_ID: envField.string({ context: "client", access: "public", optional: true }),
      FIREBASE_APP_ID: envField.string({ context: "client", access: "public", optional: true }),
      FIREBASE_USE_EMULATORS: envField.boolean({
        context: "client",
        access: "public",
        optional: true,
        default: false,
      }),
    }
  }
});
