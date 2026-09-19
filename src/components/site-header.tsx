import { agent } from '@/data/agent'

const focusRing =
  'focus-visible:outline focus-visible:outline-[length:var(--border-width)] focus-visible:outline-[var(--accent)] focus-visible:outline-offset-[var(--space-1)]'

const navLinks = [
  { href: '#listings', label: 'Listings' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <>
      <a
        href="#main-content"
        className={`sr-only focus:not-sr-only focus:fixed focus:top-[var(--space-1)] focus:left-[var(--gutter)] focus:z-50 focus:bg-[var(--accent)] focus:px-[var(--space-2)] focus:py-[var(--space-1)] font-[family-name:var(--font-body)] focus:text-[length:var(--step--1)] focus:text-[var(--accent-foreground)] ${focusRing}`}
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 flex items-center justify-between gap-[var(--space-4)] border-b-[length:var(--border-width)] border-b-[color:var(--border)] bg-[var(--background)] px-[var(--gutter)] py-[var(--space-3)]">
        <span className="font-[family-name:var(--font-display)] text-[length:var(--step-0)] text-[var(--foreground)]">
          {agent.name}
        </span>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-[var(--space-4)]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`font-[family-name:var(--font-body)] text-[length:var(--step--1)] text-[var(--foreground)] ${focusRing}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  )
}
