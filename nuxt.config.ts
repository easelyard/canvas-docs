// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    'nuxt-llms',
    '@nuxt/content'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  colorMode: {
    preference: 'system',
    fallback: 'dark'
  },

  content: {
    build: {
      markdown: {
        highlight: {
          langs: [
            'js',
            'jsx',
            'json',
            'ts',
            'tsx',
            'vue',
            'css',
            'html',
            'md',
            'mdc',
            'yaml',
            'yml',
            'bash',
            'sh',
            'shell'
          ]
        },
        toc: {
          searchDepth: 2
        }
      }
    },
    experimental: {
      sqliteConnector: 'native'
    }
  },

  ui: {
    eslint: {
      rules: {
        'no-unknown-classes': 'error',
        'no-conflicting-classes': 'error',
        'no-palette-colors': 'off'
      }
    }
  },

  experimental: {
    asyncContext: true
  },

  compatibilityDate: '2026-06-30',

  nitro: {
    preset: 'static',
    prerender: {
      // Keep llms routes before '/' so @nuxt/content populates x-nitro-prerender for /raw/*.md.
      routes: [
        '/llms.txt',
        '/llms-full.txt',
        '/',
        '/en',
        '/zh',
        '/ja'
      ],
      crawlLinks: true
    }
  },

  telemetry: false,

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  llms: {
    domain: 'https://canvas.easelyard.com',
    title: 'Canvas Documentation',
    description: 'Easelyard Canvas — A zoomable browser workspace for herdr and herdr-core terminals across machines.',
    full: {
      title: 'Canvas - Full Documentation',
      description: 'Complete documentation for Easelyard Canvas (Chinese primary, English, and Japanese).'
    },
    sections: [
      {
        title: '中文文档',
        description: 'Canvas 完整中文文档。',
        contentCollection: 'docs_zh',
        contentFilters: [
          { field: 'extension', operator: '=', value: 'md' }
        ]
      },
      {
        title: 'English Documentation',
        contentCollection: 'docs_en',
        contentFilters: [
          { field: 'extension', operator: '=', value: 'md' }
        ]
      },
      {
        title: '日本語ドキュメント',
        contentCollection: 'docs_ja',
        contentFilters: [
          { field: 'extension', operator: '=', value: 'md' }
        ]
      }
    ]
  }
})
