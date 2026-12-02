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
  style: 'Primary' | 'Secondary' | 'Ghost' | null
}

export type Homepage = {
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
}

export type HomeCard = {
  _key: string
  title: string
  url: string
  image: {
    alt: string | null
    url: string | null
  } | null
}
