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

// Homepage is a singleton with the fixed id "homepage" (see sanity/structure.ts).
// For now only the hero fields; intro and sections are added in later steps.
export const HOMEPAGE_QUERY = defineQuery(`
  *[_id == "homepage"][0]{
    heroHeading,
    heroSubheading,
    heroImage{
      alt,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    heroButtons[]{
      _key,
      label,
      url,
      style
    },
    cards[]{
      _key,
      title,
      url,
      image{
        alt,
        "url": asset->url
      }
    }
  }
`)
