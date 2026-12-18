// Thin-line icons used on the homepage. They take the current text colour,
// so set the colour with a text-* class on the icon or its parent.
type IconProps = { className?: string }

function Svg({ className = 'h-7 w-7', children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  )
}

export function LayersIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3 3 7.5 12 12l9-4.5z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </Svg>
  )
}

export function CodeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m8 7-5 5 5 5" />
      <path d="m16 7 5 5-5 5" />
      <path d="m13.5 4-3 16" />
    </Svg>
  )
}

export function PeopleIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="8" r="3" />
      <path d="M6.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="5" cy="9.5" r="2.2" />
      <path d="M1.5 18a4 4 0 0 1 5-3.4" />
      <circle cx="19" cy="9.5" r="2.2" />
      <path d="M22.5 18a4 4 0 0 0-5-3.4" />
    </Svg>
  )
}

export function CheckCircleIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.5 2.7 2.7L16 9.8" />
    </Svg>
  )
}

export function JavaIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 13h11v2.5a5.5 5.5 0 0 1-11 0z" />
      <path d="M16 14h1.5a2 2 0 0 1 0 4H15.5" />
      <path d="M4 22h14" />
      <path d="M9 10c-1-1.2 1-2 0-3.5S10 4 9.5 2.5" />
      <path d="M12.5 10c-1-1.2 1-2 0-3.5" />
    </Svg>
  )
}

export function ChipIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
    </Svg>
  )
}

export function SearchIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5.5 5.5" />
    </Svg>
  )
}

export function RocketIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M14 4c3-1.5 5.5-1.5 6-1 .5.5.5 3-1 6l-6.5 6.5-5-5z" />
      <path d="m7.5 10.5-3.5.5-2 2 4 1" />
      <path d="m13.5 16.5-.5 3.5-2 2-1-4" />
      <circle cx="15.5" cy="8.5" r="1.5" />
      <path d="M5 19c-.5-1.5.5-3.5 2-4" />
    </Svg>
  )
}

// Icon by the name chosen in Sanity (see ICONS in consultancyPage.ts).
// Plant with two leaves: growth (Werken bij reasons)
export function SproutIcon({ className }: IconProps) {
  return (
    <Svg className={className}>
      <path d="M12 20v-9" />
      <path d="M12 11C12 7 9 5 5 5c0 4 3 6 7 6Z" />
      <path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6Z" />
      <path d="M6 20h12" />
    </Svg>
  )
}

export function iconByName(name: string | null | undefined, className?: string) {
  switch (name) {
    case 'sprout': return <SproutIcon className={className} />
    case 'code': return <CodeIcon className={className} />
    case 'java': return <JavaIcon className={className} />
    case 'chip': return <ChipIcon className={className} />
    case 'layers': return <LayersIcon className={className} />
    case 'people': return <PeopleIcon className={className} />
    case 'search': return <SearchIcon className={className} />
    case 'rocket': return <RocketIcon className={className} />
    default: return null
  }
}

// Pick an icon from a card title; unknown titles get no icon.
export function iconForTitle(title: string, className?: string) {
  const t = title.toLowerCase()
  if (t.includes('consult')) return <LayersIcon className={className} />
  if (t.includes('cockpit')) return <CodeIcon className={className} />
  if (t.includes('werk')) return <PeopleIcon className={className} />
  return null
}
