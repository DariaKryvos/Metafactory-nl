import { defineQuery } from 'next-sanity'

// Global Settings is a singleton with the fixed id "globalSettings"
// (see sanity/structure.ts). Only the fields the header needs are selected.
export const SETTINGS_QUERY = defineQuery(`
  *[_id == "globalSettings"][0]{
    siteName,
    logo{
      alt,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    navigation[]{
      _key,
      label,
      url,
      children[]{ _key, label, url }
    }
  }
`)
