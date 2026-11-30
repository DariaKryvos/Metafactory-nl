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
