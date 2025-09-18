import { defineCollection, defineContentConfig } from '@nuxt/content'

import * as z from 'zod'

export default defineContentConfig({
  collections: {
    caseLaw: defineCollection({
      source: 'articles/*.md',
      type: 'page',
      schema: z.object({
        tags: z.array(z.string()).optional(),
        image: z.string().optional(),
        slug: z.string(),
        date: z.coerce.date()
      })
    })
  }
})
