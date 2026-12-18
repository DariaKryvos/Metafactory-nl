import { defineArrayMember, defineField, defineType } from 'sanity'
import { EnvelopeIcon } from '@sanity/icons'

// Singleton for the two website forms: "Plan een gesprek" (popup and the
// /contact page) and "Plan een demo" (popup on the OpenJCockpit page).
// All visible texts, the topic lists and the recipients of the e-mails.
// The phone number, e-mail and address shown in the "Plan een gesprek" form
// come from Global Settings → Contact. The form fields themselves (name,
// e-mail, …) are fixed in the code, so the sending keeps working.
// Fixed document id: "formsPage" (see sanity/structure.ts).

const text = (name: string, title: string, group: string, description?: string, rows = 2) =>
  defineField({ name, title, description, type: 'text', rows, group })
const line = (name: string, title: string, group: string, description?: string) =>
  defineField({ name, title, description, type: 'string', group })

export const formsPageType = defineType({
  name: 'formsPage',
  title: 'Forms',
  type: 'document',
  icon: EnvelopeIcon,
  groups: [
    { name: 'gesprek', title: 'Plan een gesprek', default: true },
    { name: 'demo', title: 'Plan een demo' },
    { name: 'shared', title: 'Shared (both forms)' },
    { name: 'seo', title: 'Contact page SEO' },
  ],
  fields: [
    // ── Plan een gesprek ──────────────────────────────────────────────────
    defineField({
      name: 'gesprekRecipient',
      title: 'Requests are sent to',
      description: 'E-mail address that receives the "Plan een gesprek" requests.',
      type: 'email',
      group: 'gesprek',
    }),
    line('gesprekHeading', 'Heading', 'gesprek'),
    text('gesprekIntro', 'Intro text', 'gesprek'),
    defineField({
      name: 'gesprekSteps',
      title: 'Steps',
      description: 'The short "what to expect" list under the intro.',
      type: 'array',
      group: 'gesprek',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'step',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {
                list: [
                  { title: 'Target', value: 'target' },
                  { title: 'Layers', value: 'layers' },
                  { title: 'Calendar', value: 'calendar' },
                ],
              },
            }),
            defineField({ name: 'text', title: 'Text', type: 'string', validation: (Rule) => Rule.required() }),
          ],
          preview: { select: { title: 'text', subtitle: 'icon' } },
        }),
      ],
    }),
    line('directContactLabel', 'Contact details heading', 'gesprek', 'Above the phone number, e-mail and address (from Global Settings → Contact).'),
    line('topicLabel', 'Topic — Label', 'gesprek'),
    defineField({
      name: 'gesprekTopics',
      title: 'Topic — Options',
      description:
        'Each option can list pages (start of the address, e.g. /openjcockpit): opened from such a page, that option is pre-selected. The option without pages is the default.',
      type: 'array',
      group: 'gesprek',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'topic',
          fields: [
            defineField({ name: 'label', title: 'Option', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'paths', title: 'Pre-select on pages', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } }),
          ],
          preview: {
            select: { title: 'label', paths: 'paths' },
            prepare: ({ title, paths }) => ({ title, subtitle: paths?.length ? paths.join(', ') : 'Default' }),
          },
        }),
      ],
    }),
    line('dateLabel', 'Preferred date — Label', 'gesprek'),
    line('messageLabel', 'Message — Label', 'gesprek'),
    line('messagePlaceholder', 'Message — Placeholder', 'gesprek'),
    line('gesprekButton', 'Send button', 'gesprek'),
    line('gesprekThanksHeading', 'Thank-you — Heading', 'gesprek'),
    text('gesprekThanksText', 'Thank-you — Text', 'gesprek'),

    // ── Plan een demo ─────────────────────────────────────────────────────
    defineField({
      name: 'demoRecipient',
      title: 'Requests are sent to',
      description: 'E-mail address that receives the "Plan een demo" requests.',
      type: 'email',
      group: 'demo',
    }),
    line('demoEyebrow', 'Eyebrow', 'demo'),
    line('demoHeading', 'Heading', 'demo'),
    line('demoHighlight', 'Heading — Highlighted part', 'demo', 'Shown in teal after the heading.'),
    text('demoIntro', 'Intro text', 'demo', undefined, 3),
    defineField({
      name: 'demoImage',
      title: 'Image',
      description: 'Shown below the intro, e.g. the OpenJCockpit logo.',
      type: 'image',
      group: 'demo',
      fields: [defineField({ name: 'alt', title: 'Alt Text', type: 'string' })],
    }),
    line('demoFormHeading', 'Form heading', 'demo'),
    line('interestLabel', 'Interest — Label', 'demo'),
    line('interestPlaceholder', 'Interest — Empty choice', 'demo', 'The first, empty choice of the list, e.g. "Kies een onderwerp".'),
    defineField({
      name: 'demoTopics',
      title: 'Interest — Options',
      type: 'array',
      group: 'demo',
      of: [defineArrayMember({ type: 'string' })],
    }),
    line('demoButton', 'Send button', 'demo'),
    text('demoPrivacy', 'Privacy line', 'demo', 'Small text under the button.'),
    line('demoThanksHeading', 'Thank-you — Heading', 'demo'),
    text('demoThanksText', 'Thank-you — Text', 'demo'),

    // ── Shared ────────────────────────────────────────────────────────────
    line('nameLabel', 'Name — Label', 'shared'),
    line('namePlaceholder', 'Name — Placeholder', 'shared'),
    line('emailLabel', 'E-mail — Label', 'shared'),
    line('emailPlaceholder', 'E-mail — Placeholder', 'shared'),
    line('organisationLabel', 'Organisation — Label', 'shared'),
    line('organisationPlaceholder', 'Organisation — Placeholder', 'shared'),
    line('optionalLabel', '"Optional" note', 'shared', 'Shown after optional fields, e.g. "(optioneel)".'),
    line('sendingLabel', 'Button while sending', 'shared', 'e.g. "Versturen…".'),
    line('closeLabel', 'Close button', 'shared', 'Shown after sending.'),
    text('errorText', 'Error message', 'shared', 'When sending fails. Phone numbers in the text become clickable.'),

    // ── SEO of the /contact page ──────────────────────────────────────────
    defineField({ name: 'seo', title: 'SEO', description: 'Title and description of the /contact page.', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Forms' }) },
})
