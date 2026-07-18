'use client'

import { Bookmark, Mail, MessageCircle, Sparkles } from 'lucide-react'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'

const lanes = [
  { icon: Bookmark, title: 'Collection suggestions', body: 'Share a resource, reference, or destination you believe belongs in the journal.' },
  { icon: Sparkles, title: 'Profile and publishing', body: 'Ask about profiles, submissions, corrections, or the publishing workflow.' },
  { icon: MessageCircle, title: 'General enquiries', body: 'For partnerships and everything else, send a note and include the useful context.' },
]

export default function ContactPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto max-w-[var(--editable-container)] px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid border border-[var(--editable-border)] lg:grid-cols-[.85fr_1.15fr]">
            <aside className="relative overflow-hidden bg-[#222831] p-7 text-white sm:p-12 lg:p-14">
              <div className="absolute -bottom-44 -left-44 h-96 w-96 rounded-full border border-[var(--slot4-accent)]/30" />
              <p className="relative text-[9px] font-semibold uppercase tracking-[0.32em] text-[var(--slot4-accent)]">{pagesContent.contact.eyebrow}</p>
              <h1 className="editable-display relative mt-6 text-5xl font-normal leading-[.98] sm:text-6xl">Start a thoughtful conversation.</h1>
              <p className="relative mt-6 max-w-lg text-sm leading-8 text-white/55">{pagesContent.contact.description}</p>
              <div className="relative mt-12 divide-y divide-white/10 border-y border-white/10">
                {lanes.map((lane, index) => (
                  <div key={lane.title} className="grid grid-cols-[auto_1fr] gap-4 py-6">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[var(--slot4-accent)]"><lane.icon className="h-4 w-4" /></span>
                    <div><p className="text-[9px] uppercase tracking-[0.24em] text-white/35">Enquiry 0{index + 1}</p><h2 className="editable-display mt-1 text-xl">{lane.title}</h2><p className="mt-2 text-xs leading-6 text-white/45">{lane.body}</p></div>
                  </div>
                ))}
              </div>
            </aside>
            <div className="bg-[var(--slot4-surface-bg)] p-6 sm:p-10 lg:p-14">
              <Mail className="h-6 w-6 text-[var(--slot4-accent)]" />
              <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[var(--slot4-muted-text)]">A note to the journal</p>
              <h2 className="editable-display mt-3 text-4xl">{pagesContent.contact.formTitle}</h2>
              <EditableContactLeadForm />
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
