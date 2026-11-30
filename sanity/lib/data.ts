import { cacheLife, cacheTag } from 'next/cache'

import { sanityFetch } from './live'
import { SETTINGS_QUERY } from './queries'
import type { SiteSettings } from './types'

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
