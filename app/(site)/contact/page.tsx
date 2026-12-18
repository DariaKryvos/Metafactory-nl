import type { Metadata } from 'next'

import { ContactPanel } from '@/components/contact-dialog'
import { getForms } from '@/sanity/lib/data'
import { seoMetadata } from '@/sanity/lib/seo'

// Title and description for search engines: Sanity → Forms → Contact page SEO
export async function generateMetadata(): Promise<Metadata> {
  return seoMetadata((await getForms())?.seo)
}

// /contact — the same form as the "Plan een gesprek" popup, as a full page.
// Buttons that link here normally open the popup; this page is used when the
// link is opened directly (new tab, shared link, or before JavaScript loads).
// The topic pre-selected here is the default option (the one without pages).
export default async function ContactPage() {
  const forms = await getForms()
  if (!forms) return null

  return (
    <section className="bg-surface px-4 py-12 sm:px-6 lg:py-20">
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-foreground/10">
        <ContactPanel forms={forms} headingAs="h1" />
      </div>
    </section>
  )
}
