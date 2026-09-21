import { agent } from '@/data/agent'

const phoneHref = `tel:+1${agent.phone.replace(/\D/g, '')}`
const emailHref = `mailto:${agent.email}`

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t-[length:var(--surface-border-width)] border-t-[color:var(--border)] bg-[var(--footer-background)] px-[var(--gutter-mobile)] py-[var(--section-y)] text-[var(--footer-foreground)] sm:px-[var(--gutter)]">
      <div className="flex flex-col gap-[var(--space-2)]">
        <p className="font-[family-name:var(--font-display)] [font-weight:var(--weight-display)] text-[length:var(--step-0)]">
          {agent.name}
        </p>
        <div className="flex flex-col gap-[var(--space-1)] font-[family-name:var(--font-body)] text-[length:var(--step--1)]">
          <a href={phoneHref}>{agent.phone}</a>
          <a href={emailHref}>{agent.email}</a>
        </div>
        <p className="font-[family-name:var(--font-body)] text-[length:var(--step--1)]">
          © {year} {agent.name}. All rights reserved.
        </p>
        <p className="font-[family-name:var(--font-body)] text-[length:var(--step--1)]">
          Photography by Unsplash and Pexels contributors.
        </p>
      </div>
    </footer>
  )
}
