import { defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons'

export const globalSettingsType = defineType({
  name: 'globalSettings',
  title: 'Global Settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    // ── Site ─────────────────────────────────────────────────────────────
    defineField({
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
      group: 'site',
      validation: (Rule) => Rule.required().error('Site name is required.'),
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      group: 'site',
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

    // ── Navigation ───────────────────────────────────────────────────────
    defineField({
      name: 'navigation',
      title: 'Navigation Items',
      type: 'array',
      group: 'navigation',
      of: [
        {
          type: 'object',
          name: 'navItem',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'string',
              description: 'Use relative paths for internal links (e.g. /services).',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'children',
              title: 'Dropdown Items',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'subNavItem',
                  fields: [
                    defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
                    defineField({ name: 'url', title: 'URL', type: 'string', validation: (Rule) => Rule.required() }),
                  ],
                  preview: { select: { title: 'label', subtitle: 'url' } },
                },
              ],
            }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        },
      ],
    }),

    // ── Footer ───────────────────────────────────────────────────────────
    defineField({
      name: 'footerTagline',
      title: 'Footer — Tagline',
      type: 'string',
      group: 'footer',
    }),
    defineField({
      name: 'footerColumns',
      title: 'Footer — Link Columns',
      type: 'array',
      group: 'footer',
      of: [
        {
          type: 'object',
          name: 'footerColumn',
          fields: [
            defineField({ name: 'heading', title: 'Column Heading', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({
              name: 'links',
              title: 'Links',
              type: 'array',
              of: [
                {
                  type: 'object',
                  name: 'footerLink',
                  fields: [
                    defineField({ name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() }),
                    defineField({ name: 'url', title: 'URL', type: 'string', validation: (Rule) => Rule.required() }),
                  ],
                  preview: { select: { title: 'label', subtitle: 'url' } },
                },
              ],
            }),
          ],
          preview: { select: { title: 'heading' } },
        },
      ],
    }),
    defineField({
      name: 'footerCopyright',
      title: 'Footer — Copyright Text',
      type: 'string',
      group: 'footer',
      description: 'e.g. "© 2024 MetaFactory. All rights reserved."',
    }),

    // ── Contact ──────────────────────────────────────────────────────────
    defineField({
      name: 'contactEmail',
      title: 'Contact — Email',
      type: 'email',
      group: 'contact',
    }),
    defineField({
      name: 'contactPhone',
      title: 'Contact — Phone',
      type: 'string',
      group: 'contact',
    }),
    defineField({
      name: 'contactAddress',
      title: 'Contact — Address',
      type: 'text',
      rows: 3,
      group: 'contact',
    }),

    // ── Social ───────────────────────────────────────────────────────────
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      group: 'social',
      of: [
        {
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: ['LinkedIn', 'Instagram', 'Facebook', 'X (Twitter)', 'YouTube', 'GitHub'],
                layout: 'dropdown',
              },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (Rule) => Rule.required().uri({ scheme: ['http', 'https'] }),
            }),
          ],
          preview: { select: { title: 'platform', subtitle: 'url' } },
        },
      ],
    }),

    // ── SEO ──────────────────────────────────────────────────────────────
    defineField({
      name: 'seo',
      title: 'Default SEO & Social',
      type: 'seo',
      group: 'seo',
      description: 'Fallback SEO values used when a page has no specific SEO settings.',
    }),
  ],

  groups: [
    { name: 'site', title: 'Site' },
    { name: 'navigation', title: 'Navigation' },
    { name: 'footer', title: 'Footer' },
    { name: 'contact', title: 'Contact' },
    { name: 'social', title: 'Social Media' },
    { name: 'seo', title: 'SEO' },
  ],

  preview: {
    prepare() {
      return { title: 'Global Settings' }
    },
  },
})
