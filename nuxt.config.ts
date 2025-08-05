import pkg from './package.json';

export default defineNuxtConfig({
    ssr: false,
    app: {
        head: {
            title: "Test application",
            htmlAttrs: {
                lang: 'fr',
            },
            meta: [
                {
                    charset: "utf-8",
                },
                {
                    name: "viewport",
                    content: "width=device-width, initial-scale=1",
                },
                {
                    name: "description",
                    content: "Test application",
                },
            ],
            link: [
                {
                    rel: "icon",
                    type: "image/x-icon",
                    href: "/logo.jpg"
                },
            ],
        },
    },

    modules: [
        '@nuxt/ui',
    ],

    devServer: {
        port: 3003
    },

    router: {
        options: {
            scrollBehaviorType: 'smooth'
        }
    },

    css: [
        '/assets/css/index.css',
    ],

    runtimeConfig: {
        apiSecret: '123',
        public: {
            APP_VERSION: pkg.version,
            APP_NAME: pkg.name,
            apiURL: 'http://localhost:8000/api/v1',
            baseURL: 'http://localhost:8000',
        }
    },

    future: {
        compatibilityVersion: 4
    },

    compatibilityDate: '2024-10-06',

    devtools: {
        enabled: true,

        timeline: {
            enabled: true
        }
    },

    imports: {
        dirs: ['stores', 'utils/**'],
    },

    tailwindcss: {
        cssPath: '~/assets/css/tailwind.css',
        configPath: 'tailwind.config',
        exposeConfig: true,
        quiet: true,
        viewer: true,
    },

    colorMode: {
        preference: 'light',
        fallback: 'light',
        hid: 'nuxt-color-mode-script',
        globalName: '__NUXT_COLOR_MODE__',
        componentName: 'ColorScheme',
        classPrefix: '',
        storageKey: 'theme-color'
    },
})