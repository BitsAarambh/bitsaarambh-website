import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      heroImage: image().optional(),
      canonicalUrl: z.string().url().optional(),
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string().optional(),
      summary: z.string(),
      problem: z.string(),
      approach: z.string(),
      stack: z.array(z.string()).default([]),
      outcome: z.string(),
      featured: z.boolean().default(false),
      order: z.number().default(0),
      heroImage: image().optional(),
    }),
});

const certifications = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/certifications',
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      issuer: z.string(),
      issueDate: z.coerce.date(),
      expiryDate: z.coerce.date().optional(),
      credentialId: z.string().optional(),
      credentialUrl: z.string().url().optional(),
      logo: image().optional(),
    }),
});

export const collections = { blog, projects, certifications };
