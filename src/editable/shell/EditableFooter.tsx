'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const tasks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile')
  const { session, logout } = useEditableLocalAuthSession()
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[var(--slot4-accent)]/10 blur-3xl" />
      <div className="mx-auto max-w-[var(--editable-container)] px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.5fr_0.75fr_0.75fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/5"><img src="/favicon.png" alt="" className="h-9 w-9 object-contain" /></span>
              <span><span className="block text-[9px] uppercase tracking-[0.34em] text-[var(--slot4-accent)]">The journal</span><span className="editable-display mt-2 block text-3xl leading-none sm:text-4xl">{SITE_CONFIG.name}</span></span>
            </Link>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/55">{globalContent.footer?.description || SITE_CONFIG.description}</p>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.28em] text-white/40">Collections</h3>
            <div className="mt-5 grid gap-3">
              {tasks.map((task) => <Link key={task.key} href={task.route} className="group inline-flex items-center justify-between border-b border-white/10 pb-3 text-sm text-white/75 transition hover:text-[var(--slot4-accent)]">{task.label}<ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>)}
            </div>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.28em] text-white/40">Information</h3>
            <div className="mt-5 grid gap-3 text-sm text-white/70">
              <Link href="/about" className="hover:text-[var(--slot4-accent)]">About</Link>
              <Link href="/contact" className="hover:text-[var(--slot4-accent)]">Contact</Link>
              <Link href={session ? '/create' : '/signup'} className="hover:text-[var(--slot4-accent)]">{session ? 'Create' : 'Join'}</Link>
              {session ? <button type="button" onClick={logout} className="text-left hover:text-[var(--slot4-accent)]">Logout</button> : null}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[10px] uppercase tracking-[0.18em] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>Curated for thoughtful business owners</p>
        </div>
      </div>
    </footer>
  )
}
