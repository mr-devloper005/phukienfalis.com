import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, UserPlus } from 'lucide-react'
import { buildPageMetadata } from '@/lib/seo'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableLocalSignupForm } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'
import { SITE_CONFIG } from '@/lib/site-config'

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({ path: '/signup', title: 'Sign up', description: pagesContent.auth.signup.metadataDescription })
}

export default function SignupPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto grid min-h-[calc(100svh-82px)] max-w-[var(--editable-container)] lg:grid-cols-2">
          <div className="flex items-center px-5 py-16 sm:px-10 lg:px-16 xl:px-24">
            <div className="mx-auto w-full max-w-lg">
              <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]">{pagesContent.auth.signup.badge}</p>
              <h1 className="editable-display mt-5 text-5xl font-normal leading-[.98] sm:text-6xl">{pagesContent.auth.signup.title}</h1>
              <p className="mt-6 max-w-md text-sm leading-7 text-[var(--slot4-muted-text)]">{pagesContent.auth.signup.description}</p>
              <div className="mt-10 border-t border-[var(--editable-border)] pt-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em]">{pagesContent.auth.signup.formTitle}</p>
                <EditableLocalSignupForm />
              </div>
              <p className="mt-7 border-t border-[var(--editable-border)] pt-6 text-sm text-[var(--slot4-muted-text)]">Already have an account? <Link href="/login" className="inline-flex items-center gap-1.5 font-semibold text-[var(--slot4-page-text)] hover:text-[var(--slot4-accent)]">{pagesContent.auth.signup.loginCta}<ArrowRight className="h-3.5 w-3.5" /></Link></p>
            </div>
          </div>
          <div className="relative isolate hidden overflow-hidden bg-[#393E46] p-12 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute -right-36 top-1/4 h-[30rem] w-[30rem] rounded-full border border-white/10" />
            <div className="absolute -right-10 top-1/3 h-[30rem] w-[30rem] rounded-full border border-[var(--slot4-accent)]/30" />
            <p className="relative text-[9px] uppercase tracking-[0.34em] text-white/45">Join the journal · {SITE_CONFIG.name}</p>
            <div className="relative max-w-xl">
              <UserPlus className="h-7 w-7 text-[var(--slot4-accent)]" />
              <p className="editable-display mt-7 text-5xl leading-[1.02] xl:text-6xl">Build a quieter, more useful collection of business ideas.</p>
            </div>
            <p className="relative text-[9px] uppercase tracking-[0.24em] text-white/35">Profiles · Resources · Perspectives</p>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
