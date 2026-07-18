'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bookmark, Menu, Plus, Search, UserRound, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const navItems = useMemo(
    () => SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'profile').map((task) => ({ label: task.label, href: task.route })),
    []
  )

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--editable-nav-bg)]/92 text-[var(--editable-nav-text)] backdrop-blur-2xl">
      <nav className="relative mx-auto flex h-[72px] w-full max-w-[var(--editable-container)] items-center justify-between px-4 sm:h-[82px] sm:px-7 lg:px-10">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="group inline-flex min-w-[72px] items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition group-hover:border-[var(--slot4-accent)] group-hover:bg-[var(--slot4-accent)]/10">
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </span>
          <span className="hidden sm:inline">Menu</span>
        </button>

        <Link href="/" className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center text-white">
          <img src="/favicon.png" alt="" className="mb-1 h-6 w-6 object-contain" />
          <span className="editable-display max-w-[48vw] truncate text-base leading-none sm:text-xl">{SITE_CONFIG.name}</span>
          <span className="mt-1 hidden text-[7px] uppercase tracking-[0.42em] text-white/55 sm:block">Business journal</span>
        </Link>

        <div className="flex min-w-[72px] items-center justify-end gap-1 text-white">
          <Link href="/search" aria-label="Search" className="rounded-full p-2.5 transition hover:bg-white/10"><Search className="h-[18px] w-[18px]" /></Link>
          <Link href={navItems[0]?.href || '/'} aria-label="Saved resources" className="hidden rounded-full p-2.5 transition hover:bg-white/10 sm:block"><Bookmark className="h-[18px] w-[18px]" /></Link>
          <Link href={session ? '/create' : '/login'} aria-label={session ? 'Create' : 'Login'} className="rounded-full p-2.5 transition hover:bg-white/10">
            {session ? <Plus className="h-[19px] w-[19px]" /> : <UserRound className="h-[18px] w-[18px]" />}
          </Link>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-[#171d25]/98 px-5 py-7 text-white shadow-2xl">
          <div className="mx-auto grid max-w-[var(--editable-container)] gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--slot4-accent)]">Explore</p>
              <p className="editable-display mt-3 max-w-xs text-3xl leading-tight">Ideas, people and resources for considered growth.</p>
            </div>
            <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2">
              {[{ label: 'Home', href: '/' }, ...navItems, { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' }, ...(session ? [{ label: 'Create', href: '/create' }] : [{ label: 'Login', href: '/login' }, { label: 'Join', href: '/signup' }])].map((item) => {
                const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(`${item.href}/`))
                return (
                  <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`flex items-center justify-between bg-[#171d25] px-5 py-4 text-sm transition hover:bg-[#222831] ${active ? 'text-[var(--slot4-accent)]' : 'text-white/75'}`}>
                    {item.label}<span aria-hidden="true">↗</span>
                  </Link>
                )
              })}
              {session ? <button type="button" onClick={() => { logout(); setOpen(false) }} className="bg-[#171d25] px-5 py-4 text-left text-sm text-white/75 transition hover:bg-[#222831]">Logout</button> : null}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
