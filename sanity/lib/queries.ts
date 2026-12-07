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
    heroLayout,
    heroEyebrow,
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
      description,
      linkLabel,
      image{
        alt,
        "url": asset->url
      }
    },
    techEyebrow,
    techHeading,
    techText,
    techPoints,
    techButton{ label, url },
    techImage{
      alt,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    ctaHeading,
    ctaColumns[]{ _key, eyebrow, text, buttonLabel, buttonUrl, buttonStyle },
    expertiseHeading,
    expertiseText,
    "expertiseImageUrl": expertiseImage.asset->url
  }
`)

// Consultancy page singleton (/consultancy).
export const CONSULTANCY_QUERY = defineQuery(`
  *[_id == "consultancyPage"][0]{
    heroLayout,
    heroEyebrow,
    heroHeading,
    heroSubheading,
    heroImage{
      alt,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    },
    heroButtons[]{ _key, label, url, style },
    trustLabel,
    expertiseEyebrow,
    expertiseHeading,
    expertiseCards[]{
      _key, title, url, description, linkLabel, icon,
      image{ alt, "url": asset->url }
    },
    approachEyebrow,
    approachHeading,
    approachText,
    approachSteps[]{ _key, title, text, icon },
    casesEyebrow,
    casesHeading,
    casesLink{ label, url },
    cases[]{ _key, label, title, url, image{ alt, "url": asset->url } },
    ctaHeading,
    ctaText,
    ctaButton{ label, url },
    "ctaImageUrl": ctaImage.asset->url
  }
`)

// All blog posts for /blogs, newest first. Reading time is estimated from
// the body text (~5 characters per word, 200 words per minute).
export const BLOG_POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    "minutes": round(length(pt::text(body)) / 5 / 200),
    coverImage{ alt, "url": asset->url },
    categories[]->{ title, "slug": slug.current },
    author->{ name, "photoUrl": photo.asset->url }
  }
`)
