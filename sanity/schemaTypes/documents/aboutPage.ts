import { defineArrayMember, defineField, defineType } from 'sanity'
import { UsersIcon } from '@sanity/icons'

// Singleton for /over-ons: banner, the three pillars, the team heading and
// the "Word jij onze nieuwe collega?" banner (also shown at the bottom of
// /cases). The team members themselves are separate "teamMember" documents.
// Fixed document id: "aboutPage" (see sanity/structure.ts).
// Empty images fall back to the photos that ship with the website.

// Icon names the website knows (components/icons.tsx → iconByName)
const ICONS = [
  { title: 'Code </>', value: 'code' },
  { title: 'Java (cup)', value: 'java' },
  { title: 'AI (chip)', value: 'chip' },
  { title: 'Layers', value: 'layers' },
  { title: 'People', value: 'people' },
  { title: 'Search', value: 'search' },
  { title: 'Rocket', value: 'rocket' },
]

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

export const aboutPageType = defineType({
  name: 'aboutPage',
  title: 'Over ons page',
  type: 'document',
  icon: UsersIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'pillars', title: 'Pillars' },
    { name: 'team', title: 'Team' },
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
      description: 'Shown in teal after the heading.',
      type: 'string',
      group: 'hero',
    }),
    defineField({ name: 'heroText', title: 'Hero — Text', type: 'text', rows: 3, group: 'hero' }),
    imageWithAlt('heroImage', 'Hero — Photo', 'hero', 'Empty = the standard team photo.'),

    // ── Pillars ───────────────────────────────────────────────────────────
    defineField({
      name: 'pillars',
      title: 'Pillars',
      description: 'The short points below the banner (3 fit best).',
      type: 'array',
      group: 'pillars',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'pillar',
          fields: [
            defineField({ name: 'icon', title: 'Icon', type: 'string', options: { list: ICONS } }),
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
          ],
          preview: { select: { title: 'title', subtitle: 'text' } },
        }),
      ],
    }),

    // ── Team ──────────────────────────────────────────────────────────────
    defineField({
      name: 'teamEyebrow',
      title: 'Team — Eyebrow',
      description: 'The people themselves are edited under "Team".',
      type: 'string',
      group: 'team',
    }),
    defineField({ name: 'teamHeading', title: 'Team — Heading', type: 'string', group: 'team' }),

    // ── Closing banner ────────────────────────────────────────────────────
    defineField({
      name: 'ctaEyebrow',
      title: 'Closing — Eyebrow',
      description: 'This banner is also shown at the bottom of the Cases page.',
      type: 'string',
      group: 'cta',
    }),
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
    imageWithAlt('ctaImage', 'Closing — Photo', 'cta', 'Empty = the standard team photo.'),

    // ── SEO ───────────────────────────────────────────────────────────────
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Over ons page' }) },
})
