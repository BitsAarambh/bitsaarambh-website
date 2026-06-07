import { config, fields, collection } from '@keystatic/core';

/**
 * Keystatic local-editing config.
 * Runs only in `npm run dev` (see astro.config.mjs) and edits the same
 * Markdown/MDX files under src/content/. After editing, commit & push —
 * Cloudflare Pages rebuilds and deploys the static site.
 *
 * Open the editor at: http://localhost:4321/keystatic
 */
export default config({
  storage: { kind: 'local' },
  ui: {
    brand: { name: 'BitsAarambh' },
  },
  collections: {
    blog: collection({
      label: 'Blog',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'pubDate'],
      schema: {
        title: fields.slug({
          name: { label: 'Title' },
          slug: {
            label: 'URL slug',
            description: 'The /blog/<slug>/ part of the URL.',
          },
        }),
        description: fields.text({
          label: 'Description',
          description: 'One-sentence summary used for SEO and cards.',
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        pubDate: fields.date({
          label: 'Publish date',
          validation: { isRequired: true },
        }),
        updatedDate: fields.date({ label: 'Updated date' }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tags',
          itemLabel: (p) => p.value,
        }),
        heroImage: fields.image({
          label: 'Hero image',
          directory: 'src/assets/images',
          publicPath: '../../assets/images/',
        }),
        canonicalUrl: fields.url({
          label: 'Canonical URL',
          description: 'Set only if this post is cross-posted elsewhere.',
        }),
        draft: fields.checkbox({
          label: 'Draft',
          description: 'Hidden from the live site, RSS, and search engines.',
          defaultValue: false,
        }),
        content: fields.mdx({ label: 'Body' }),
      },
    }),

    projects: collection({
      label: 'Case studies',
      slugField: 'title',
      path: 'src/content/projects/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'order'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        client: fields.text({ label: 'Client' }),
        summary: fields.text({
          label: 'Summary',
          multiline: true,
          validation: { length: { min: 1 } },
        }),
        problem: fields.text({ label: 'Problem', multiline: true }),
        approach: fields.text({ label: 'Approach', multiline: true }),
        outcome: fields.text({ label: 'Outcome', multiline: true }),
        stack: fields.array(fields.text({ label: 'Technology' }), {
          label: 'Stack',
          itemLabel: (p) => p.value,
        }),
        featured: fields.checkbox({
          label: 'Featured on home page',
          defaultValue: false,
        }),
        order: fields.integer({ label: 'Sort order', defaultValue: 0 }),
        heroImage: fields.image({
          label: 'Hero image',
          directory: 'src/assets/images',
          publicPath: '../../assets/images/',
        }),
        content: fields.mdx({ label: 'Body' }),
      },
    }),

    certifications: collection({
      label: 'Certifications',
      slugField: 'name',
      path: 'src/content/certifications/*',
      format: { contentField: 'content' },
      columns: ['name', 'issuer'],
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        issuer: fields.text({
          label: 'Issuer',
          validation: { length: { min: 1 } },
        }),
        issueDate: fields.date({
          label: 'Issue date',
          validation: { isRequired: true },
        }),
        expiryDate: fields.date({ label: 'Expiry date' }),
        credentialId: fields.text({ label: 'Credential ID' }),
        credentialUrl: fields.url({ label: 'Verification URL' }),
        logo: fields.image({
          label: 'Issuer logo',
          directory: 'src/assets/images',
          publicPath: '../../assets/images/',
        }),
        content: fields.mdx({ label: 'Notes' }),
      },
    }),
  },
});
