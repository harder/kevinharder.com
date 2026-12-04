import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      summary: z.string().min(1),
      order: z.int().nonnegative(),
      featured: z.boolean().default(false),
      cover: z.object({ image: image(), alt: z.string() }).optional(),
      links: z
        .array(
          z.object({
            label: z.string().min(1),
            href: z.url({ protocol: /^https?$/ })
          })
        )
        .min(1)
    })
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      summary: z.string().min(1),
      published: z.iso.date(),
      draft: z.boolean().default(false),
      cover: z.object({ image: image(), alt: z.string() }).optional()
    })
});

export const collections = { projects, blog };
