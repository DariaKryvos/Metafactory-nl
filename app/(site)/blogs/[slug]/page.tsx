import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { BlogCta } from '@/components/blog-cta'
import { PostGrid, PostMeta } from '@/components/blog-overview'
import { SHOW_BLOGS } from '@/components/features'
import { RichText } from '@/components/rich-text'
import { getPost, getPostSlugs } from '@/sanity/lib/data'

// Prerender every published post. New posts published later are rendered
// on their first request.
export async function generateStaticParams() {
  const slugs = await getPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<'/blogs/[slug]'>): Promise<Metadata> {
  const post = await getPost((await params).slug)
  if (!post) return {}
  return {
    title: `${post.title} | MetaFactory`,
    description: post.excerpt ?? undefined,
    openGraph: post.coverImage?.url ? { images: [post.coverImage.url] } : undefined,
  }
}

// /blogs/[slug] — one article from Sanity (Blog → Posts).
export default async function BlogPostPage({ params }: PageProps<'/blogs/[slug]'>) {
  const post = await getPost((await params).slug)
  if (!post || !SHOW_BLOGS) notFound()

  const category = post.categories?.[0]

  return (
    <>
      <article>
        <header className="mx-auto w-full max-w-3xl px-4 pt-12 sm:px-6 lg:pt-16">
          <Link href="/blogs" className="text-sm font-medium text-foreground/70 hover:text-accent">
            ← Alle blogs
          </Link>
          {category ? (
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-accent">
              <Link href={`/blogs?categorie=${category.slug}`} className="hover:underline">
                {category.title}
              </Link>
            </p>
          ) : null}
          <h1 className="mt-3 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {post.author ? (
              <p className="text-sm font-semibold text-foreground">{post.author.name}</p>
            ) : null}
            <PostMeta post={post} />
          </div>
        </header>

        {post.coverImage?.url ? (
          <div className="mx-auto mt-10 w-full max-w-5xl px-4 sm:px-6">
            <div className="relative aspect-[2/1] overflow-hidden rounded-md bg-foreground/5">
              <Image
                src={post.coverImage.url}
                alt={post.coverImage.alt ?? ''}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                fetchPriority="high"
                className="object-cover"
              />
            </div>
          </div>
        ) : null}

        <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
          <RichText value={post.body} />
        </div>
      </article>

      {post.related.length ? (
        <section className="border-t border-foreground/10">
          <div className="mx-auto w-full max-w-[1360px] px-4 py-16 sm:px-6 lg:px-8 2xl:max-w-[min(94vw,2200px)]">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Meer artikelen</h2>
              <Link href="/blogs" className="font-semibold text-foreground hover:text-accent">
                Alle blogs →
              </Link>
            </div>
            <PostGrid posts={post.related} />
          </div>
        </section>
      ) : null}

      <BlogCta />
    </>
  )
}
