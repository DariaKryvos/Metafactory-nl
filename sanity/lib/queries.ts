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
    },
    headerButton{ label, url },
    footerTagline,
    footerButton{ label, url },
    footerColumns[]{ _key, heading, links[]{ _key, label, url } },
    footerContactHeading,
    footerCopyright,
    footerLegalLinks[]{ _key, label, url },
    footerPhotos[]{ _key, paths, image{ alt, hotspot{ x, y }, "url": asset->url } },
    contactEmail,
    contactPhone,
    contactAddress,
    contactMapsUrl,
    seo{ title, description }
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
    seo{ title, description }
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
    "heroVideoUrl": heroVideo.asset->url,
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
    "ctaImageUrl": ctaImage.asset->url,
    seo{ title, description }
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

// Open vacancies for /werken-bij, newest first. Hidden when "Active Vacancy"
// is unchecked. isNew = published in the last 30 days ("NIEUW" badge).
export const VACANCIES_QUERY = defineQuery(`
  *[_type == "vacancy" && isActive != false && defined(slug.current)]
    | order(publishedAt desc, title asc){
    _id,
    title,
    "slug": slug.current,
    location,
    employmentType,
    shortDescription,
    applicationUrl,
    "isNew": defined(publishedAt)
      && dateTime(publishedAt + "T00:00:00Z") > dateTime(now()) - 60 * 60 * 24 * 30
  }
`)

// Rich text with images resolved to a URL + size, for <RichText />.
const BODY_FIELDS = `
  body[]{
    ...,
    _type == "image" => {
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }
  }
`

// Slugs for generateStaticParams (published documents only).
export const POST_SLUGS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current)].slug.current
`)

// One blog post for /blogs/[slug], plus the 3 newest other posts.
export const POST_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    "minutes": round(length(pt::text(body)) / 5 / 200),
    coverImage{ alt, "url": asset->url },
    categories[]->{ title, "slug": slug.current },
    author->{ name, "photoUrl": photo.asset->url, bio },
    ${BODY_FIELDS},
    "related": *[_type == "post" && slug.current != $slug && defined(slug.current)]
      | order(publishedAt desc)[0...3]{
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
  }
`)

export const VACANCY_SLUGS_QUERY = defineQuery(`
  *[_type == "vacancy" && isActive != false && defined(slug.current)].slug.current
`)

// One active vacancy for /werken-bij/[slug].
export const VACANCY_QUERY = defineQuery(`
  *[_type == "vacancy" && isActive != false && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    department,
    location,
    employmentType,
    shortDescription,
    requirements,
    applicationUrl,
    closingDate,
    ${BODY_FIELDS}
  }
`)

// Over ons page texts and photos (singleton "aboutPage"). The closing banner
// is also used at the bottom of /cases.
export const ABOUT_PAGE_QUERY = defineQuery(`
  *[_id == "aboutPage"][0]{
    heroEyebrow,
    heroHeading,
    heroHighlight,
    heroText,
    heroImage{ alt, "url": asset->url },
    pillars[]{ _key, icon, title, text },
    teamEyebrow,
    teamHeading,
    ctaEyebrow,
    ctaHeading,
    ctaText,
    ctaButton{ label, url },
    ctaImage{ alt, hotspot{ x, y }, "url": asset->url },
    seo{ title, description }
  }
`)

// Werken bij texts (singleton "careersPage"): /werken-bij and the shared
// parts of every vacancy page.
export const CAREERS_PAGE_QUERY = defineQuery(`
  *[_id == "careersPage"][0]{
    heroEyebrow,
    heroHeading,
    heroHighlight,
    heroText,
    heroImage{ alt, hotspot{ x, y }, "url": asset->url },
    vacanciesLabel,
    applicationEmail,
    newLabel,
    openRowTitle,
    openRowTags,
    openHeading,
    openText,
    openButtonLabel,
    reasons[]{ _key, icon, title, text },
    backLabel,
    vacancyEyebrow,
    applyHeading,
    applyText,
    closingDateLabel,
    applyButtonLabel,
    summaryHeading,
    seo{ title, description }
  }
`)

// Cases texts (singleton "casesPage"): /cases banner and the shared parts of
// every case page.
export const CASES_PAGE_QUERY = defineQuery(`
  *[_id == "casesPage"][0]{
    heroEyebrow,
    heroHeading,
    heroHighlight,
    heroText,
    heroImage{ alt, hotspot{ x, y }, "url": asset->url },
    cardLinkLabel,
    caseEyebrow,
    backLabel,
    challengeLabel,
    resultLabel,
    moreHeading,
    ctaEyebrow,
    ctaHeading,
    ctaText,
    ctaButton{ label, url },
    ctaImage{ alt, hotspot{ x, y }, "url": asset->url },
    seo{ title, description }
  }
`)

// Texts of the two forms (singleton "formsPage"), plus the contact details
// and site name from Global Settings that the "Plan een gesprek" form shows.
export const FORMS_QUERY = defineQuery(`
  *[_id == "formsPage"][0]{
    gesprekRecipient,
    gesprekHeading,
    gesprekIntro,
    gesprekSteps[]{ _key, icon, text },
    directContactLabel,
    topicLabel,
    gesprekTopics[]{ _key, label, paths },
    dateLabel,
    messageLabel,
    messagePlaceholder,
    gesprekButton,
    gesprekThanksHeading,
    gesprekThanksText,
    demoRecipient,
    demoEyebrow,
    demoHeading,
    demoHighlight,
    demoIntro,
    demoImage{ alt, "url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height },
    demoFormHeading,
    interestLabel,
    interestPlaceholder,
    demoTopics,
    demoButton,
    demoPrivacy,
    demoThanksHeading,
    demoThanksText,
    nameLabel,
    namePlaceholder,
    emailLabel,
    emailPlaceholder,
    organisationLabel,
    organisationPlaceholder,
    optionalLabel,
    sendingLabel,
    closeLabel,
    errorText,
    seo{ title, description },
    "contact": *[_id == "globalSettings"][0]{
      siteName,
      contactEmail,
      contactPhone,
      contactAddress,
      contactMapsUrl
    }
  }
`)

// Team for /over-ons, in "Display Order".
export const TEAM_QUERY = defineQuery(`
  *[_type == "teamMember"] | order(order asc, name asc){
    _id,
    name,
    "slug": slug.current,
    role,
    bio,
    linkedIn,
    photo{ alt, asset, crop, hotspot, "url": asset->url }
  }
`)

// Case studies for /cases, in "Display Order".
export const CASES_QUERY = defineQuery(`
  *[_type == "caseStudy" && defined(slug.current)] | order(order asc, client asc){
    _id,
    title,
    "slug": slug.current,
    client,
    shortDescription,
    tags,
    coverImage{ alt, "url": asset->url }
  }
`)

export const CASE_SLUGS_QUERY = defineQuery(`
  *[_type == "caseStudy" && defined(slug.current)].slug.current
`)

// One case for /cases/[slug], plus the other cases for "Meer cases".
export const CASE_QUERY = defineQuery(`
  *[_type == "caseStudy" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    client,
    shortDescription,
    tags,
    coverImage{ alt, "url": asset->url },
    images[]{ _key, alt, caption, "url": asset->url },
    challengeTitle,
    challengeText,
    quote{ text, name, role, photo{ alt, "url": asset->url } },
    resultTitle,
    resultText,
    highlights[]{ _key, title, text },
    seo{ title, description },
    "others": *[_type == "caseStudy" && slug.current != $slug && defined(slug.current)]
      | order(order asc, client asc){
      _id, title, "slug": slug.current, client, shortDescription, tags,
      coverImage{ alt, "url": asset->url }
    }
  }
`)
