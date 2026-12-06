import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string().min(1),
    url: z.string().url(),
    description: z.string().min(1),
    logo: z.string().startsWith('/'),
    order: z.number().int().positive(),
    links: z
      .array(
        z.object({
          label: z.string().min(1),
          url: z.string().url(),
        }),
      )
      .default([]),
  }),
});

export const collections = { projects };
