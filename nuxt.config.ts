// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  modules: [
    '@nuxt/ui',
    '@nuxt/fonts',
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxtjs/i18n',
    '@nuxtjs/turnstile',
  ],

  css: ['~/assets/css/main.css'],

  router: {
    options: {
      scrollBehaviorType: 'smooth'
    }
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },

    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      titleTemplate: "%s %separator %siteName",
      templateParams: {
        siteName: "Yannick Burkard",
        separator: "|",
      },
      meta: [
        {
          name: "description",
          content: "Software Engineer, specializing in Backend & DevOps",
        },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
      ],
    },
  },

  i18n: {
    restructureDir: 'app/i18n',
    strategy: "no_prefix",
    defaultLocale: "en",
    locales: [
      {
        code: "fr",
        name: "Français",
      },
      {
        code: "en",
        name: "English",
      },
    ],
  },
})
