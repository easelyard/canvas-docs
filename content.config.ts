import { defineContentConfig, defineCollection, z } from '@nuxt/content'

const docSchema = z.object({
  links: z.array(z.object({
    label: z.string(),
    icon: z.string(),
    to: z.string(),
    target: z.string().optional()
  })).optional()
})

export default defineContentConfig({
  collections: {
    landing_en: defineCollection({
      type: 'page',
      source: 'en/index.md'
    }),
    landing_zh: defineCollection({
      type: 'page',
      source: 'zh/index.md'
    }),
    landing_ja: defineCollection({
      type: 'page',
      source: 'ja/index.md'
    }),
    docs_en: defineCollection({
      type: 'page',
      source: {
        include: 'en/**',
        exclude: ['en/index.md']
      },
      schema: docSchema
    }),
    docs_zh: defineCollection({
      type: 'page',
      source: {
        include: 'zh/**',
        exclude: ['zh/index.md']
      },
      schema: docSchema
    }),
    docs_ja: defineCollection({
      type: 'page',
      source: {
        include: 'ja/**',
        exclude: ['ja/index.md']
      },
      schema: docSchema
    })
  }
})
