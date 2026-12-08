import type { Metadata } from 'next'

import { ContactPanel } from '@/components/contact-dialog'

export const metadata: Metadata = {
  title: 'Contact | MetaFactory',
  description:
    'Plan een gesprek met MetaFactory. Bel 020 78 70 393, mail info@metafactory.nl of bezoek ons aan de Zekeringsstraat 32 E in Amsterdam.',
}

// /contact — the same form as the "Plan een gesprek" popup, as a full page.
// Buttons that link here normally open the popup; this page is used when the
// link is opened directly (new tab, shared link, or before JavaScript loads).
export default function ContactPage() {
  return (
    <section className="bg-[#eef0f1] px-4 py-12 sm:px-6 lg:py-20">
      <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-foreground/10">
        <ContactPanel headingAs="h1" initialTopic="Iets anders" />
      </div>
    </section>
  )
}
