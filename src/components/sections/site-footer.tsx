import { agent } from '@/data/agent'

const phoneHref = `tel:+1${agent.phone.replace(/\D/g, '')}`
const emailHref = `mailto:${agent.email}`

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t-[length:var(--border-width)] border-t-[color:var(--border)] px-[var(--gutter)] py-[var(--section-y)]">
      <div className="flex flex-col gap-[var(--space-2)]">
        <p className="font-[family-name:var(--font-display)] text-[length:var(--step-0)] text-[var(--foreground)]">
          {agent.name}
        </p>
        <div className="flex flex-col gap-[var(--space-1)] font-[family-name:var(--font-body)] text-[length:var(--step--1)] text-[var(--foreground)]">
          <a href={phoneHref}>{agent.phone}</a>
          <a href={emailHref}>{agent.email}</a>
        </div>
        <p className="font-[family-name:var(--font-body)] text-[length:var(--step--1)] text-[var(--muted-foreground)]">
          © {year} {agent.name}. All rights reserved.
        </p>
        <p className="font-[family-name:var(--font-body)] text-[length:var(--step--1)] text-[var(--muted-foreground)]">
          Photography by Unsplash and Pexels contributors.
        </p>
      </div>
    </footer>
  )
}
