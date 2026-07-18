import Link from 'next/link'
import { ArrowRight, Bookmark, ChevronRight, Plus, Search, Send } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { getEditableCategory, getEditableExcerpt, getEditablePostImage, postHref } from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const frame = 'mx-auto w-full max-w-[var(--editable-container)] px-5 sm:px-8 lg:px-10'

function dedupe(posts: SitePost[]) {
  const seen = new Set<string>()
  return posts.filter((post) => {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function poolOf(posts: SitePost[], timeSections: HomeTimeSection[]) {
  return dedupe([...posts, ...timeSections.flatMap((section) => section.posts)])
}

function safeTitle(post?: SitePost) {
  return post?.title?.trim() || 'A considered perspective'
}

function Visual({ post, className = '' }: { post?: SitePost; className?: string }) {
  return <img src={getEditablePostImage(post)} alt={safeTitle(post)} className={`h-full w-full object-cover ${className}`} loading={post ? 'lazy' : 'eager'} />
}

export function EditableHomeHero({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolOf(posts, timeSections)
  const featured = pool[0]
  const title = safeTitle(featured)
  const excerpt = getEditableExcerpt(featured, 150) || 'Discover thoughtful people, useful resources and fresh perspectives created for modern business.'

  return (
    <section className="relative isolate min-h-[calc(100svh-72px)] overflow-hidden bg-[#222831] text-white sm:min-h-[calc(100svh-82px)]">
      <div className="absolute inset-0"><Visual post={featured} className="scale-[1.01] opacity-75" /></div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,25,32,.22)_0%,rgba(20,25,32,.16)_35%,rgba(20,25,32,.82)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,25,32,.38),transparent_40%,rgba(20,25,32,.12))]" />

      <div className={`relative flex min-h-[calc(100svh-72px)] flex-col justify-end pb-8 pt-24 sm:min-h-[calc(100svh-82px)] sm:pb-10 ${frame}`}>
        <div className="mx-auto flex max-w-5xl flex-1 flex-col items-center justify-center text-center">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.38em] text-white/65">The edit · {getEditableCategory(featured)}</p>
          <h1 className="editable-display text-balance text-[clamp(3.4rem,8vw,8.5rem)] font-normal leading-[0.88] tracking-[-0.055em]">{title}</h1>
          <p className="mt-7 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">{excerpt}</p>
          {featured ? <Link href={postHref(primaryTask, featured, primaryRoute)} className="mt-8 inline-flex items-center gap-3 border-b border-white/60 pb-2 text-[10px] font-semibold uppercase tracking-[0.24em] transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]">Enter the story <ArrowRight className="h-3.5 w-3.5" /></Link> : null}
        </div>

        <div className="grid items-end gap-5 sm:grid-cols-[1fr_auto_1fr]">
          <p className="hidden text-[9px] uppercase tracking-[0.18em] text-white/45 sm:block">Curated for independent minds</p>
          <form action="/search" className="flex w-full items-center rounded-full border border-white/20 bg-[#11161d]/75 p-1.5 shadow-2xl backdrop-blur-xl sm:w-[430px]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10"><Plus className="h-4 w-4" /></span>
            <input name="q" aria-label="Search" placeholder="What would you like to discover?" className="min-w-0 flex-1 bg-transparent px-3 text-xs text-white outline-none placeholder:text-white/45" />
            <button aria-label="Submit search" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#222831] transition hover:bg-[var(--slot4-accent)] hover:text-white"><ArrowRight className="h-4 w-4" /></button>
          </form>
          <p className="hidden text-right text-[9px] uppercase tracking-[0.18em] text-white/45 sm:block">Scroll to explore · 01</p>
        </div>
      </div>
    </section>
  )
}

export function EditableStoryRail({ primaryRoute }: HomeSectionProps) {
  const tasks = SITE_CONFIG.tasks.filter((task) => task.enabled)
  return (
    <section className="border-b border-[var(--editable-border)] bg-[var(--slot4-cream)]">
      <div className={`flex flex-col gap-7 py-9 sm:flex-row sm:items-center sm:justify-between ${frame}`}>
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]">Browse the collection</p>
          <p className="editable-display mt-2 text-2xl">Ideas worth returning to.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {tasks.map((task, index) => <Link key={task.key} href={task.route} className={`rounded-full border px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition ${index === 0 ? 'border-[#222831] bg-[#222831] text-white hover:bg-[var(--slot4-accent)] hover:border-[var(--slot4-accent)]' : 'border-[var(--editable-border)] hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]'}`}>{task.label}</Link>)}
          <Link href={primaryRoute} aria-label="View all" className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--editable-border)] transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]"><ChevronRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  )
}

function LeadTile({ post, href }: { post: SitePost; href: string }) {
  return (
    <Link href={href} className="group relative min-h-[560px] overflow-hidden bg-[#393E46] text-white lg:min-h-[760px]">
      <Visual post={post} className="transition duration-1000 group-hover:scale-[1.035]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
        <p className="text-[9px] uppercase tracking-[0.28em] text-white/60">Featured perspective</p>
        <h3 className="editable-display mt-3 max-w-2xl text-4xl leading-[1.02] sm:text-6xl">{safeTitle(post)}</h3>
        <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">{getEditableExcerpt(post, 150)}</p>
      </div>
    </Link>
  )
}

function PortraitTile({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className="group grid min-h-[270px] grid-cols-[42%_1fr] overflow-hidden border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] sm:min-h-[330px]">
      <div className="overflow-hidden"><Visual post={post} className="transition duration-700 group-hover:scale-105" /></div>
      <div className="flex flex-col justify-between p-5 sm:p-7">
        <span className="text-[9px] uppercase tracking-[0.26em] text-[var(--slot4-accent)]">0{index + 1} · {getEditableCategory(post)}</span>
        <div>
          <h3 className="editable-display text-2xl leading-tight sm:text-3xl">{safeTitle(post)}</h3>
          <p className="mt-3 line-clamp-3 text-xs leading-6 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, 120)}</p>
        </div>
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </div>
    </Link>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = poolOf(posts, timeSections).slice(1, 7)
  if (!pool.length) return null
  return (
    <section className="bg-[var(--slot4-page-bg)]">
      <div className={`${frame} py-16 sm:py-24`}>
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]">The latest edition</p><h2 className="editable-display mt-3 max-w-3xl text-4xl leading-[1.02] sm:text-6xl">Perspectives for a more considered way of working.</h2></div>
          <p className="max-w-sm text-sm leading-7 text-[var(--slot4-muted-text)]">A selective reading list for owners, makers and independent thinkers shaping what comes next.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
          <LeadTile post={pool[0]} href={postHref(primaryTask, pool[0], primaryRoute)} />
          <div className="grid gap-4">{pool.slice(1, 3).map((post, index) => <PortraitTile key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} index={index + 1} />)}</div>
        </div>
      </div>
    </section>
  )
}

function ImageFirstCard({ post, href, index }: { post: SitePost; href: string; index: number }) {
  return (
    <Link href={href} className={`group block ${index % 3 === 1 ? 'sm:translate-y-12' : ''}`}>
      <div className={`overflow-hidden bg-[var(--slot4-media-bg)] ${index % 3 === 0 ? 'aspect-[4/5]' : index % 3 === 1 ? 'aspect-square' : 'aspect-[3/4]'}`}><Visual post={post} className="transition duration-1000 group-hover:scale-[1.04]" /></div>
      <div className="flex items-start justify-between gap-5 border-b border-[var(--editable-border)] py-5">
        <div><p className="text-[9px] uppercase tracking-[0.25em] text-[var(--slot4-accent)]">{getEditableCategory(post)}</p><h3 className="editable-display mt-2 text-2xl leading-tight">{safeTitle(post)}</h3></div>
        <span className="mt-1 text-xs text-[var(--slot4-muted-text)]">0{index + 1}</span>
      </div>
    </Link>
  )
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const items = poolOf(posts, timeSections).slice(4, 10)
  if (!items.length) return null
  return (
    <section className="overflow-hidden bg-[var(--slot4-surface-bg)]">
      <div className={`${frame} py-16 sm:py-24`}>
        <div className="flex items-end justify-between gap-5 border-b border-[var(--editable-border)] pb-7">
          <div><p className="text-[9px] uppercase tracking-[0.32em] text-[var(--slot4-accent)]">Selected stories</p><h2 className="editable-display mt-2 text-4xl sm:text-5xl">The discovery edit</h2></div>
          <Link href={primaryRoute} className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.2em] sm:flex">View the archive <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{items.map((post, index) => <ImageFirstCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} index={index} />)}</div>
      </div>
    </section>
  )
}

export function EditableHomeCta() {
  return (
    <section className="relative overflow-hidden bg-[#222831] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(0,173,181,.28),transparent_52%)]" />
      <div className={`relative flex flex-col items-center py-20 text-center sm:py-28 ${frame}`}>
        <Bookmark className="h-6 w-6 text-[var(--slot4-accent)]" />
        <p className="mt-6 text-[9px] uppercase tracking-[0.34em] text-white/45">Keep something meaningful close</p>
        <h2 className="editable-display mt-5 max-w-4xl text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">Share a useful idea with a community built to notice.</h2>
        <p className="mt-6 max-w-xl text-sm leading-7 text-white/55">Publish a resource, introduce your profile, or simply explore the collection at your own pace.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/create" className="inline-flex items-center gap-2 rounded-full bg-[var(--slot4-accent)] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] transition hover:bg-white hover:text-[#222831]">Share something <Send className="h-3.5 w-3.5" /></Link>
          <Link href="/search" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] transition hover:border-white"><Search className="h-3.5 w-3.5" /> Browse all</Link>
        </div>
      </div>
    </section>
  )
}
