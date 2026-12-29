// Le site est publié sous https://poyopote.github.io/Portfolio/
const baseURL = process.env.NUXT_APP_BASE_URL || '/Portfolio/'

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['typeface-heebo', 'typeface-kalam', 'typeface-ubuntu', '~/assets/css/main.scss'],
  app: {
    baseURL,
    head: {
      title: 'Portfolio - Steven Ladour',
      htmlAttrs: { lang: 'fr' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Ce site web est un Portfolio de Steven LADOUR' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'fr' },
        { property: 'og:title', content: 'Portfolio - Steven Ladour' },
        { property: 'og:description', content: 'Découvrez mon portfolio' },
        { property: 'og:url', content: 'https://poyopote.github.io/Portfolio/' },
        { property: 'og:site_name', content: 'Portfolio - Steven Ladour' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: `${baseURL}favicon.ico` },
        { rel: 'apple-touch-icon', href: `${baseURL}logo192.png` },
        { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/devicon.min.css' }
      ]
    }
  },
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/css/_variables.scss" as *;'
        }
      }
    }
  }
})
