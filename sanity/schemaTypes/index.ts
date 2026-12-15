import { type SchemaTypeDefinition } from 'sanity'

// Objects
import { seoType } from './objects/seo'
import { blockContentType } from './objects/blockContent'

// Singleton documents
import { homepageType } from './documents/homepage'
import { globalSettingsType } from './documents/globalSettings'
import { consultancyPageType } from './documents/consultancyPage'
import { blogPageType } from './documents/blogPage'

// Collection documents
import { serviceType } from './documents/service'
import { caseStudyType } from './documents/caseStudy'
import { postType } from './documents/post'
import { authorType } from './documents/author'
import { categoryType } from './documents/category'
import { vacancyType } from './documents/vacancy'
import { teamMemberType } from './documents/teamMember'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Objects (reusable)
    seoType,
    blockContentType,

    // Singletons
    homepageType,
    globalSettingsType,
    consultancyPageType,
    blogPageType,

    // Collections
    serviceType,
    caseStudyType,
    postType,
    authorType,
    categoryType,
    vacancyType,
    teamMemberType,
  ],
}
