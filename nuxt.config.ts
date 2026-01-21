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
      server:{
          cors: true,
      }
  },

    routeRules: {
        '/api/**': { cors: true },
        '/answerline-widget.umd.js': {
            cors: true,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET',
                'Access-Control-Allow-Headers': '*',
            },
        },
    },

    nitro:{
        preset: 'firebase',
        firebase: {
            gen: 2,
            nodeVersion: '22',
            httpsOptions: {
                region: 'asia-south1',
                memory: '512MiB',
                maxInstances: 5,
            }
        }
    }

})