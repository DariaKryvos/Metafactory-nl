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
      name: 'heroLayout',
      title: 'Hero — Layout',
      type: 'string',
      group: 'hero',
      options: {
        list: [
          { title: 'Photo with slanted edge (right half)', value: 'slanted' },
          { title: 'Illustration as full background', value: 'background' },
        ],
        layout: 'radio',
      },
      initialValue: 'slanted',
    }),
    defineField({
      name: 'heroEyebrow',
      title: 'Hero — Eyebrow',
      description: 'Small line above the heading, e.g. "OpenJCockpit / Delivery pipeline / AI".',
      type: 'string',
      group: 'hero',
    }),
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
              options: { list: ['Primary', 'Secondary', 'Ghost', 'Dark', 'Play'], layout: 'radio' },
              description: 'Primary = orange · Secondary = text link · Ghost = underlined · Dark = navy · Play = round play icon',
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
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
              description: 'One short sentence under the title.',
            }),
            defineField({
              name: 'linkLabel',
              title: 'Link text',
              type: 'string',
              description: 'E.g. "Meer over consultancy". Shown with an arrow at the bottom of the card.',
            }),
            defineField({
              name: 'image',
              title: 'Image',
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

    // ── Technology (dark OpenJCockpit band) ───────────────────────────────
    defineField({ name: 'techEyebrow', title: 'Technology — Eyebrow', type: 'string', group: 'technology' }),
    defineField({ name: 'techHeading', title: 'Technology — Heading', type: 'string', group: 'technology' }),
    defineField({ name: 'techText', title: 'Technology — Text', type: 'text', rows: 2, group: 'technology' }),
    defineField({
      name: 'techPoints',
      title: 'Technology — Check list',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'technology',
    }),
    defineField({
      name: 'techButton',
      title: 'Technology — Button',
      type: 'object',
      group: 'technology',
      fields: [
        defineField({ name: 'label', title: 'Label', type: 'string' }),
        defineField({ name: 'url', title: 'Link', type: 'string' }),
      ],
    }),
    defineField({
      name: 'techImage',
      title: 'Technology — Image',
      description: 'Shown on the right; its left edge fades into the dark background.',
      type: 'image',
      options: { hotspot: true },
      group: 'technology',
      fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })],
    }),

    // ── Call to action (closing section) ──────────────────────────────────
    defineField({ name: 'ctaHeading', title: 'Closing — Heading', type: 'string', group: 'cta' }),
    defineField({
      name: 'ctaColumns',
      title: 'Closing — Columns',
      type: 'array',
      group: 'cta',
      validation: (Rule) => Rule.max(2).warning('The design is made for 2 columns.'),
      of: [
        {
          type: 'object',
          name: 'ctaColumn',
          title: 'Column',
          fields: [
            defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
            defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
            defineField({ name: 'buttonLabel', title: 'Button label', type: 'string' }),
            defineField({ name: 'buttonUrl', title: 'Button link', type: 'string' }),
            defineField({
              name: 'buttonStyle',
              title: 'Button style',
              type: 'string',
              options: { list: ['Primary', 'Secondary'], layout: 'radio' },
              initialValue: 'Primary',
            }),
          ],
          preview: { select: { title: 'eyebrow', subtitle: 'buttonLabel' } },
        },
      ],
    }),

    // ── Expertise (photo section with the card links as buttons) ──────────
    defineField({
      name: 'expertiseHeading',
      title: 'Expertise — Heading',
      type: 'string',
      group: 'expertise',
    }),
    defineField({
      name: 'expertiseText',
      title: 'Expertise — Text',
      type: 'text',
      rows: 3,
      group: 'expertise',
    }),
    defineField({
      name: 'expertiseImage',
      title: 'Expertise — Background image',
      description: 'Shown darkened and tinted blue behind the text. The buttons come from the Cards list.',
      type: 'image',
      options: { hotspot: true },
      group: 'expertise',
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
    { name: 'technology', title: 'Technology' },
    { name: 'cta', title: 'Closing' },
    { name: 'expertise', title: 'Expertise' },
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
