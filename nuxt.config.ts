// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  content: {
    watch: {
      enabled: true
    },
    experimental: {
      // @ts-ignore
      sqliteConnector: 'bunsqlite'
    }
  },
})
