import { defineField, defineType } from 'sanity'
import { DocumentIcon } from '@sanity/icons'

// Singleton for /cases and the shared parts of every case page
// (/cases/[slug]): the overview banner, the labels used on the case pages
// and cards, and the closing "Wat is jouw uitdaging?" banner of the case
// pages. The cases themselves are separate "caseStudy" documents; the
// closing banner of the overview comes from the "Over ons page".
// Fixed document id: "casesPage" (see sanity/structure.ts).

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

export const casesPageType = defineType({
  name: 'casesPage',
  title: 'Cases page',
  type: 'document',
  icon: DocumentIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'labels', title: 'Labels' },
    { name: 'cta', title: 'Case pages — Closing' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // ── Overview banner ───────────────────────────────────────────────────
    defineField({ name: 'heroEyebrow', title: 'Hero — Eyebrow', type: 'string', group: 'hero' }),
    defineField({ name: 'heroHeading', title: 'Hero — Heading', type: 'string', group: 'hero' }),
    defineField({
      name: 'heroHighlight',
      title: 'Hero — Highlighted part',
      description: 'Shown in teal after the heading.',
      type: 'string',
      group: 'hero',
    }),
    defineField({ name: 'heroText', title: 'Hero — Text', type: 'text', rows: 3, group: 'hero' }),
    imageWithAlt('heroImage', 'Hero — Photo', 'hero', 'The focus point (hotspot) decides which part stays visible.'),

    // ── Labels (case cards and case pages) ────────────────────────────────
    defineField({ name: 'cardLinkLabel', title: 'Case card — Link text', description: 'e.g. "Bekijk de case".', type: 'string', group: 'labels' }),
    defineField({
      name: 'caseEyebrow',
      title: 'Case page — Eyebrow',
      description: 'Shown before the client name in the banner, e.g. "Case" → "Case / Keysight".',
      type: 'string',
      group: 'labels',
    }),
    defineField({ name: 'backLabel', title: 'Case page — Back link', type: 'string', group: 'labels' }),
    defineField({ name: 'challengeLabel', title: 'Case page — Challenge eyebrow', type: 'string', group: 'labels' }),
    defineField({ name: 'resultLabel', title: 'Case page — Result eyebrow', type: 'string', group: 'labels' }),
    defineField({ name: 'moreHeading', title: 'Case page — Other cases heading', type: 'string', group: 'labels' }),

    // ── Closing banner of the case pages ──────────────────────────────────
    defineField({ name: 'ctaEyebrow', title: 'Closing — Eyebrow', type: 'string', group: 'cta' }),
    defineField({ name: 'ctaHeading', title: 'Closing — Heading', type: 'string', group: 'cta' }),
    defineField({ name: 'ctaText', title: 'Closing — Text', type: 'text', rows: 2, group: 'cta' }),
    defineField({
      name: 'ctaButton',
      title: 'Closing — Button',
      type: 'object',
      group: 'cta',
      fields: [
        defineField({ name: 'label', title: 'Label', type: 'string' }),
        defineField({ name: 'url', title: 'Link', type: 'string' }),
      ],
    }),
    imageWithAlt('ctaImage', 'Closing — Photo', 'cta'),

    // ── SEO (overview page) ───────────────────────────────────────────────
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Cases page' }) },
})
