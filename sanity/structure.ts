import type { StructureResolver } from 'sanity/structure'
import { HomeIcon, CogIcon, EditIcon, EnvelopeIcon, UsersIcon, OlistIcon, StarIcon, DocumentIcon, TagIcon, UserIcon } from '@sanity/icons'

// Document types that should NOT appear in the auto-generated list
// (singletons are listed manually below)
const SINGLETON_TYPES = new Set(['homepage', 'globalSettings', 'consultancyPage', 'blogPage', 'aboutPage', 'careersPage', 'casesPage', 'formsPage'])

export const structure: StructureResolver = (S) =>
  S.list()
    .title('MetaFactory CMS')
    .items([
      // ── Singletons ───────────────────────────────────────────────────
      S.listItem()
        .title('Homepage')
        .icon(HomeIcon)
        .child(
          S.document()
            .schemaType('homepage')
            .documentId('homepage')
            .title('Homepage')
        ),

      S.listItem()
        .title('Consultancy page')
        .icon(StarIcon)
        .child(
          S.document()
            .schemaType('consultancyPage')
            .documentId('consultancyPage')
            .title('Consultancy page')
        ),

      S.listItem()
        .title('Forms')
        .icon(EnvelopeIcon)
        .child(S.document().schemaType('formsPage').documentId('formsPage').title('Forms')),

      S.listItem()
        .title('Global Settings')
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType('globalSettings')
            .documentId('globalSettings')
            .title('Global Settings')
        ),

      S.divider(),

      // ── Work ─────────────────────────────────────────────────────────
      S.listItem()
        .title('Cases page')
        .icon(DocumentIcon)
        .child(S.document().schemaType('casesPage').documentId('casesPage').title('Cases page')),

      S.listItem()
        .title('Case Studies')
        .icon(DocumentIcon)
        .child(S.documentTypeList('caseStudy').title('Case Studies')),

      S.divider(),

      // ── Blog ─────────────────────────────────────────────────────────
      S.listItem()
        .title('Blog')
        .icon(EditIcon)
        .child(
          S.list()
            .title('Blog')
            .items([
              S.listItem()
                .title('Blogs page')
                .icon(EditIcon)
                .child(S.document().schemaType('blogPage').documentId('blogPage').title('Blogs page')),
              S.listItem()
                .title('Posts')
                .icon(EditIcon)
                .child(S.documentTypeList('post').title('Posts')),
              S.listItem()
                .title('Authors')
                .icon(UserIcon)
                .child(S.documentTypeList('author').title('Authors')),
              S.listItem()
                .title('Categories')
                .icon(TagIcon)
                .child(S.documentTypeList('category').title('Categories')),
            ])
        ),

      S.divider(),

      // ── People & Careers ──────────────────────────────────────────────
      S.listItem()
        .title('Over ons page')
        .icon(UsersIcon)
        .child(S.document().schemaType('aboutPage').documentId('aboutPage').title('Over ons page')),

      S.listItem()
        .title('Team')
        .icon(UsersIcon)
        .child(S.documentTypeList('teamMember').title('Team Members')),

      S.listItem()
        .title('Werken bij page')
        .icon(OlistIcon)
        .child(S.document().schemaType('careersPage').documentId('careersPage').title('Werken bij page')),

      S.listItem()
        .title('Vacancies')
        .icon(OlistIcon)
        .child(S.documentTypeList('vacancy').title('Vacancies')),

      S.divider(),

      // ── Remaining types not explicitly listed ─────────────────────────
      ...S.documentTypeListItems().filter(
        (item) => item.getId() !== undefined && !SINGLETON_TYPES.has(item.getId()!)
          && !['caseStudy', 'post', 'author', 'category', 'teamMember', 'vacancy'].includes(item.getId()!)
      ),
    ])
