import Image from 'next/image'

// Strip of client logos that scrolls horizontally, in a loop.
// Logo files live in /public/logos/clients: official SVGs from Wikimedia
// Commons, dark versions for the light background (white versions also in the folder).
// width/height are the SVG's own proportions. `size` is the height on screen
// (the width follows), tuned per logo so they look equally big.
const clients = [
  { name: 'Mazda', src: '/logos/clients/mazda-dark.svg', width: 2490, height: 601, size: 'h-9' },
  { name: 'Ministerie van Defensie', src: '/logos/clients/defensie-dark.svg', width: 186, height: 77, size: 'h-20' },
  { name: 'NATO', src: '/logos/clients/nato-dark.svg', width: 259, height: 129, size: 'h-16' },
]

// One "row" repeats the logos a few times so it is wider than the screen.
// Two identical rows sit side by side; the track moves left by exactly one
// row (-50%) and then restarts, which looks like an endless loop.
const row = Array.from({ length: 4 }, () => clients).flat()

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
            className="h-full w-auto opacity-80 transition hover:opacity-100"
          />
        </li>
      ))}
    </ul>
  )
}

export function ClientLogos({ label = 'Vertrouwd door toonaangevende organisaties' }: { label?: string | null }) {
  return (
    // Full-width light grey band: label on the left, running logos on the right
    <section aria-label="Klanten" className="w-full bg-[#eef1f3]">
      <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:gap-12 lg:px-8 2xl:max-w-[min(94vw,2200px)]">
        <p className="shrink-0 text-xl font-bold leading-snug tracking-tight text-foreground lg:w-56 lg:border-r lg:border-foreground/15 lg:py-2 lg:pr-10">
          {label ?? 'Vertrouwd door toonaangevende organisaties'}
        </p>

        {/* The mask fades the logos out at the left and right edges.
            Hovering pauses the movement; motion-reduce turns it off. */}
        <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
            <Row />
            <Row hidden />
          </div>
        </div>
      </div>
    </section>
  )
}
