import { defineField, defineType } from 'sanity'
import { HomeIcon } from '@sanity/icons'

export const homepageType = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  icon: HomeIcon,
  fields: [
    // ── Hero ──────────────────────────────────────────────────────────────
    defineField({
      name: 'heroHeading',
      title: 'Hero — Heading',
      type: 'string',
      group: 'hero',
      validation: (Rule) => Rule.required().error('A hero heading is required.'),
    }),
    defineField({
      name: 'heroSubheading',
      title: 'Hero — Subheading',
      type: 'text',
      rows: 3,
      group: 'hero',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero — Background Image',
      type: 'image',
      group: 'hero',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          validation: (Rule) => Rule.required().error('Alt text is required for accessibility.'),
        }),
      ],
    }),
    defineField({
      name: 'heroButtons',
      title: 'Hero — CTA Buttons',
      type: 'array',
      group: 'hero',
      of: [
        {
          type: 'object',
          name: 'button',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (Rule) => Rule.required().uri({ allowRelative: true, scheme: ['http', 'https', 'mailto'] }),
            }),
            defineField({
              name: 'style',
              title: 'Style',
              type: 'string',
              options: { list: ['Primary', 'Secondary', 'Ghost'], layout: 'radio' },
              initialValue: 'Primary',
            }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        },
      ],
    }),

    // ── Cards (below the hero) ────────────────────────────────────────────
    defineField({
      name: 'cards',
      title: 'Cards',
      description: 'Image cards shown right below the hero, e.g. Consultancy, Werken bij, OpenJCockpit.',
      type: 'array',
      group: 'cards',
      validation: (Rule) => Rule.max(3).warning('The design is made for 3 cards.'),
      of: [
        {
          type: 'object',
          name: 'card',
          title: 'Card',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'Link',
              type: 'string',
              description: 'Where the card goes when clicked. Use relative paths for internal pages (e.g. /consultancy).',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'image',
              title: 'Background Image',
              type: 'image',
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt Text',
                  type: 'string',
                  validation: (Rule) => Rule.required().error('Alt text is required for accessibility.'),
                }),
              ],
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'url', media: 'image' } },
        },
      ],
    }),

    // ── Intro ─────────────────────────────────────────────────────────────
    defineField({
      name: 'introHeading',
      title: 'Intro — Heading',
      type: 'string',
      group: 'intro',
    }),
    defineField({
      name: 'introText',
      title: 'Intro — Description',
      type: 'text',
      rows: 5,
      group: 'intro',
    }),

    // ── Sections ──────────────────────────────────────────────────────────
    defineField({
      name: 'sections',
      title: 'Content Sections',
      type: 'array',
      group: 'sections',
      of: [
        {
          type: 'object',
          name: 'contentSection',
          title: 'Content Section',
          fields: [
            defineField({ name: 'heading', title: 'Heading', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'body', title: 'Body', type: 'text', rows: 4 }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt Text',
                  type: 'string',
                  validation: (Rule) => Rule.required().error('Alt text is required.'),
                }),
              ],
            }),
            defineField({
              name: 'imagePosition',
              title: 'Image Position',
              type: 'string',
              options: { list: ['Left', 'Right'], layout: 'radio' },
              initialValue: 'Right',
            }),
          ],
          preview: { select: { title: 'heading' } },
        },
      ],
    }),

    // ── SEO ───────────────────────────────────────────────────────────────
    defineField({
      name: 'seo',
      title: 'SEO & Social',
      type: 'seo',
      group: 'seo',
    }),
  ],

  groups: [
    { name: 'hero', title: 'Hero' },
    { name: 'cards', title: 'Cards' },
    { name: 'intro', title: 'Intro' },
    { name: 'sections', title: 'Sections' },
    { name: 'seo', title: 'SEO' },
  ],

  preview: {
    select: { title: 'heroHeading' },
    prepare({ title }) {
      return { title: 'Homepage', subtitle: title }
    },
  },
})
