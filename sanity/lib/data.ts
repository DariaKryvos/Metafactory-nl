import { cacheLife, cacheTag } from 'next/cache'

import { sanityFetch } from './live'
import { BLOG_POSTS_QUERY, CONSULTANCY_QUERY, HOMEPAGE_QUERY, SETTINGS_QUERY } from './queries'
import type { BlogPost, ConsultancyPage, Homepage, SiteSettings } from './types'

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
