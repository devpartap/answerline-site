// nuxt.config.ts
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: { enabled: true },
    modules: ['@nuxt/eslint', '@nuxt/scripts', '@nuxt/ui'],
    css: ['./app/assets/css/main.css'],

    // This handles CORS for local development only
    vite: {
        plugins: [tailwindcss()],
        server: { cors: true }
    },

    // This handles CORS for the Production Server (API)
    routeRules: {
        '/api/**': { cors: true },
    },

    nitro: {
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