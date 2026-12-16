// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      apiBase: 'https://kitsu.io/api/edge'
    }
  },
  app: {
    head: {
      title: 'MangaVault',
      meta: [
        { name: 'description', content: 'Colecciona tus mangas shonen favoritos' }
      ]
    }
  }
})
