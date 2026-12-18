// Shapes of the data returned by the GROQ queries in ./queries.ts.
// Keep these in sync when a query's projection changes.

export type NavChild = {
  _key: string
  label: string
  url: string
}

export type NavItem = {
  _key: string
  label: string
  url: string
  children: NavChild[] | null
}

// The "SEO" fields of a document (title for the browser tab and Google,
// description for Google)
export type SeoValue = { title: string | null; description: string | null } | null

// One footer photo and the pages (address prefixes) it is shown on
export type FooterPhotoValue = {
  _key: string
  paths: string[] | null
  image: { alt: string | null; hotspot: { x: number; y: number } | null; url: string | null } | null
}

export type SiteSettings = {
  seo: SeoValue
  headerButton: { label: string | null; url: string | null } | null
  footerTagline: string | null
  footerButton: { label: string | null; url: string | null } | null
  footerColumns: { _key: string; heading: string; links: { _key: string; label: string; url: string }[] | null }[] | null
  footerContactHeading: string | null
  footerCopyright: string | null
  footerLegalLinks: { _key: string; label: string; url: string }[] | null
  footerPhotos: FooterPhotoValue[] | null
  contactEmail: string | null
  contactPhone: string | null
  contactAddress: string | null
  contactMapsUrl: string | null
  siteName: string | null
  logo: {
    alt: string | null
    url: string
    width: number
    height: number
  } | null
  navigation: NavItem[] | null
}

export type HeroButton = {
  _key: string
  label: string
  url: string
  style: 'Primary' | 'Secondary' | 'Ghost' | 'Dark' | 'Play' | null
}

export type Homepage = {
  heroLayout: 'slanted' | 'background' | null
  heroEyebrow: string | null
  heroHeading: string | null
  heroSubheading: string | null
  heroImage: {
    alt: string | null
    url: string
    width: number
    height: number
  } | null
  heroButtons: HeroButton[] | null
  cards: HomeCard[] | null
  techEyebrow: string | null
  techHeading: string | null
  techText: string | null
  techPoints: string[] | null
  techButton: { label: string | null; url: string | null } | null
  techImage: {
    alt: string | null
    url: string
    width: number
    height: number
  } | null
  ctaHeading: string | null
  ctaColumns: CtaColumn[] | null
  seo: SeoValue
}

export type CtaColumn = {
  _key: string
  eyebrow: string | null
  text: string | null
  buttonLabel: string | null
  buttonUrl: string | null
  buttonStyle: 'Primary' | 'Secondary' | null
}

export type HomeCard = {
  _key: string
  title: string
  url: string
  description: string | null
  linkLabel: string | null
  // Icon name (consultancy page cards); homepage cards pick it from the title
  icon?: string | null
  image: {
    alt: string | null
    url: string | null
  } | null
}

export type ApproachStep = {
  _key: string
  title: string
  text: string | null
  icon: string | null
}

export type CaseItem = {
  _key: string
  label: string | null
  title: string
  url: string
  image: { alt: string | null; url: string | null } | null
}

// One item of BLOG_POSTS_QUERY
export type BlogPost = {
  _id: string
  title: string
  slug: string
  excerpt: string | null
  publishedAt: string | null
  // Estimated reading time; can be 0 for very short posts
  minutes: number | null
  coverImage: { alt: string | null; url: string | null } | null
  categories: { title: string; slug: string }[] | null
  author: { name: string; photoUrl: string | null } | null
}

export type LinkValue = { label: string | null; url: string | null } | null

// Result of FORMS_QUERY ("Plan een gesprek" and "Plan een demo"). Passed
// to the client components of both forms, so only plain data.
export type FormsContent = {
  gesprekRecipient: string | null
  gesprekHeading: string | null
  gesprekIntro: string | null
  gesprekSteps: { _key: string; icon: string | null; text: string }[] | null
  directContactLabel: string | null
  topicLabel: string | null
  gesprekTopics: { _key: string; label: string; paths: string[] | null }[] | null
  dateLabel: string | null
  messageLabel: string | null
  messagePlaceholder: string | null
  gesprekButton: string | null
  gesprekThanksHeading: string | null
  gesprekThanksText: string | null
  demoRecipient: string | null
  demoEyebrow: string | null
  demoHeading: string | null
  demoHighlight: string | null
  demoIntro: string | null
  demoImage: { alt: string | null; url: string | null; width: number; height: number } | null
  demoFormHeading: string | null
  interestLabel: string | null
  interestPlaceholder: string | null
  demoTopics: string[] | null
  demoButton: string | null
  demoPrivacy: string | null
  demoThanksHeading: string | null
  demoThanksText: string | null
  nameLabel: string | null
  namePlaceholder: string | null
  emailLabel: string | null
  emailPlaceholder: string | null
  organisationLabel: string | null
  organisationPlaceholder: string | null
  optionalLabel: string | null
  sendingLabel: string | null
  closeLabel: string | null
  errorText: string | null
  seo: SeoValue
  contact: {
    siteName: string | null
    contactEmail: string | null
    contactPhone: string | null
    contactAddress: string | null
    contactMapsUrl: string | null
  } | null
}

// Image with alt text and the hotspot (focus point) set in the Studio
export type FocusImage = { alt: string | null; hotspot: { x: number; y: number } | null; url: string | null } | null

// Result of CASES_PAGE_QUERY (/cases and every case page)
export type CasesPage = {
  heroEyebrow: string | null
  heroHeading: string | null
  heroHighlight: string | null
  heroText: string | null
  heroImage: FocusImage
  cardLinkLabel: string | null
  caseEyebrow: string | null
  backLabel: string | null
  challengeLabel: string | null
  resultLabel: string | null
  moreHeading: string | null
  ctaEyebrow: string | null
  ctaHeading: string | null
  ctaText: string | null
  ctaButton: LinkValue
  ctaImage: FocusImage
  seo: { title: string | null; description: string | null } | null
}

// Result of CAREERS_PAGE_QUERY (/werken-bij and every vacancy page)
export type CareersPage = {
  heroEyebrow: string | null
  heroHeading: string | null
  heroHighlight: string | null
  heroText: string | null
  heroImage: { alt: string | null; hotspot: { x: number; y: number } | null; url: string | null } | null
  vacanciesLabel: string | null
  applicationEmail: string | null
  newLabel: string | null
  openRowTitle: string | null
  openRowTags: string[] | null
  openHeading: string | null
  openText: string | null
  openButtonLabel: string | null
  reasons: { _key: string; icon: string | null; title: string; text: string | null }[] | null
  backLabel: string | null
  vacancyEyebrow: string | null
  applyHeading: string | null
  applyText: string | null
  closingDateLabel: string | null
  applyButtonLabel: string | null
  summaryHeading: string | null
  seo: { title: string | null; description: string | null } | null
}

// Result of ABOUT_PAGE_QUERY (/over-ons, closing banner also on /cases)
export type AboutPage = {
  heroEyebrow: string | null
  heroHeading: string | null
  heroHighlight: string | null
  heroText: string | null
  heroImage: { alt: string | null; url: string | null } | null
  pillars: { _key: string; icon: string | null; title: string; text: string | null }[] | null
  teamEyebrow: string | null
  teamHeading: string | null
  ctaEyebrow: string | null
  ctaHeading: string | null
  ctaText: string | null
  ctaButton: LinkValue
  ctaImage: { alt: string | null; hotspot: { x: number; y: number } | null; url: string | null } | null
  seo: { title: string | null; description: string | null } | null
}

export type ConsultancyPage = Pick<
  Homepage,
  'heroLayout' | 'heroEyebrow' | 'heroHeading' | 'heroSubheading' | 'heroImage' | 'heroButtons'
> & {
  // Optional background video (MP4) in the hero; heroImage is its poster
  heroVideoUrl: string | null
  expertiseEyebrow: string | null
  expertiseHeading: string | null
  expertiseCards: HomeCard[] | null
  approachEyebrow: string | null
  approachHeading: string | null
  approachText: string | null
  approachSteps: ApproachStep[] | null
  casesEyebrow: string | null
  casesHeading: string | null
  casesLink: LinkValue
  cases: CaseItem[] | null
  ctaHeading: string | null
  ctaText: string | null
  ctaButton: LinkValue
  ctaImageUrl: string | null
  seo: SeoValue
}

// One item of VACANCIES_QUERY
export type VacancyListItem = {
  _id: string
  title: string
  slug: string
  location: string | null
  employmentType: 'Full-time' | 'Part-time' | 'Freelance / Contract' | 'Internship' | null
  shortDescription: string | null
  applicationUrl: string | null
  isNew: boolean
}

// Portable Text as returned with BODY_FIELDS (images carry url + size).
// Typed loosely on purpose; <RichText /> handles the block shapes.
export type RichTextValue = Array<{ _type: string; _key: string; [key: string]: unknown }>

// POST_QUERY
export type PostDetail = BlogPost & {
  author: { name: string; photoUrl: string | null; bio: string | null } | null
  body: RichTextValue | null
  related: BlogPost[]
}

// VACANCY_QUERY
export type VacancyDetail = Omit<VacancyListItem, 'isNew'> & {
  department: string | null
  requirements: string[] | null
  closingDate: string | null
  body: RichTextValue | null
}

// One item of TEAM_QUERY
export type TeamMember = {
  _id: string
  name: string
  slug: string
  role: string
  bio: string | null
  linkedIn: string | null
  // asset/crop/hotspot are passed to urlFor() so Studio crops are applied
  photo: {
    alt: string | null
    url: string
    asset: { _ref: string; _type: 'reference' }
    crop: { top: number; bottom: number; left: number; right: number } | null
    hotspot: { x: number; y: number; width: number; height: number } | null
  } | null
}

// One item of CASES_QUERY
export type CaseCard = {
  _id: string
  title: string
  slug: string
  client: string
  shortDescription: string | null
  tags: string[] | null
  coverImage: { alt: string | null; url: string | null } | null
}

// CASE_QUERY
export type CaseDetail = CaseCard & {
  seo: SeoValue
  images: { _key: string; alt: string | null; caption: string | null; url: string | null }[] | null
  challengeTitle: string | null
  challengeText: string | null
  quote: {
    text: string | null
    name: string | null
    role: string | null
    photo: { alt: string | null; url: string | null } | null
  } | null
  resultTitle: string | null
  resultText: string | null
  highlights: { _key: string; title: string; text: string | null }[] | null
  others: CaseCard[]
}
