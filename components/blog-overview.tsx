import Image from 'next/image'
import Link from 'next/link'

import type { BlogPost } from '@/sanity/lib/types'
import { CodeIcon, LayersIcon, PeopleIcon, RocketIcon } from './icons'

// Building blocks of the /blogs overview: featured post, category tabs
// and card grid. Content comes from BLOG_POSTS_QUERY.

export type BlogCategoryTab = { title: string; slug: string }

// ── Small helpers ───────────────────────────────────────────────────────

function formatDate(iso: string | null) {
  if (!iso) return null
  return new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'short', year: 'numeric' })
    .format(new Date(iso))
    .replace('.', '')
}

function readingTime(minutes: number | null) {
  return `${Math.max(1, minutes ?? 1)} min lezen`
}

function blogHref(category: string | null) {
  return category ? `/blogs?categorie=${encodeURIComponent(category)}` : '/blogs'
}

// Icon per category slug; unknown categories get the layers icon.
const categoryIcons: Record<string, typeof CodeIcon> = {
  'high-performance-code-lab': RocketIcon,
  'maatwerk-software': LayersIcon,
  metaprogrammeren: CodeIcon,
  'over-ons': PeopleIcon,
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.7}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" strokeLinecap="round" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.7}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" strokeLinecap="round" />
    </svg>
  )
}

export function PostMeta({ post }: { post: BlogPost }) {
  const date = formatDate(post.publishedAt)
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[13px] text-foreground/70">
      {date ? (
        <span className="inline-flex items-center gap-2">
          <CalendarIcon />
          <time dateTime={post.publishedAt ?? undefined}>{date}</time>
        </span>
      ) : null}
      <span className="inline-flex items-center gap-2">
        <ClockIcon />
        {readingTime(post.minutes)}
      </span>
    </div>
  )
}

// Cover photo, or a teal panel with the logo mark for posts without one.
function Cover({ post, sizes, priority }: { post: BlogPost; sizes: string; priority?: boolean }) {
  if (post.coverImage?.url) {
    return (
      <Image
        src={post.coverImage.url}
        alt={post.coverImage.alt ?? ''}
        fill
        sizes={sizes}
        fetchPriority={priority ? 'high' : undefined}
        className="object-cover transition duration-500 group-hover:scale-105"
      />
    )
  }
  return (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#0e1726] to-[#0f4f55]">
      <Image src="/logos/metafactory-mark-white.png" alt="" width={72} height={72} className="opacity-80" />
    </div>
  )
}

// ── Featured post ───────────────────────────────────────────────────────

export function FeaturedPost({ post }: { post: BlogPost }) {
  const initials = post.author?.name
    .split(' ')
    .map((part) => part[0])
    .filter((c) => c && c === c.toUpperCase())
    .slice(0, 2)
    .join('')

  return (
    <section className="mx-auto w-full max-w-[1360px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16 2xl:max-w-[min(94vw,2200px)]">
      <article className="group relative grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-foreground/5">
          <Cover post={post} sizes="(min-width: 1024px) 50vw, 100vw" priority />
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Featured</p>
          <h2 className="mt-3 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-4xl">
            <Link href={`/blogs/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {post.title}
            </Link>
          </h2>
          {post.excerpt ? <p className="mt-4 max-w-xl leading-relaxed text-foreground/75">{post.excerpt}</p> : null}

          <div className="mt-8 flex flex-wrap items-center gap-6">
            {post.author ? (
              <div className="flex items-center gap-3 sm:border-r sm:border-foreground/15 sm:pr-6">
                {post.author.photoUrl ? (
                  <Image
                    src={post.author.photoUrl}
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                ) : (
                  <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-accent/15 text-sm font-bold text-accent">
                    {initials}
                  </span>
                )}
                <div className="text-sm">
                  <p className="font-semibold text-foreground">{post.author.name}</p>
                  <p className="text-foreground/60">MetaFactory</p>
                </div>
              </div>
            ) : null}
            <PostMeta post={post} />
            <span
              aria-hidden="true"
              className="ml-auto grid h-12 w-12 place-items-center rounded-full bg-accent/15 text-xl text-foreground transition group-hover:bg-accent group-hover:text-white"
            >
              →
            </span>
          </div>
        </div>
      </article>
    </section>
  )
}

// ── Category tabs ───────────────────────────────────────────────────────

export function CategoryTabs({ categories, active }: { categories: BlogCategoryTab[]; active: string | null }) {
  const tabClass = (isActive: boolean) =>
    `inline-flex items-center gap-2 whitespace-nowrap rounded-md border px-4 py-2.5 text-sm font-medium transition ${
      isActive
        ? 'border-accent bg-accent/10 text-foreground'
        : 'border-foreground/15 bg-white text-foreground hover:border-accent'
    }`

  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <h2 className="text-2xl font-bold tracking-tight text-foreground">Ontdek artikelen per thema</h2>
      <nav aria-label="Thema's" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <ul className="flex gap-3">
          <li>
            <Link href={blogHref(null)} aria-current={!active ? 'page' : undefined} className={tabClass(!active)}>
              Alle artikelen
            </Link>
          </li>
          {categories.map((category) => {
            const Icon = categoryIcons[category.slug] ?? LayersIcon
            const isActive = active === category.slug
            return (
              <li key={category.slug}>
                <Link
                  href={blogHref(category.slug)}
                  aria-current={isActive ? 'page' : undefined}
                  className={tabClass(isActive)}
                >
                  <Icon className="h-4 w-4 text-accent" />
                  {category.title}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

// ── Card grid ───────────────────────────────────────────────────────────

export function PostGrid({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return <p className="py-12 text-foreground/70">Geen artikelen gevonden in dit thema.</p>
  }

  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post._id}>
          <article className="group relative flex h-full flex-col">
            {/* 2:1 matches the original metafactory.nl cover graphics, which often contain text */}
            <div className="relative aspect-[2/1] overflow-hidden rounded-md bg-foreground/5">
              <Cover post={post} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            </div>
            {post.categories?.[0] ? (
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                {post.categories[0].title}
              </p>
            ) : null}
            <h3 className="mt-2 text-lg font-bold leading-snug text-foreground">
              <Link
                href={`/blogs/${post.slug}`}
                className="after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
              >
                {post.title}
              </Link>
            </h3>
            <div className="mt-auto flex items-center justify-between gap-4 pt-4">
              <PostMeta post={post} />
              <span aria-hidden="true" className="text-lg transition group-hover:translate-x-1 group-hover:text-accent">
                →
              </span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  )
}
