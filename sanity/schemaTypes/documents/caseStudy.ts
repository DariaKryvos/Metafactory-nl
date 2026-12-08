import { defineField, defineType } from 'sanity'
import { DocumentIcon } from '@sanity/icons'

export const caseStudyType = defineType({
  name: 'caseStudy',
  title: 'Case Study',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
      validation: (Rule) => Rule.required().error('A project title is required.'),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required().error('A URL slug is required.'),
    }),
    defineField({
      name: 'client',
      title: 'Client Name',
      type: 'string',
      validation: (Rule) => Rule.required().error('Client name is required.'),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 2,
      description: 'Brief summary shown in listings and cards.',
      validation: (Rule) => Rule.required().max(200).error('Short description is required (max 200 characters).'),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required().error('A cover image is required.'),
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
      name: 'images',
      title: 'Project Images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              validation: (Rule) => Rule.required().error('Alt text is required for accessibility.'),
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'tags',
      title: 'Services / Tags',
      description: 'What MetaFactory did, e.g. "Procesoptimalisatie", "Design", "Development".',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
    }),
    defineField({
      name: 'challengeTitle',
      title: 'Challenge — Heading',
      description: 'The "Vraagstuk" heading on the case page.',
      type: 'string',
    }),
    defineField({
      name: 'challengeText',
      title: 'Challenge — Text',
      description: 'Separate paragraphs with an empty line.',
      type: 'text',
      rows: 6,
    }),
    defineField({
      name: 'quote',
      title: 'Client Quote',
      type: 'object',
      fields: [
        defineField({ name: 'text', title: 'Quote', type: 'text', rows: 3 }),
        defineField({ name: 'name', title: 'Name', type: 'string' }),
        defineField({ name: 'role', title: 'Role', type: 'string' }),
        defineField({
          name: 'photo',
          title: 'Photo',
          type: 'image',
          options: { hotspot: true },
          fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })],
        }),
      ],
    }),
    defineField({
      name: 'resultTitle',
      title: 'Result — Heading',
      description: 'The "Resultaat" heading on the case page.',
      type: 'string',
    }),
    defineField({
      name: 'resultText',
      title: 'Result — Text',
      type: 'text',
      rows: 6,
    }),
    defineField({
      name: 'highlights',
      title: 'Result Highlights',
      description: 'Short result blocks, e.g. "100% stabiel" with one sentence of explanation.',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'highlight',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'text', title: 'Text', type: 'text', rows: 2 }),
          ],
          preview: { select: { title: 'title', subtitle: 'text' } },
        },
      ],
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      description: 'Lower numbers appear first on the cases page.',
      type: 'number',
      initialValue: 99,
    }),
    defineField({
      name: 'body',
      title: 'Project Description',
      type: 'blockContent',
    }),
    defineField({
      name: 'results',
      title: 'Key Results',
      description: 'Highlight measurable outcomes (e.g. "40% increase in conversions").',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'result',
          fields: [
            defineField({ name: 'metric', title: 'Metric', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'value', title: 'Value', type: 'string', validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: 'value', subtitle: 'metric' } },
        },
      ],
    }),
    defineField({
      name: 'services',
      title: 'Related Services',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'service' }] }],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'date',
      options: { dateFormat: 'YYYY-MM-DD' },
    }),
    defineField({
      name: 'seo',
      title: 'SEO & Social',
      type: 'seo',
    }),
  ],

  orderings: [
    { title: 'Newest First', name: 'publishedAtDesc', by: [{ field: 'publishedAt', direction: 'desc' }] },
    { title: 'Client A–Z', name: 'clientAsc', by: [{ field: 'client', direction: 'asc' }] },
  ],

  preview: {
    select: { title: 'title', subtitle: 'client', media: 'coverImage' },
  },
})
