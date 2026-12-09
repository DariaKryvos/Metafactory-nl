import type { Metadata } from 'next'

import { Differentiators, HeroButtons, OpenSource, Phases, ResultsStrip } from '@/components/openjcockpit'
import { PageHero } from '@/components/page-hero'
import { SplitCta } from '@/components/split-cta'

export const metadata: Metadata = {
  title: 'OpenJCockpit | MetaFactory',
  description:
    'OpenJCockpit is het open source platform waarmee MetaFactory AI inzet in de complete Java-softwareontwikkeling, met behoud van kwaliteit en eigendomsrechten.',
}

// /openjcockpit — text from metafactory.nl/openjcockpit. Fixed content for
// now (not yet editable in the Studio).
export default function OpenJCockpitPage() {
  return (
    <>
      <PageHero
        eyebrow="OpenJCockpit | Beyond the chatbox"
        heading="De kracht van AI."
        highlight="De vrijheid van controle."
        highlightOnNewLine
        text={[
          'OpenJCockpit is geen chatbot, maar een intelligente control tower voor softwareontwikkeling. Van handmatig ontwikkelen tot AI-ondersteunde workflows en volledig autonome uitvoering: jouw organisatie bepaalt de mate van autonomie.',
          'OpenJCockpit leert je project kennen, werkt doelgericht en vraagt alleen om menselijke input wanneer dat nodig is.',
          'Volledig self-hosted, binnen je eigen beveiligde infrastructuur, met de AI-modellen van jouw keuze.',
        ]}
        tagline="Jouw infrastructuur. Jouw modellen. Jouw regels."
        image={{ src: '/images/openjcockpit-hero.jpg', alt: 'Het team van MetaFactory werkt met OpenJCockpit op kantoor' }}
        imagePosition="40% 45%"
        video="/videos/consultancy.mp4"
      >
        <HeroButtons />
      </PageHero>
      <ResultsStrip />
      <Differentiators />
      <OpenSource />
      <Phases />
      <SplitCta
        eyebrow="Contact"
        heading="Ontdek wat OpenJCockpit voor jouw project kan betekenen."
        text="Wil je weten welke tools we wanneer en hoe inzetten? Neem contact met ons op voor een vrijblijvende kennismaking."
        button={{ label: 'Plan een gesprek', href: '/contact' }}
        image={{
          src: '/images/over-ons-collega.jpg',
          alt: 'Collega van MetaFactory aan het werk op kantoor',
          position: '30% 20%',
        }}
      />
    </>
  )
}
