import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/scripts', '@nuxt/ui'],
  css: ['./app/assets/css/main.css'],
  vite: {
    plugins:
        [
            tailwindcss(),
        ],
  },

    nitro: {
        routeRules: {
            '/api/**': {
                cors: true
            }
        }
    }

})