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

export type SiteSettings = {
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
  expertiseHeading: string | null
  expertiseText: string | null
  expertiseImageUrl: string | null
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

export type ConsultancyPage = Pick<
  Homepage,
  'heroLayout' | 'heroEyebrow' | 'heroHeading' | 'heroSubheading' | 'heroImage' | 'heroButtons'
> & {
  trustLabel: string | null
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
