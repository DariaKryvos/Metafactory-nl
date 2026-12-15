import Image from 'next/image'

// Strip of client logos that scrolls horizontally, in a loop.
// Logo files live in /public/logos/clients: official files from Wikimedia
// Commons or the client's own website. `tone` makes coloured logos match the
// dark ones (brightness-0 turns a logo fully dark). The Rijksoverheid logo
// (Financiën) keeps its blue ribbon.
// Dark mode: every logo is inverted so it shows light on the dark band;
// logos without a tone also get hue-rotate-180, which brings the blue of the
// ribbons and NATO back after the inversion.
// width/height are the SVG's own proportions. `size` is the height on screen
// (the width follows), tuned per logo so they look equally big.
const clients: { name: string; src: string; width: number; height: number; size: string; tone?: string }[] = [
  { name: 'Mazda', src: '/logos/clients/mazda-dark.svg', width: 2490, height: 601, size: 'h-9' },
  { name: 'NATO', src: '/logos/clients/nato-dark.svg', width: 259, height: 129, size: 'h-16' },
  { name: 'Ministerie van Financiën', src: '/logos/clients/financien.png', width: 612, height: 227, size: 'h-20' },
  { name: 'Eneco', src: '/logos/clients/eneco.svg', width: 152, height: 66, size: 'h-12', tone: 'brightness-0' },
  { name: 'Fairwise', src: '/logos/clients/fairwise.png', width: 200, height: 85, size: 'h-12', tone: 'brightness-0' },
  { name: 'Stellantis', src: '/logos/clients/stellantis.svg', width: 1180, height: 250, size: 'h-8', tone: 'brightness-0' },
  { name: 'Hukx', src: '/logos/clients/hukx.svg', width: 329, height: 67, size: 'h-7', tone: 'brightness-0' },
  { name: 'Verosol', src: '/logos/clients/verosol.png', width: 218, height: 48, size: 'h-6', tone: 'brightness-0' },
  { name: 'Keysight', src: '/logos/clients/keysight.svg', width: 441, height: 110, size: 'h-9', tone: 'brightness-0' },
]

// One "row" repeats the logos a few times so it is wider than the screen.
// Two identical rows sit side by side; the track moves left by exactly one
// row (-50%) and then restarts, which looks like an endless loop.
const row = Array.from({ length: 2 }, () => clients).flat()

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-24 pr-24">
      {row.map((client, index) => (
        <li key={`${client.name}-${index}`} className={`flex items-center ${client.size}`}>
          {/* SVGs stay sharp at any size, so no image optimisation needed */}
          <Image
            src={client.src}
            alt={hidden ? '' : client.name}
            width={client.width}
            height={client.height}
            unoptimized
            className={`h-full w-auto opacity-80 transition hover:opacity-100 dark:invert ${client.tone ?? 'dark:hue-rotate-180'}`}
          />
        </li>
      ))}
    </ul>
  )
}

export function ClientLogos() {
  return (
    // Full-width light grey band with the running logos
    <section aria-label="Klanten" className="w-full bg-surface">
      <div className="mx-auto w-full max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 2xl:max-w-[min(94vw,2200px)]">
        {/* The mask fades the logos out at the left and right edges.
            Hovering pauses the movement; motion-reduce turns it off. */}
        <div className="min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
            <Row />
            <Row hidden />
          </div>
        </div>
      </div>
    </section>
  )
}
