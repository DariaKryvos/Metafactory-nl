import { defineField, defineType } from 'sanity'
import { EditIcon } from '@sanity/icons'

// Singleton for /blogs: the banner, the "per thema" heading and the closing
// banner with two panels. The posts themselves are separate "post"
// documents. Fixed document id: "blogPage" (see sanity/structure.ts).
// Empty images fall back to the photos that ship with the website.

const imageWithAlt = (name: string, title: string, group: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: 'image',
    group,
    options: { hotspot: true },
    fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })],
  })

// One panel of the closing banner (label with icon, heading, text, button)
const panel = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    group: 'cta',
    fields: [
      defineField({ name: 'label', title: 'Label', description: 'Small label next to the icon.', type: 'string' }),
      defineField({ name: 'heading', title: 'Heading', description: 'A new line in the text is a line break on the site.', type: 'text', rows: 2 }),
      defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
      defineField({
        name: 'button',
        title: 'Button',
        type: 'object',
        fields: [
          defineField({ name: 'label', title: 'Label', type: 'string' }),
          defineField({ name: 'url', title: 'Link', type: 'string' }),
        ],
      }),
    ],
  })

export const blogPageType = defineType({
  name: 'blogPage',
  title: 'Blogs page',
  type: 'document',
  icon: EditIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'overview', title: 'Overview' },
    { name: 'cta', title: 'Closing' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // ── Hero ──────────────────────────────────────────────────────────────
    defineField({ name: 'heroEyebrow', title: 'Hero — Eyebrow', type: 'string', group: 'hero' }),
    defineField({ name: 'heroHeading', title: 'Hero — Heading', type: 'string', group: 'hero' }),
    defineField({
      name: 'heroHighlight',
      title: 'Hero — Highlighted part',
      description: 'Shown in teal on its own line after the heading.',
      type: 'string',
      group: 'hero',
    }),
    defineField({ name: 'heroText', title: 'Hero — Text', type: 'text', rows: 3, group: 'hero' }),
    imageWithAlt('heroImage', 'Hero — Photo', 'hero', 'Empty = the standard blog photo.'),

    // ── Overview ──────────────────────────────────────────────────────────
    defineField({
      name: 'topicsHeading',
      title: 'Categories — Heading',
      description: 'Heading above the category tabs, e.g. "Ontdek artikelen per thema".',
      type: 'string',
      group: 'overview',
    }),

    // ── Closing banner ────────────────────────────────────────────────────
    panel('ctaLeft', 'Closing — Left panel (light)'),
    panel('ctaRight', 'Closing — Right panel (dark)'),
    imageWithAlt('ctaImage', 'Closing — Background photo (right)', 'cta', 'Empty = the standard team photo.'),

    // ── SEO ───────────────────────────────────────────────────────────────
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Blogs page' }) },
})
