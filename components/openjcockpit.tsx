import Image from 'next/image'

import { DemoRequest } from './demo-request'
import { ChipIcon } from './icons'

// Building blocks of /openjcockpit: hero buttons, feature strip, open source
// section and the seven AI phases. Text comes from metafactory.nl/openjcockpit.

export const GITHUB_URL = 'https://github.com/OpenJCockpit/OpenJCockpit'
export const AI_POLICY_URL = 'https://metafactory.nl/ai-beleid/'

function Container({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 2xl:max-w-[min(94vw,2200px)] ${className}`}>
      {children}
    </div>
  )
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-foreground">
      <span aria-hidden="true" className="h-0.5 w-10 bg-accent" />
      {children}
    </p>
  )
}

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

// ── Hero buttons ────────────────────────────────────────────────────────

export function HeroButtons() {
  return (
    <>
      {/* Opens the demo request popup */}
      <DemoRequest
        label="Plan een demo"
        className="inline-flex cursor-pointer items-center gap-3 rounded bg-foreground px-6 py-3.5 font-semibold text-background transition hover:bg-foreground/85"
      />
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 rounded border border-foreground/20 bg-background px-6 py-3.5 font-semibold text-foreground transition hover:border-accent hover:text-accent"
      >
        <GitHubIcon /> Bekijk op GitHub
      </a>
    </>
  )
}

// ── Feature strip (directly below the hero) ─────────────────────────────

// Thin-line icons in the same style as ./icons
function LineIcon({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

function ShieldIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.3 7.5 9.5 4.3-1.2 7.5-4.9 7.5-9.5V6z" />
      <path d="m8.8 12.2 2.3 2.3 4.2-4.4" />
    </LineIcon>
  )
}

function ServerIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <rect x="4" y="4" width="16" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="16" height="6.5" rx="1.5" />
      <path d="M7.5 7.25h.01M7.5 16.75h.01M11 7.25h5M11 16.75h5" />
    </LineIcon>
  )
}

function SlidersIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </LineIcon>
  )
}

const features = [
  { Icon: ServerIcon, title: '100% self-hosted', text: 'Binnen jouw beveiligde infrastructuur.' },
  { Icon: ChipIcon, title: 'Modelonafhankelijk', text: 'Jouw keuze. Jouw AI-modellen.' },
  { Icon: SlidersIcon, title: 'Flexibele autonomie', text: 'Van handmatig tot autonoom.' },
  {
    Icon: ShieldIcon,
    title: 'Geschikt voor overheidsorganisaties',
    text: 'Voldoet aan hoge eisen op het gebied van veiligheid, privacy en databeheer.',
  },
]

export function ResultsStrip() {
  return (
    <Container className="py-10">
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {features.map(({ Icon, title, text }) => (
          <li key={title} className="flex gap-5 lg:border-l lg:border-foreground/10 lg:px-8 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
            <Icon className="h-11 w-11 shrink-0 text-accent" />
            <div>
              <p className="text-lg font-semibold text-foreground">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/70">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Container>
  )
}

// ── Differentiators ─────────────────────────────────────────────────────

function CompassIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </LineIcon>
  )
}

// Radar / control tower
function RadarIcon({ className }: { className?: string }) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 12 18 6" />
      <circle cx="12" cy="12" r="0.8" />
    </LineIcon>
  )
}

const differentiators = [
  {
    Icon: ServerIcon,
    title: 'Digitale soevereiniteit',
    text: 'Volledig self-hosted. Je data, code en processen blijven binnen je eigen beveiligde omgeving.',
  },
  {
    Icon: ChipIcon,
    title: 'Vrijheid in AI-modellen',
    text: 'Kies en host je eigen AI-modellen, zonder verplichte afhankelijkheid van externe AI-aanbieders.',
  },
  {
    Icon: SlidersIcon,
    title: 'Flexibele autonomie',
    text: 'Van volledig handmatig tot volledig autonoom. Jij bepaalt waar, wanneer en hoe AI wordt ingezet.',
  },
  {
    Icon: CompassIcon,
    title: 'Projectbewuste AI',
    text: 'AI die je project en context leert kennen en doelgericht naar het gewenste resultaat werkt.',
  },
  {
    Icon: RadarIcon,
    title: 'Geen chatbot, maar een control tower',
    text: 'Orkestreer het volledige ontwikkelproces vanuit één centrale omgeving, zonder eindeloze prompts.',
  },
  {
    Icon: ShieldIcon,
    title: 'Voor kritieke omgevingen',
    text: 'Ontworpen voor organisaties, overheden en defensie waar veiligheid, onafhankelijkheid en controle essentieel zijn.',
  },
]

export function Differentiators() {
  return (
    <Container className="py-14 lg:py-20">
      <Eyebrow>Waarom OpenJCockpit</Eyebrow>
      <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
        Wat OpenJCockpit onderscheidt.
      </h2>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {differentiators.map(({ Icon, title, text }) => (
          <li key={title} className="rounded-xl border border-foreground/10 bg-white p-7 shadow-sm">
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-accent/10 text-accent">
              <Icon className="h-7 w-7" />
            </span>
            <h3 className="mt-5 text-lg font-bold leading-snug text-foreground">{title}</h3>
            <p className="mt-2 leading-relaxed text-foreground/70">{text}</p>
          </li>
        ))}
      </ul>
    </Container>
  )
}

// ── Open source ─────────────────────────────────────────────────────────

const openSourcePoints = ['Broncode volledig inzichtelijk', 'Zelf aan de slag en aanpassen', 'Bijdragen via GitHub']

// Dark band with the official OpenJCockpit logo on a soft teal glow.
export function OpenSource() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#0b2a31] to-[#041a1c] text-white">
      {/* Faint teal glow behind the logo */}
      <div aria-hidden="true" className="absolute -right-24 top-1/2 -z-10 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-accent/20 blur-3xl" />

      <Container className="grid items-center gap-12 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-accent">
            <span aria-hidden="true" className="h-0.5 w-10 bg-accent" />
            Open source
          </p>
          <h2 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
            OpenJCockpit is <span className="text-accent">open source.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">
            Ben je benieuwd hoe OpenJCockpit werkt? Wil je er zelf mee aan de slag, of bijdragen aan de ontwikkeling?
            Bekijk de code op GitHub.
          </p>

          <ul className="mt-7 space-y-3">
            {openSourcePoints.map((point) => (
              <li key={point} className="flex items-center gap-3 text-white/90">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
                {point}
              </li>
            ))}
          </ul>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-3 rounded bg-white px-6 py-3.5 font-semibold text-[#0b2a31] transition hover:bg-white/90"
          >
            <GitHubIcon /> Bekijk op GitHub <ArrowUpRight />
          </a>
        </div>

        <div className="flex flex-col items-center">
          {/* Official OpenJCockpit logo (pilot + wordmark) on a white card */}
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white p-4 shadow-2xl ring-1 ring-white/10">
            <Image
              src="/images/openjcockpit-logo.png"
              alt="OpenJCockpit: een piloot in de cockpit, met het OpenJCockpit-logo"
              width={1000}
              height={568}
              sizes="(min-width: 1024px) 448px, 90vw"
              className="h-auto w-full"
            />
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-sm text-white/70 transition hover:border-accent hover:text-white"
          >
            <GitHubIcon /> github.com/OpenJCockpit
          </a>
        </div>
      </Container>
    </section>
  )
}

// ── AI in each phase ────────────────────────────────────────────────────

type Phase = { title: string; summary: string; intro: string[]; items?: string[] }

// Full text per phase from metafactory.nl/openjcockpit; summary is a short
// one-liner for the collapsed row.
const phases: Phase[] = [
  {
    title: 'Bedrijfsprocessen',
    summary: 'Leg processen vast in BPMN 2.0 en voer ze uit met Camunda.',
    intro: [
      'BPMN maakt bedrijfsprocessen visueel inzichtelijk voor zowel business als IT in één gedeelde taal. Het dwingt organisaties om processen expliciet en volledig te beschrijven, inclusief uitzonderingen en beslismomenten. Die gestructureerde beschrijving is direct bruikbaar als input voor requirements, testscenario’s en AI-codegeneratie. Zo wordt BPMN de brug tussen wat een organisatie wil bereiken en de software die dat realiseert.',
      'Vanuit MetaFactory hanteren we BPMN 2.0 als standaard, breed begrepen door zowel business als IT. Als uitvoeringsplatform gebruiken we Camunda, een open source BPM engine die naadloos integreert met Java applicaties en processen direct uitvoerbaar maakt.',
    ],
  },
  {
    title: 'Analyse',
    summary: 'AI vertaalt informatie uit allerlei bronnen naar user stories en acceptatiecriteria.',
    intro: [
      'Doel is het maken van heldere requirements. AI assisteert bij het structureren van informatie uit allerlei bronnen. AI vertaalt dit naar user stories en acceptatiecriteria. Denk hierbij aan bijvoorbeeld:',
    ],
    items: [
      'vergaderverslagen, die met AI gemaakt zijn',
      'e-mails',
      'functionaliteit uit legacy applicaties, die met AI uit de source code is gereconstrueerd',
      'het tekenen van workflows',
    ],
  },
  {
    title: 'Design',
    summary: 'Voorstellen voor prototypes, datamodellen, API’s en architectuur.',
    intro: ['AI kan tijdens de designfase assisteren met het doen van voorstellen op het gebied van:'],
    items: ['prototyping', 'datamodelgeneratie', 'API-specificaties opstellen', 'architectuursuggesties'],
  },
  {
    title: 'Development',
    summary: 'AI-gedreven IDE’s helpen bij code, reviews, refactoring en documentatie.',
    intro: ['IDE’s die AI-gedreven zijn, assisteren bij:'],
    items: [
      'codegeneratie',
      'code review',
      'refactoring',
      'foutdiagnoses',
      'technische documentatie opstellen',
      'inline commentaar toevoegen',
      'samenvattingen van commits maken',
    ],
  },
  {
    title: 'Testen',
    summary: 'Tegen geringe kosten unit-, integratie-, end-to-end- en regressietesten genereren.',
    intro: ['AI is in staat om tegen geringe kosten testen te genereren:'],
    items: ['unittesten', 'integratietesten', 'end-to-endtesten', 'regressietesten', 'testdatageneratie'],
  },
  {
    title: 'Build',
    summary: 'Buildfouten diagnosticeren, packages bijwerken en beveiligingsscans uitvoeren.',
    intro: ['Tijdens de buildfase is AI in staat om:'],
    items: [
      'buildfouten te diagnosticeren',
      'verouderde packages te detecteren en voorstellen te doen voor upgrades',
      'beveiligingsscans uit te voeren',
    ],
  },
  {
    title: 'Deploy',
    summary: 'Infrastructure as Code schrijven en release notes genereren.',
    intro: ['Tijdens de deployfase ondersteunt AI met:'],
    items: ['het schrijven van Infrastructure as Code', 'het genereren van release notes'],
  },
]

export function Phases() {
  return (
    <Container className="pb-16 pt-6 lg:pb-24">
      <Eyebrow>Hoe het werkt</Eyebrow>
      <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
        AI in elke fase van softwareontwikkeling.
      </h2>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/75">
        Wanneer en hoe zetten we AI in bij de ontwikkeling van software? Hoe we met AI omgaan lees je in ons{' '}
        <a href={AI_POLICY_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline underline-offset-4">
          AI-beleid
        </a>
        .
      </p>

      {/* Native <details>: each phase opens to show the full text, no JS needed */}
      <ol className="relative mt-10">
        {/* Vertical timeline line behind the circles */}
        <span aria-hidden="true" className="absolute bottom-8 left-[9px] top-8 w-px bg-accent/40" />
        {phases.map((phase, index) => (
          <li key={phase.title} className="relative">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-start gap-5 py-5 sm:items-center [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="relative z-10 mt-1 h-5 w-5 shrink-0 rounded-full border-2 border-accent bg-background transition group-open:bg-accent sm:mt-0" />
                <span className="flex flex-1 flex-col gap-1 border-b border-foreground/10 pb-5 -mb-5 sm:flex-row sm:items-center sm:gap-8">
                  <span className="flex items-center gap-5 sm:w-64 sm:shrink-0">
                    <span className="w-8 text-xl font-semibold text-accent">{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-xl font-bold text-foreground">{phase.title}</span>
                  </span>
                  <span className="flex-1 pl-13 text-foreground/75 sm:pl-0">{phase.summary}</span>
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-1 h-5 w-5 shrink-0 text-foreground/60 transition group-open:rotate-90 sm:mt-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </summary>
              <div className="pb-6 pl-10 pt-4 sm:pl-[19.5rem]">
                {phase.intro.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="mt-3 max-w-2xl leading-relaxed text-foreground/80 first:mt-0">
                    {paragraph}
                  </p>
                ))}
                {phase.items ? (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-foreground/80 marker:text-accent">
                    {phase.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </Container>
  )
}
