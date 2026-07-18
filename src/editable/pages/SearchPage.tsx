import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Filter, Search } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { fetchSiteFeed } from '@/lib/site-connector'
import { getPostTaskKey } from '@/lib/task-data'
import { getMockPostsForTask } from '@/lib/mock-posts'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import type { SitePost } from '@/lib/site-connector'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { toPlainText } from '@/editable/cards/PostCards'
import { pagesContent } from '@/editable/content/pages.content'

export const revalidate = 3

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/search', title: pagesContent.search.metadata.title, description: pagesContent.search.metadata.description })
}

const stripHtml = (value: string) => value.replace(/<[^>]*>/g, ' ')
const compactText = (value: unknown) => typeof value === 'string' ? stripHtml(value).replace(/\s+/g, ' ').trim().toLowerCase() : ''
const compactRaw = (value: unknown) => typeof value === 'string' ? value.trim() : ''
const getContent = (post: SitePost) => post.content && typeof post.content === 'object' ? post.content as Record<string, unknown> : {}
const getImage = (post: SitePost) => {
  const content = getContent(post)
  const media = Array.isArray(post.media) ? post.media.find((item) => typeof item?.url === 'string')?.url : ''
  const images = Array.isArray(content.images) ? content.images.find((item) => typeof item === 'string') as string | undefined : ''
  return media || compactRaw(content.featuredImage) || compactRaw(content.image) || compactRaw(content.thumbnail) || images || ''
}
const summaryOf = (post: SitePost) => {
  const content = getContent(post)
  return toPlainText((typeof post.summary === 'string' && post.summary) || compactRaw(content.description) || compactRaw(content.excerpt) || compactRaw(content.body) || '')
}

const matches = (post: SitePost, query: string, category: string, task: string) => {
  const content = getContent(post)
  const typeText = compactText(content.type)
  if (typeText === 'comment') return false
  const derivedTask = getPostTaskKey(post) || typeText
  if (task && derivedTask !== task) return false
  const categoryText = compactText(content.category)
  const tagsText = compactText(Array.isArray(post.tags) ? post.tags.join(' ') : '')
  if (category && !(categoryText || tagsText).includes(category)) return false
  if (!query) return true
  return [post.title, post.summary, content.description, content.body, content.excerpt, content.category, Array.isArray(post.tags) ? post.tags.join(' ') : ''].some((value) => compactText(value).includes(query))
}

function SearchResultCard({ post, index }: { post: SitePost; index: number }) {
  const task = getPostTaskKey(post) as TaskKey | null
  const taskRoute = SITE_CONFIG.tasks.find((item) => item.key === task)?.route
  const href = `${taskRoute || `/${task || 'article'}`}/${post.slug}`
  const image = getImage(post)
  const summary = summaryOf(post)
  const taskLabel = SITE_CONFIG.tasks.find((item) => item.key === task)?.label || 'Post'
  const strong = index % 5 === 0
  return (
    <Link href={href} className={`group block overflow-hidden border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(34,40,49,.12)] ${strong ? 'md:col-span-2' : ''}`}>
      {image ? <div className={`relative overflow-hidden bg-[#222831] ${strong ? 'aspect-[16/7]' : 'aspect-[16/10]'}`}><img src={image} alt="" className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.04]" /><div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" /><span className="absolute left-4 top-4 rounded-full bg-[#222831]/85 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">{taskLabel}</span></div> : null}
      <div className="p-6 sm:p-7">
        {!image ? <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--slot4-accent)]">{taskLabel}</span> : null}
        <h2 className="editable-display mt-4 line-clamp-3 text-3xl font-normal leading-[1.03]">{post.title}</h2>
        {summary ? <p className="mt-4 line-clamp-3 text-sm leading-7 text-[var(--slot4-muted-text)]">{summary}</p> : null}
        <span className="mt-6 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--slot4-muted-text)] transition group-hover:text-[var(--slot4-accent)]">Open result <ArrowRight className="h-4 w-4" /></span>
      </div>
    </Link>
  )
}

export default async function SearchPage({ searchParams }: { searchParams?: Promise<{ q?: string; category?: string; task?: string; master?: string }> }) {
  const resolved = (await searchParams) || {}
  const query = (resolved.q || '').trim()
  const normalized = query.toLowerCase()
  const category = (resolved.category || '').trim().toLowerCase()
  const task = (resolved.task || '').trim().toLowerCase()
  const useMaster = resolved.master !== '0'
  const feed = await fetchSiteFeed(useMaster ? 1000 : 300, useMaster ? { fresh: true, category: category || undefined, task: task || undefined } : undefined)
  const posts = feed?.posts?.length ? feed.posts : useMaster ? [] : SITE_CONFIG.tasks.filter((item) => item.enabled).flatMap((item) => getMockPostsForTask(item.key))
  const results = posts.filter((post) => matches(post, normalized, category, task)).slice(0, normalized ? 80 : 36)
  const enabledTasks = SITE_CONFIG.tasks.filter((item) => item.enabled)

  return (
    <EditableSiteShell>
      <main className="min-h-screen bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="border-b border-white/10 bg-[#222831] text-white">
          <div className="mx-auto grid max-w-[var(--editable-container)] md:grid-cols-[0.8fr_1.2fr]">
            <div className="p-7 sm:p-12 lg:p-16">
              <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]">{pagesContent.search.hero.badge}</p>
              <h1 className="editable-display mt-6 text-5xl font-normal leading-[.98] sm:text-7xl">Find the idea you were looking for.</h1>
              <p className="mt-6 max-w-xl text-sm leading-8 text-white/55">{pagesContent.search.hero.description}</p>
            </div>
            <form action="/search" className="border-t border-white/10 bg-white/[.04] p-7 sm:p-10 md:border-l md:border-t-0 lg:p-16">
              <input type="hidden" name="master" value="1" />
              <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.28em] text-white/40">Search the collection</p>
              <label className="flex items-center gap-3 border-b border-white/25 py-4 focus-within:border-[var(--slot4-accent)]"><Search className="h-5 w-5 text-[var(--slot4-accent)]" /><input name="q" defaultValue={query} placeholder={pagesContent.search.hero.placeholder} className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/30" /></label>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <label className="flex items-center gap-2 border border-white/15 px-4 py-3"><Filter className="h-4 w-4 text-white/40" /><input name="category" defaultValue={category} placeholder="Category" className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/30" /></label>
                <select name="task" defaultValue={task} className="border border-white/15 bg-[#222831] px-4 py-3 text-sm text-white outline-none"><option value="">All content types</option>{enabledTasks.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}</select>
              </div>
              <button className="mt-4 inline-flex h-12 w-full items-center justify-center bg-[var(--slot4-accent)] px-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-[#222831]" type="submit">Search</button>
            </form>
          </div>
        </section>

        <section className="mx-auto max-w-[var(--editable-container)] px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--editable-border)] pb-7">
            <div><p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[var(--slot4-accent)]">{results.length} results</p><h2 className="editable-display mt-2 text-4xl">{query ? `Results for “${query}”` : pagesContent.search.resultsTitle}</h2></div>
            <Link href="/sbm" className="inline-flex items-center gap-2 rounded-full border border-[var(--editable-border)] px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.18em] transition hover:border-[var(--slot4-accent)]">Browse latest <ArrowRight className="h-4 w-4" /></Link>
          </div>
          {results.length ? <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{results.map((post, index) => <SearchResultCard key={post.id || post.slug} post={post} index={index} />)}</div> : <div className="mt-8 border border-dashed border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-12 text-center"><Search className="mx-auto h-6 w-6 text-[var(--slot4-accent)]" /><p className="editable-display mt-5 text-3xl">No matching posts found.</p><p className="mt-3 text-sm text-[var(--slot4-muted-text)]">Try a different keyword, task type, or category.</p></div>}
        </section>
      </main>
    </EditableSiteShell>
  )
}
