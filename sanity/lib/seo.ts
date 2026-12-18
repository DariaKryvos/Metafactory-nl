import type { Metadata } from 'next'

import type { SeoValue } from './types'

// Browser tab title and Google description from a document's "SEO" tab.
// The SEO title is used exactly as typed in the Studio (absolute), so it is
// not extended with the "| <site name>" ending from Global Settings. Empty
// fields fall back to the site-wide defaults in Global Settings → SEO.
export function seoMetadata(seo: SeoValue | undefined): Metadata {
  return {
    title: seo?.title ? { absolute: seo.title } : undefined,
    description: seo?.description ?? undefined,
  }
}
