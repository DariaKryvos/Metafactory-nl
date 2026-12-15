import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

import { SHOW_BLOGS } from '@/components/features'

import { BlogCta } from '@/components/blog-cta'
import { CategoryTabs, FeaturedPost, PostGrid } from '@/components/blog-overview'
import { PageHero } from '@/components/page-hero'
import { getBlogPosts } from '@/sanity/lib/data'

export const metadata: Metadata = {
  title: 'Blogs | MetaFactory',
  description: 'Kennis, inzichten en praktijkervaring over software engineering, AI en moderne softwareontwikkeling.',
}

// How many of the latest articles are shown below the featured post
const LATEST_COUNT = 6

// /blogs — posts come from Sanity (Blog → Posts). The newest post is the
// featured one; below it the latest articles, optionally filtered by
// ?categorie=<slug>. Single page, no pagination. Hero and closing banner
// text is fixed for now.
export default function BlogsPage(props: PageProps<'/blogs'>) {
  // Blogs are switched off for now (components/features.ts)
  if (!SHOW_BLOGS) notFound()

  return (
    <>
      <PageHero
        eyebrow="Blogs"
        heading="Kennis, inzichten en"
        highlight="praktijkervaring."
        text="Diepgaande artikelen over software engineering, AI en moderne software-ontwikkeling, geschreven door onze experts."
        image={{ src: '/images/blog-hero.jpg', alt: 'Developers van MetaFactory aan het werk' }}
        imagePosition="60% 40%"
        tall
      />

      {/* Reading searchParams is request-time data, so it must sit inside Suspense */}
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <BlogOverview searchParams={props.searchParams} />
      </Suspense>

      <BlogCta />
    </>
  )
}

async function BlogOverview({ searchParams }: Pick<PageProps<'/blogs'>, 'searchParams'>) {
  const { categorie } = await searchParams
  const category = typeof categorie === 'string' ? categorie : null

  const posts = await getBlogPosts()
  if (posts.length === 0) {
    return (
      <p className="mx-auto max-w-6xl px-4 py-16 text-foreground/70 sm:px-6">
        Nog geen blogs. Publiceer een post in de Studio.
      </p>
    )
  }

  const [featured, ...rest] = posts

  // Category tabs: every category used by at least one post, A–Z
  const categories = [
    ...new Map(rest.flatMap((p) => p.categories ?? []).map((c) => [c.slug, c])).values(),
  ].sort((a, b) => a.title.localeCompare(b.title))

  const filtered = category ? rest.filter((p) => p.categories?.some((c) => c.slug === category)) : rest

  const latest = filtered.slice(0, LATEST_COUNT)

  return (
    <>
      <FeaturedPost post={featured} />

      <section className="mx-auto w-full max-w-[1360px] px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20 2xl:max-w-[min(94vw,2200px)]">
        <CategoryTabs categories={categories} active={category} />
        <div className="mt-10">
          <PostGrid posts={latest} />
        </div>
      </section>
    </>
  )
}
