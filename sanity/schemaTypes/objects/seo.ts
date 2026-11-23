import { defineField, defineType } from 'sanity'

export const seoType = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'SEO Title',
      type: 'string',
      description: 'Shown in browser tabs and search results. Aim for 50–60 characters.',
      validation: (Rule) => Rule.max(60).warning('SEO titles over 60 characters may be truncated in search results.'),
    }),
    defineField({
      name: 'description',
      title: 'SEO Description',
      type: 'text',
      rows: 3,
      description: 'Shown in search results beneath the title. Aim for 150–160 characters.',
      validation: (Rule) => Rule.max(160).warning('Descriptions over 160 characters may be truncated in search results.'),
    }),
    defineField({
      name: 'ogImage',
      title: 'Social Share Image',
      type: 'image',
      description: 'Image shown when this page is shared on social media. Recommended size: 1200×630px.',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description: 'Describe the image for screen readers and search engines.',
          validation: (Rule) => Rule.required().error('Alt text is required for accessibility.'),
        }),
      ],
    }),
  ],
})
