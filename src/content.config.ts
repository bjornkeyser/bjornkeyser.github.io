import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One folder per project: src/content/projects/<slug>/index.md
 * Images live next to the Markdown file and are referenced relatively (./cover.png).
 * Videos and GIFs live in public/media/ and are referenced by URL (/media/x.mp4).
 */
const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.enum(['research', 'creative']),
      /** Used for sorting. */
      date: z.coerce.date(),
      /** Shown instead of the year when a project spans several, e.g. "2023–2026". */
      period: z.string().optional(),
      /** One or two sentences; shown on cards and as the lede on the project page. */
      summary: z.string(),
      cover: image(),
      /** Show on the home page. */
      featured: z.boolean().default(false),
      with: z.array(z.string()).default([]),
      tech: z.array(z.string()).default([]),
      /** Used to find related projects. */
      tags: z.array(z.string()).default([]),
      shownAt: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      /** Self-hosted video in public/media/. The cover is used as poster. */
      video: z.string().optional(),
      /** YouTube / Vimeo embed URLs. */
      embeds: z.array(z.object({ title: z.string(), url: z.string() })).default([]),
      /** Extra images, shown full width below the text. */
      images: z.array(image()).default([]),
      /** Animated GIFs in public/media/ (not optimised). */
      gifs: z.array(z.string()).default([]),
      /** Pages of a book or booklet, shown as a horizontal strip. */
      book: z.array(image()).default([]),
    }),
});

export const collections = { projects };
