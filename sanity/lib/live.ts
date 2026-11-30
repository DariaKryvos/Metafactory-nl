// Querying with "sanityFetch" will keep content automatically updated
// when "<SanityLive />" is rendered in the layout, see
// https://github.com/sanity-io/next-sanity#live-content-api for more information.
import { defineLive } from 'next-sanity/live'
import { client } from './client'

export const { sanityFetch, SanityLive } = defineLive({
  client,
  // No tokens yet: only published content is fetched (no draft previews).
  serverToken: false,
  browserToken: false,
})
