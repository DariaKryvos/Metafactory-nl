import { defineField, defineType } from 'sanity'
import { OlistIcon } from '@sanity/icons'

export const vacancyType = defineType({
  name: 'vacancy',
  title: 'Vacancy',
  type: 'document',
  icon: OlistIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Job Title',
      type: 'string',
      validation: (Rule) => Rule.required().error('Job title is required.'),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required().error('A URL slug is required.'),
    }),
    defineField({
      name: 'department',
      title: 'Department',
      type: 'string',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'e.g. Amsterdam, Remote, Hybrid',
    }),
    defineField({
      name: 'employmentType',
      title: 'Employment Type',
      type: 'string',
      options: {
        list: ['Full-time', 'Part-time', 'Freelance / Contract', 'Internship'],
        layout: 'dropdown',
      },
      initialValue: 'Full-time',
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description',
      type: 'text',
      rows: 2,
      description: 'Shown in vacancy listings. Keep it under 200 characters.',
      validation: (Rule) => Rule.required().max(200).error('Short description is required.'),
    }),
    defineField({
      name: 'body',
      title: 'Full Job Description',
      type: 'blockContent',
      validation: (Rule) => Rule.required().error('Full job description is required.'),
    }),
    defineField({
      name: 'requirements',
      title: 'Requirements',
      description: 'List each requirement on a separate line.',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'applicationUrl',
      title: 'Application URL',
      type: 'url',
      description: 'Link to the application form or email (use mailto: for email).',
      validation: (Rule) =>
        Rule.uri({ allowRelative: false, scheme: ['http', 'https', 'mailto'] }).error('Must be a valid URL.'),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'date',
      options: { dateFormat: 'YYYY-MM-DD' },
    }),
    defineField({
      name: 'closingDate',
      title: 'Application Deadline',
      type: 'date',
      options: { dateFormat: 'YYYY-MM-DD' },
    }),
    defineField({
      name: 'isActive',
      title: 'Active Vacancy',
      type: 'boolean',
      description: 'Uncheck to hide this vacancy from the website without deleting it.',
      initialValue: true,
    }),
    defineField({
      name: 'seo',
      title: 'SEO & Social',
      type: 'seo',
    }),
  ],

  orderings: [
    { title: 'Newest First', name: 'publishedAtDesc', by: [{ field: 'publishedAt', direction: 'desc' }] },
    { title: 'Job Title A–Z', name: 'titleAsc', by: [{ field: 'title', direction: 'asc' }] },
  ],

  preview: {
    select: {
      title: 'title',
      department: 'department',
      isActive: 'isActive',
    },
    prepare({ title, department, isActive }) {
      return {
        title,
        subtitle: [department, isActive ? 'Active' : 'Inactive'].filter(Boolean).join(' · '),
      }
    },
  },
})
