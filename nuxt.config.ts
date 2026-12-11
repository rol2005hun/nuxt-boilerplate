export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  app: {
    head: {
      titleTemplate: '%s | Nuxt Boilerplate'
    }
  },

  devtools: { enabled: true },
  srcDir: 'app/',
  serverDir: 'server/',

  build: {
    transpile: ['pinia-orm']
  },

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/hints',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@nuxt/a11y',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    '@pinia/colada-nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/color-mode',
    '@nuxtjs/seo',
    'pinia-plugin-persistedstate/nuxt'
  ],

  site: {
    url: 'https://example.com',
    name: 'Nuxt Boilerplate',
    description: 'A scalable Nuxt boilerplate.'
  },

  routeRules: {
    '/**': { robots: false }
  },

  colorMode: {
    preference: 'system',
    fallback: 'light',
    classSuffix: ''
  },

  sitemap: {
    zeroRuntime: true
  },

  ogImage: {
    enabled: false
  },

  hints: {
    devtools: true,
    features: {
      lazyLoad: { logs: false, devtools: true }
    }
  },

  css: ['@/assets/scss/main.scss'],

  components: [
    { path: '~/components/shared', prefix: 'App' },
    { path: '~/features', pattern: '**/components/**/*.vue', pathPrefix: false }
  ],

  imports: {
    dirs: ['composables', 'stores', 'features/*/composables', 'features/*/stores']
  },

  i18n: {
    defaultLocale: 'en',
    locales: [{ code: 'en', name: 'English' }],
    strategy: 'no_prefix'
  },

  typescript: {
    strict: true,
    typeCheck: true,
    tsConfig: {
      compilerOptions: {
        noUnusedLocals: true,
        noUnusedParameters: true,
        noImplicitReturns: true,
        noFallthroughCasesInSwitch: true,
        noUncheckedIndexedAccess: true,
        noImplicitOverride: true,
        allowUnreachableCode: false
      }
    }
  },

  vite: {
    optimizeDeps: {
      include: ['pinia-orm', 'pinia-orm/decorators']
    }
  },

  hooks: {
    'vite:extendConfig'(config) {
      if (config.css && 'devSourcemap' in config.css) {
        const cssSourcemap = config.css.devSourcemap;
        delete config.css.devSourcemap;
        const currentSourcemap = typeof config.dev?.sourcemap === 'object' ? config.dev.sourcemap : {};
        Object.assign(config, {
          dev: {
            ...config.dev,
            sourcemap: {
              ...currentSourcemap,
              css: cssSourcemap
            }
          }
        });
      }
    }
  }
});
