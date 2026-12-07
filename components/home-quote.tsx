import { Newsreader } from 'next/font/google'

// Elegant serif just for the quote; the rest of the site uses Inter.
const serif = Newsreader({ subsets: ['latin'], weight: ['300', '400'] })

// Light section with a large quote from the CEO.
// The text is set here for now; it can move to Sanity later.
export function HomeQuote() {
  return (
    <section className="relative isolate overflow-hidden bg-[#eef3f6] text-[#0b1736]">
      {/* Soft blue glow in the top-left corner */}
      <div
        aria-hidden="true"
        className="absolute -left-40 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(84,180,189,0.18),transparent_65%)]"
      />

      <figure className="mx-auto w-full max-w-[1360px] px-4 py-24 sm:px-6 lg:px-8 lg:py-32 2xl:max-w-[min(94vw,2200px)]">
        {/* Decorative opening quote mark */}
        <span aria-hidden="true" className={`${serif.className} block text-7xl leading-none text-[#a9b6d3]`}>
          &ldquo;
        </span>

        <blockquote className="mt-8">
          <p className={`${serif.className} max-w-5xl text-4xl font-light leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl`}>
            &ldquo;De AI-revolutie doe je niet alleen; dat gaat veel te hard. Bij MetaFactory omarmen we
            AI samen, als één bedrijf.&rdquo;
          </p>
        </blockquote>

        <figcaption className="mt-10 text-lg">
          <span className="font-semibold">Koen Aerts</span>
          <span className="text-slate-600">, CEO MetaFactory</span>
        </figcaption>
      </figure>
    </section>
  )
}
