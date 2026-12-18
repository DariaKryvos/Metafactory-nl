import { defineField, defineType } from 'sanity'
import { StarIcon } from '@sanity/icons'

// Singleton for /consultancy. Fixed document id: "consultancyPage"
// (see sanity/structure.ts).

// Icon names the website knows (components/icons.tsx → iconByName).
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

const link = (name: string, title: string, group: string) =>
  defineField({
    name,
    title,
    type: 'object',
    group,
    fields: [
      defineField({ name: 'label', title: 'Label', type: 'string' }),
      defineField({ name: 'url', title: 'Link', type: 'string' }),
    ],
  })

export const consultancyPageType = defineType({
  name: 'consultancyPage',
  title: 'Consultancy page',
  type: 'document',
  icon: StarIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'expertise', title: 'Expertise' },
    { name: 'approach', title: 'Approach' },
    { name: 'cases', title: 'Cases' },
    { name: 'cta', title: 'Closing' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // ── Hero (same fields and look as the homepage hero) ──────────────────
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
    defineField({ name: 'heroEyebrow', title: 'Hero — Eyebrow', type: 'string', group: 'hero' }),
    defineField({
      name: 'heroHeading',
      title: 'Hero — Heading',
      description: 'Put *asterisks* around the words that should be teal, e.g. "Software-expertise voor *complexe uitdagingen.*"',
      type: 'string',
      group: 'hero',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'heroSubheading', title: 'Hero — Subheading', type: 'text', rows: 3, group: 'hero' }),
    imageWithAlt('heroImage', 'Hero — Image', 'hero', 'With a video: the still shown while the video loads (and for visitors who prefer less motion).'),
    defineField({
      name: 'heroVideo',
      title: 'Hero — Background video',
      description: 'Optional MP4 (no sound, a few MB). Plays slowed down instead of the photo.',
      type: 'file',
      group: 'hero',
      options: { accept: 'video/mp4' },
    }),
    defineField({
      name: 'heroButtons',
      title: 'Hero — Buttons',
      type: 'array',
      group: 'hero',
      of: [
        {
          type: 'object',
          name: 'button',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'url', title: 'Link', type: 'string', validation: (Rule) => Rule.required() }),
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

    // ── Expertise cards ───────────────────────────────────────────────────
    defineField({ name: 'expertiseEyebrow', title: 'Expertise — Eyebrow', type: 'string', group: 'expertise' }),
    defineField({ name: 'expertiseHeading', title: 'Expertise — Heading', type: 'string', group: 'expertise' }),
    defineField({
      name: 'expertiseCards',
      title: 'Expertise — Cards',
      type: 'array',
      group: 'expertise',
      of: [
        {
          type: 'object',
          name: 'expertiseCard',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 2 }),
            defineField({ name: 'linkLabel', title: 'Link text', type: 'string' }),
            defineField({ name: 'url', title: 'Link', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'icon', title: 'Icon', type: 'string', options: { list: ICONS } }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
              fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })],
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'url', media: 'image' } },
        },
      ],
    }),

    // ── Approach (steps) ──────────────────────────────────────────────────
    defineField({ name: 'approachEyebrow', title: 'Approach — Eyebrow', type: 'string', group: 'approach' }),
    defineField({ name: 'approachHeading', title: 'Approach — Heading', type: 'string', group: 'approach' }),
    defineField({ name: 'approachText', title: 'Approach — Text', type: 'text', rows: 2, group: 'approach' }),
    defineField({
      name: 'approachSteps',
      title: 'Approach — Steps',
      type: 'array',
      group: 'approach',
      of: [
        {
          type: 'object',
          name: 'approachStep',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'text', title: 'Text', type: 'string' }),
            defineField({ name: 'icon', title: 'Icon', type: 'string', options: { list: ICONS } }),
          ],
          preview: { select: { title: 'title', subtitle: 'text' } },
        },
      ],
    }),

    // ── Cases ─────────────────────────────────────────────────────────────
    defineField({ name: 'casesEyebrow', title: 'Cases — Eyebrow', type: 'string', group: 'cases' }),
    defineField({ name: 'casesHeading', title: 'Cases — Heading', type: 'string', group: 'cases' }),
    link('casesLink', 'Cases — "See all" link', 'cases'),
    defineField({
      name: 'cases',
      title: 'Cases — Items',
      type: 'array',
      group: 'cases',
      of: [
        {
          type: 'object',
          name: 'caseItem',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', description: 'E.g. "Case / Defensie"' }),
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'url', title: 'Link', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
              fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })],
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'label', media: 'image' } },
        },
      ],
    }),

    // ── Closing banner ────────────────────────────────────────────────────
    defineField({ name: 'ctaHeading', title: 'Closing — Heading', type: 'string', group: 'cta' }),
    defineField({ name: 'ctaText', title: 'Closing — Text', type: 'text', rows: 3, group: 'cta' }),
    link('ctaButton', 'Closing — Button', 'cta'),
    imageWithAlt('ctaImage', 'Closing — Background image', 'cta', 'Shown on the right, fading into the dark background.'),

    // ── SEO ───────────────────────────────────────────────────────────────
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Consultancy page' }) },
})
