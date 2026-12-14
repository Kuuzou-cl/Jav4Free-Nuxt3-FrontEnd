export default defineNuxtConfig({
  compatibilityDate: '2026-12-13',
  devServer: {
    port: 3000
  },
  app: {
    head: {
      title: 'Jav4Free | Japanese Adult Videos for Free | Streaming Service',
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'theme-color', content: '#0D0D12' }],
      link: [{ rel: 'icon', type: 'image/png', href: '/faviconJ4F.ico' }],
      script: [{ src: 'https://cdn.fluidplayer.com/v3/current/fluidplayer.min.js' }]
    },
  },
  runtimeConfig: {
    public: {
      appEnv: 'production',
      apiBase: process.env.NUXT_PUBLIC_API_BASE,
      apiTokenCloudflare: process.env.API_TOKEN_CLOUDFLARE_IMAGES
    }
  },
  // Inter is self-hosted (no requests to Google Fonts); the variable font covers every weight.
  css: ['@fontsource-variable/inter', '~/assets/scss/main.scss', '@fortawesome/fontawesome-svg-core/styles.css'],
  modules: [
    '@nuxtjs/device'
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          // Bootstrap 5.3 todavía usa @import y funciones globales de Sass:
          // silenciamos los avisos de deprecación de dependencias para mantener el log limpio.
          quietDeps: true,
          silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function']
        }
      }
    }
  },
  build: {
    transpile: [
      '@fortawesome/fontawesome-svg-core',
      '@fortawesome/free-brands-svg-icons',
      '@fortawesome/free-regular-svg-icons',
      '@fortawesome/free-solid-svg-icons',
      '@fortawesome/vue-fontawesome'
    ]
  }
})
