import Link from 'next/link'

import { Eyebrow } from './eyebrow'

// Subpages of /consultancy (/consultancy/[slug]): one per expertise card on
// the Consultancy page. Text-led like a services page: a large text banner
// without a photo, what we do, why MetaFactory, the other expertise areas
// and a short closing call to action. Content is fixed here for now (not
// yet editable in the Studio).

export type Expertise = {
  slug: string
  title: string
  // Heading in the banner; `highlight` is shown in teal on its own line
  heading: string
  highlight: string
  intro: string
  // Short line for the "other expertise" links
  summary: string
  services: { title: string; text: string }[]
  reasons: string[]
  // Optional extra button in the banner
  extraLink?: { label: string; href: string }
}

export const EXPERTISES: Expertise[] = [
  {
    slug: 'software-engineering',
    title: 'Software Engineering',
    heading: 'Software die vandaag werkt',
    highlight: 'en morgen meegroeit.',
    intro:
      'Wij bouwen duurzame, schaalbare en gebruiksvriendelijke software voor organisaties met complexe processen. Van analyse en architectuur tot oplevering en beheer: onze ervaren engineers denken mee en nemen verantwoordelijkheid voor het resultaat.',
    summary: 'Duurzame, schaalbare en gebruiksvriendelijke software.',
    services: [
      {
        title: 'Analyse en requirements',
        text: 'We brengen processen en wensen helder in kaart, zodat we bouwen wat echt waarde toevoegt.',
      },
      {
        title: 'Architectuur en ontwerp',
        text: 'Een solide basis die schaalbaar, veilig en onderhoudbaar blijft, ook als je organisatie groeit.',
      },
      {
        title: 'Maatwerkontwikkeling',
        text: 'Webapplicaties, integraties en backofficesystemen, gebouwd in korte, iteratieve cycli.',
      },
      {
        title: 'Modernisering',
        text: 'Verouderde systemen stap voor stap vernieuwen, zonder de dagelijkse operatie te verstoren.',
      },
    ],
    reasons: [
      'Ervaren engineers die meedenken over het doel, niet alleen over de code.',
      'Kwaliteit vanaf dag één: code reviews, testautomatisering en CI/CD.',
      'Co-creatie met korte lijnen en volledige transparantie.',
    ],
  },
  {
    slug: 'java-development',
    title: 'Java Development',
    heading: 'Robuuste Java voor',
    highlight: 'bedrijfskritische systemen.',
    intro:
      'Java draait onder veel van de belangrijkste systemen van organisaties. Als Java boutique bouwen, verbeteren en onderhouden we die systemen met vakmanschap: betrouwbaar, veilig en klaar voor de toekomst.',
    summary: 'Robuuste Java-oplossingen voor bedrijfskritische omgevingen.',
    services: [
      {
        title: 'Nieuwbouw met Java en Spring Boot',
        text: "Moderne, cloud-ready applicaties en API's op een beproefd fundament.",
      },
      {
        title: 'Legacy-modernisering',
        text: 'Oudere Java-applicaties upgraden naar recente versies en frameworks, met behoud van stabiliteit.',
      },
      {
        title: 'Integraties en microservices',
        text: 'Systemen koppelen en opdelen waar dat waarde oplevert, met heldere interfaces.',
      },
      {
        title: 'Performance en kwaliteit',
        text: 'Knelpunten opsporen, testdekking verhogen en code onderhoudbaar maken.',
      },
    ],
    reasons: [
      'Een Java boutique met focus op kwaliteit en vakmanschap.',
      'Ervaring in veeleisende omgevingen, van defensie tot automotive.',
      'Senior engineers die ook adviseren over architectuur en aanpak.',
    ],
  },
  {
    slug: 'ai-software-engineering',
    title: 'AI Software Engineering',
    heading: 'AI die je ontwikkelproces',
    highlight: 'echt versnelt.',
    intro:
      'Met ons eigen platform OpenJCockpit zetten we AI in over de hele softwareontwikkeling: van analyse en ontwerp tot testen en deployment. Slimmer en sneller, zonder in te leveren op kwaliteit, veiligheid of eigenaarschap.',
    summary: 'Slimmere ontwikkelprocessen, AI-integratie en automation.',
    services: [
      {
        title: 'AI in het ontwikkelproces',
        text: 'AI-agents die meehelpen bij code, reviews, refactoring en documentatie, binnen jouw eigen omgeving.',
      },
      {
        title: 'AI-integratie in applicaties',
        text: 'Taalmodellen en slimme functies veilig integreren in bestaande systemen.',
      },
      {
        title: 'Automation',
        text: 'Repetitief werk automatiseren, van testgeneratie tot release notes.',
      },
      {
        title: 'Veilig en self-hosted',
        text: 'Je data blijft binnen je eigen infrastructuur, met de AI-modellen van jouw keuze.',
      },
    ],
    reasons: [
      'Een eigen AI-platform: OpenJCockpit, in de praktijk ingezet bij klanten.',
      'De mens houdt de regie: jij bepaalt de mate van autonomie.',
      'Geschikt voor overheid en andere kritieke omgevingen.',
    ],
    extraLink: { label: 'Ontdek OpenJCockpit', href: '/openjcockpit' },
  },
]

export function getExpertise(slug: string) {
  return EXPERTISES.find((item) => item.slug === slug)
}

const container = 'mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 2xl:max-w-[min(94vw,2200px)]'

// ── Text banner (no photo) ──────────────────────────────────────────────

export function ExpertiseHero({ item }: { item: Expertise }) {
  return (
    <section className="relative isolate overflow-hidden bg-surface">
      {/* Soft teal glow and a thin teal line as the only decoration */}
      <div aria-hidden="true" className="absolute -right-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-accent/15 blur-3xl" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-accent via-accent/40 to-transparent" />

      <div className={`${container} py-16 lg:py-28`}>
        <Link href="/consultancy" className="text-sm font-semibold text-foreground/60 transition hover:text-accent">
          ← Consultancy
        </Link>
        <Eyebrow className="mt-10">{item.title}</Eyebrow>
        {/* text-4xl on phones: long Dutch words like "bedrijfskritische" must fit */}
        <h1 className="mt-7 max-w-5xl text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          {item.heading}
          <br />
          <span className="text-accent">{item.highlight}</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-foreground/75 sm:text-xl">{item.intro}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 rounded-sm bg-secondary px-6 py-3.5 font-semibold text-white transition hover:brightness-110"
          >
            Plan een gesprek <span aria-hidden="true">↗</span>
          </Link>
          {item.extraLink ? (
            <Link href={item.extraLink.href} className="inline-flex items-center gap-3 font-semibold text-foreground transition hover:text-accent">
              {item.extraLink.label} <span aria-hidden="true">→</span>
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}

// ── What we do: numbered list in two columns ────────────────────────────

export function ExpertiseServices({ item }: { item: Expertise }) {
  return (
    <section className={`${container} py-20 lg:py-28`}>
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <Eyebrow>Wat we doen</Eyebrow>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
            Hoe we je helpen.
          </h2>
        </div>
        <ol className="grid gap-x-12 sm:grid-cols-2">
          {item.services.map((service, index) => (
            <li key={service.title} className="border-t border-foreground/15 py-8">
              <span className="text-sm font-semibold tabular-nums text-accent">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-foreground/70">{service.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// ── Why MetaFactory: three short points on a light teal band ────────────

export function ExpertiseReasons({ item }: { item: Expertise }) {
  return (
    <section className="bg-surface-teal">
      <div className={`${container} py-16 lg:py-20`}>
        <Eyebrow>Waarom MetaFactory</Eyebrow>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {item.reasons.map((reason) => (
            <li key={reason} className="flex gap-4">
              <span aria-hidden="true" className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              </span>
              <p className="text-lg leading-relaxed text-foreground/85">{reason}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// ── Other expertise areas + closing call to action ──────────────────────

export function ExpertiseMore({ item }: { item: Expertise }) {
  const others = EXPERTISES.filter((other) => other.slug !== item.slug)

  return (
    <section className={`${container} py-20 lg:py-28`}>
      <Eyebrow>Andere expertise</Eyebrow>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {others.map((other) => (
          <li key={other.slug}>
            <Link
              href={`/consultancy/${other.slug}`}
              className="group flex h-full items-center justify-between gap-6 rounded-xl border border-foreground/10 bg-card p-7 transition hover:border-accent"
            >
              <span>
                <span className="block text-xl font-bold tracking-tight text-foreground">{other.title}</span>
                <span className="mt-2 block text-foreground/70">{other.summary}</span>
              </span>
              <span aria-hidden="true" className="text-xl text-foreground/40 transition group-hover:translate-x-1 group-hover:text-accent">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Closing call to action: text only, like the banner */}
      <div className="mt-20 flex flex-col items-start justify-between gap-8 border-t border-foreground/15 pt-14 lg:flex-row lg:items-center">
        <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl">
          Benieuwd wat we voor jouw organisatie <span className="text-accent">kunnen betekenen?</span>
        </h2>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-3 rounded-sm bg-secondary px-6 py-3.5 font-semibold text-white transition hover:brightness-110"
        >
          Plan een gesprek <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  )
}
