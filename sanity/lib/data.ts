import { cacheLife, cacheTag } from 'next/cache'

import { client } from './client'
import { sanityFetch } from './live'
import {
  ABOUT_PAGE_QUERY,
  BLOG_POSTS_QUERY,
  CAREERS_PAGE_QUERY,
  CASE_QUERY,
  CASE_SLUGS_QUERY,
  CASES_PAGE_QUERY,
  CASES_QUERY,
  CONSULTANCY_QUERY,
  FORMS_QUERY,
  HOMEPAGE_QUERY,
  POST_QUERY,
  POST_SLUGS_QUERY,
  SETTINGS_QUERY,
  TEAM_QUERY,
  VACANCIES_QUERY,
  VACANCY_QUERY,
  VACANCY_SLUGS_QUERY,
} from './queries'
import type {
  AboutPage,
  BlogPost,
  CareersPage,
  CaseCard,
  CaseDetail,
  CasesPage,
  ConsultancyPage,
  FormsContent,
  Homepage,
  PostDetail,
  SiteSettings,
  TeamMember,
  VacancyDetail,
  VacancyListItem,
} from './types'

// Cached with Next.js Cache Components. <SanityLive /> revalidates the
// returned tags when content is published, so edits show up right away;
// cacheLife('hours') is only a safety net.
export async function getSettings(): Promise<SiteSettings | null> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: SETTINGS_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return data as SiteSettings | null
}

// Same caching pattern as getSettings(). Returns null until the
// Homepage document has been published in the Studio.
export async function getHomepage(): Promise<Homepage | null> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: HOMEPAGE_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return data as Homepage | null
}

// Same caching pattern. Returns null until the Consultancy page document
// has been published in the Studio.
export async function getConsultancyPage(): Promise<ConsultancyPage | null> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: CONSULTANCY_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return data as ConsultancyPage | null
}

// Same caching pattern. All blog posts, newest first; the /blogs page does
// the featuring, category filtering and pagination itself.
export async function getBlogPosts(): Promise<BlogPost[]> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: BLOG_POSTS_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return (data ?? []) as BlogPost[]
}

// Same caching pattern. Active vacancies, newest first.
export async function getVacancies(): Promise<VacancyListItem[]> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: VACANCIES_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return (data ?? []) as VacancyListItem[]
}

// Slugs for generateStaticParams. Uses the plain client: this runs at build
// time, outside a request, where live updates don't apply.
export async function getPostSlugs(): Promise<string[]> {
  return client.fetch<string[]>(POST_SLUGS_QUERY, {}, { perspective: 'published', useCdn: false })
}

export async function getVacancySlugs(): Promise<string[]> {
  return client.fetch<string[]>(VACANCY_SLUGS_QUERY, {}, { perspective: 'published', useCdn: false })
}

// Same caching pattern as above, per slug. Return null for unknown slugs.
export async function getPost(slug: string): Promise<PostDetail | null> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: POST_QUERY, params: { slug }, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return data as PostDetail | null
}

export async function getVacancy(slug: string): Promise<VacancyDetail | null> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: VACANCY_QUERY, params: { slug }, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return data as VacancyDetail | null
}

// Same caching pattern. Over ons page texts and photos; null until the
// "Over ons page" document is published in the Studio.
export async function getAboutPage(): Promise<AboutPage | null> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: ABOUT_PAGE_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return data as AboutPage | null
}

// Same caching pattern. Werken bij texts; null until the "Werken bij page"
// document is published in the Studio.
export async function getCareersPage(): Promise<CareersPage | null> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: CAREERS_PAGE_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return data as CareersPage | null
}

// Same caching pattern. Cases texts; null until the "Cases page" document
// is published in the Studio.
export async function getCasesPage(): Promise<CasesPage | null> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: CASES_PAGE_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return data as CasesPage | null
}

// Same caching pattern. Texts of both forms; null until the "Forms"
// document is published in the Studio.
export async function getForms(): Promise<FormsContent | null> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: FORMS_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return data as FormsContent | null
}

// Same caching pattern. Team members for /over-ons, in display order.
export async function getTeam(): Promise<TeamMember[]> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: TEAM_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return (data ?? []) as TeamMember[]
}

// Same caching pattern. Case studies for /cases.
export async function getCases(): Promise<CaseCard[]> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: CASES_QUERY, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return (data ?? []) as CaseCard[]
}

export async function getCaseSlugs(): Promise<string[]> {
  return client.fetch<string[]>(CASE_SLUGS_QUERY, {}, { perspective: 'published', useCdn: false })
}

export async function getCase(slug: string): Promise<CaseDetail | null> {
  'use cache'
  cacheLife('hours')

  const { data, tags } = await sanityFetch({ query: CASE_QUERY, params: { slug }, stega: false })
  if (tags.length > 0) cacheTag(...tags)

  return data as CaseDetail | null
}
