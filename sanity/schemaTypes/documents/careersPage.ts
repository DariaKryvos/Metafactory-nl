import { defineArrayMember, defineField, defineType } from 'sanity'
import { OlistIcon } from '@sanity/icons'

// Singleton for /werken-bij and the shared parts of every vacancy page
// (/werken-bij/[slug]): banner, "Open sollicitatie", the "Geen passende
// vacature" panel with its reasons, and the apply box. The vacancies
// themselves are separate "vacancy" documents.
// Fixed document id: "careersPage" (see sanity/structure.ts).
// Phone numbers in the texts (e.g. 06-53314001) become clickable on the site.

// Icon names the website knows (components/icons.tsx → iconByName)
const ICONS = [
  { title: 'People', value: 'people' },
  { title: 'Code </>', value: 'code' },
  { title: 'Sprout (growth)', value: 'sprout' },
  { title: 'Java (cup)', value: 'java' },
  { title: 'AI (chip)', value: 'chip' },
  { title: 'Layers', value: 'layers' },
  { title: 'Search', value: 'search' },
  { title: 'Rocket', value: 'rocket' },
]

export const careersPageType = defineType({
  name: 'careersPage',
  title: 'Werken bij page',
  type: 'document',
  icon: OlistIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'list', title: 'Vacancy list' },
    { name: 'open', title: 'Open application' },
    { name: 'vacancy', title: 'Vacancy pages' },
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
    defineField({
      name: 'heroImage',
      title: 'Hero — Photo',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })],
    }),
    defineField({
      name: 'vacanciesLabel',
      title: 'Hero — Vacancies link',
      description: 'Link to the list, shown with the number of open vacancies.',
      type: 'string',
      group: 'hero',
    }),

    // ── Vacancy list ──────────────────────────────────────────────────────
    defineField({
      name: 'applicationEmail',
      title: 'Application e-mail address',
      description: 'Used for "Open sollicitatie" and for vacancies without their own application link.',
      type: 'string',
      group: 'list',
    }),
    defineField({
      name: 'newLabel',
      title: 'Badge for new vacancies',
      description: 'Shown next to vacancies with "Is new" switched on, e.g. "Nieuw".',
      type: 'string',
      group: 'list',
    }),
    defineField({
      name: 'openRowTitle',
      title: 'Open application row — Title',
      description: 'Always the last row of the vacancy list.',
      type: 'string',
      group: 'list',
    }),
    defineField({
      name: 'openRowTags',
      title: 'Open application row — Tags',
      type: 'array',
      group: 'list',
      of: [defineArrayMember({ type: 'string' })],
      options: { layout: 'tags' },
    }),

    // ── Open application panel ────────────────────────────────────────────
    defineField({
      name: 'openHeading',
      title: 'Panel — Heading',
      description: 'A new line in the text is a line break on the site.',
      type: 'text',
      rows: 2,
      group: 'open',
    }),
    defineField({ name: 'openText', title: 'Panel — Text', type: 'text', rows: 3, group: 'open' }),
    defineField({ name: 'openButtonLabel', title: 'Panel — Button', description: 'Opens an e-mail to the application address.', type: 'string', group: 'open' }),
    defineField({
      name: 'reasons',
      title: 'Panel — Reasons',
      type: 'array',
      group: 'open',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'reason',
          fields: [
            defineField({ name: 'icon', title: 'Icon', type: 'string', options: { list: ICONS } }),
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
          ],
          preview: { select: { title: 'title', subtitle: 'text' } },
        }),
      ],
    }),

    // ── Vacancy pages (shared by every vacancy) ───────────────────────────
    defineField({ name: 'backLabel', title: 'Back link', type: 'string', group: 'vacancy' }),
    defineField({ name: 'vacancyEyebrow', title: 'Eyebrow', type: 'string', group: 'vacancy' }),
    defineField({ name: 'applyHeading', title: 'Apply box — Heading', type: 'string', group: 'vacancy' }),
    defineField({ name: 'applyText', title: 'Apply box — Text', type: 'text', rows: 3, group: 'vacancy' }),
    defineField({
      name: 'closingDateLabel',
      title: 'Apply box — Closing date text',
      description: 'Shown before the closing date of a vacancy, e.g. "Reageer vóór".',
      type: 'string',
      group: 'vacancy',
    }),
    defineField({ name: 'applyButtonLabel', title: 'Apply box — Button', type: 'string', group: 'vacancy' }),
    defineField({ name: 'summaryHeading', title: 'Apply box — Requirements heading', type: 'string', group: 'vacancy' }),

    // ── SEO ───────────────────────────────────────────────────────────────
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Werken bij page' }) },
})
