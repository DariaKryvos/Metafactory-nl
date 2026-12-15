// On/off switches for whole parts of the website.
//
// SHOW_BLOGS — false hides the blogs for visitors: no "Blogs" in the menu or
// footer, and /blogs and every /blogs/<article> show "page not found".
// Nothing is deleted: the posts stay in Sanity and the code stays here.
// Set it back to true (and redeploy) to show the blogs again.
export const SHOW_BLOGS = false

// Hides links to the blogs while SHOW_BLOGS is false
export function isVisibleLink(href: string | null | undefined) {
  return SHOW_BLOGS || !href?.startsWith('/blogs')
}
