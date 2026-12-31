// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  site: {
    url: 'https://yannick-burkard.eu.org',
    name: 'Yannick Burkard',
  },

  modules: [
    '@nuxt/ui',
    '@nuxt/fonts',
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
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
          content: "Freelance Software Engineer, specializing in Backend & DevOps",
        },
        { property: "og:site_name", content: "Yannick Burkard" },
        { property: "og:type", content: "website" },
        { property: "og:image", content: "https://yannick-burkard.eu.org/img/me.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: "https://yannick-burkard.eu.org/img/me.jpg" },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico' },
      ],
    },
  },

  i18n: {
    restructureDir: 'app/i18n',
    baseUrl: 'https://yannick-burkard.eu.org',
    strategy: "prefix_except_default",
    defaultLocale: "fr",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      fallbackLocale: 'en',
    },
    locales: [
      {
        code: "fr",
        language: "fr-FR",
        name: "Français",
      },
      {
        code: "en",
        language: "en-US",
        name: "English",
      },
    ],
  },
})
