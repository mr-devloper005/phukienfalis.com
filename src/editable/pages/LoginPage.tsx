import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, KeyRound } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalLoginForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { SITE_CONFIG } from '@/lib/site-config'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/login', title: 'Login', description: pagesContent.auth.login.metadataDescription })
}

export default function LoginPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto grid min-h-[calc(100svh-82px)] max-w-[var(--editable-container)] lg:grid-cols-2">
          <div className="relative isolate hidden overflow-hidden bg-[#222831] p-12 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute -left-36 top-1/4 h-96 w-96 rounded-full border border-white/10" />
            <div className="absolute -left-12 top-1/3 h-96 w-96 rounded-full border border-[var(--slot4-accent)]/25" />
            <p className="relative text-[9px] uppercase tracking-[0.34em] text-white/45">Private access · {SITE_CONFIG.name}</p>
            <div className="relative max-w-xl">
              <KeyRound className="h-7 w-7 text-[var(--slot4-accent)]" />
              <p className="editable-display mt-7 text-5xl leading-[1.02] xl:text-6xl">Return to the ideas you saved and the work you began.</p>
            </div>
            <p className="relative text-[9px] uppercase tracking-[0.24em] text-white/35">A considered space for independent business</p>
          </div>
          <div className="flex items-center px-5 py-16 sm:px-10 lg:px-16 xl:px-24">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]">{pagesContent.auth.login.badge}</p>
              <h1 className="editable-display mt-5 text-5xl font-normal leading-[.98] sm:text-6xl">{pagesContent.auth.login.title}</h1>
              <p className="mt-6 max-w-md text-sm leading-7 text-[var(--slot4-muted-text)]">{pagesContent.auth.login.description}</p>
              <div className="mt-10 border-t border-[var(--editable-border)] pt-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em]">{pagesContent.auth.login.formTitle}</p>
                <EditableLocalLoginForm />
              </div>
              <p className="mt-7 border-t border-[var(--editable-border)] pt-6 text-sm text-[var(--slot4-muted-text)]">New here? <Link href="/signup" className="inline-flex items-center gap-1.5 font-semibold text-[var(--slot4-page-text)] hover:text-[var(--slot4-accent)]">{pagesContent.auth.login.createCta}<ArrowRight className="h-3.5 w-3.5" /></Link></p>
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
