import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

export default function AboutPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="relative overflow-hidden border-b border-[var(--editable-border)] bg-[#222831] text-white">
          <div className="absolute -right-32 -top-32 h-[34rem] w-[34rem] rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 h-[34rem] w-[34rem] rounded-full border border-[var(--slot4-accent)]/25" />
          <div className="relative mx-auto max-w-[var(--editable-container)] px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
            <p className="text-[9px] font-semibold uppercase tracking-[0.34em] text-[var(--slot4-accent)]">{pagesContent.about.badge}</p>
            <h1 className="editable-display mt-6 max-w-5xl text-balance text-5xl font-normal leading-[.94] sm:text-7xl lg:text-8xl">A journal for the people building what comes next.</h1>
            <p className="mt-8 max-w-2xl text-sm leading-8 text-white/55">{pagesContent.about.description}</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-[var(--editable-container)] border-x border-[var(--editable-border)] lg:grid-cols-[1.15fr_.85fr]">
          <article className="border-b border-[var(--editable-border)] p-6 sm:p-12 lg:border-b-0 lg:border-r lg:p-16">
            <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[var(--slot4-accent)]">Our point of view</p>
            <h2 className="editable-display mt-5 max-w-3xl text-4xl leading-[1.05] sm:text-6xl">Useful information should feel considered, connected, and easy to return to.</h2>
            <div className="mt-10 grid gap-6 border-t border-[var(--editable-border)] pt-8 text-sm leading-8 text-[var(--slot4-muted-text)] sm:grid-cols-2">
              {pagesContent.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>
          <aside className="bg-[var(--slot4-surface-bg)]">
            {pagesContent.about.values.map((value, index) => (
              <div key={value.title} className="group border-b border-[var(--editable-border)] p-7 transition last:border-b-0 hover:bg-[var(--slot4-accent-soft)] sm:p-10">
                <div className="flex items-start justify-between gap-5">
                  <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[var(--slot4-accent)]">0{index + 1}</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
                <h3 className="editable-display mt-8 text-3xl leading-tight">{value.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--slot4-muted-text)]">{value.description}</p>
              </div>
            ))}
          </aside>
        </section>

        <section className="bg-[var(--slot4-surface-bg)]">
          <div className="mx-auto flex max-w-[var(--editable-container)] flex-col gap-6 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <p className="editable-display max-w-3xl text-4xl leading-tight">Discover the latest collection from {SITE_CONFIG.name}.</p>
            <Link href="/sbm" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#222831] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[var(--slot4-accent)]">Explore resources <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
