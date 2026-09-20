import { agent } from '@/data/agent'
import { useTheme } from '@/hooks/use-theme'
import { themes, type ThemeId } from '@/lib/theme/registry'

const focusRing =
  'focus-visible:outline focus-visible:outline-[length:var(--border-width)] focus-visible:outline-[var(--accent)] focus-visible:outline-offset-[var(--space-1)]'

const navLinks = [
  { href: '#listings', label: 'Listings' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

function ThemeSwitcher() {
  const { themeId, setThemeId } = useTheme()

  return (
    <div
      role="group"
      aria-label="Theme"
      className="flex flex-wrap items-center gap-[var(--space-1)]"
    >
      {Object.entries(themes).map(([id, theme]) => {
        const isActive = id === themeId

        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            onClick={() => setThemeId(id as ThemeId)}
            className={`rounded-[var(--radius)] border-[length:var(--border-width)] border-[color:var(--border)] px-[var(--space-2)] py-[var(--space-1)] font-[family-name:var(--font-body)] text-[length:var(--step--1)] ${
              isActive
                ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                : 'bg-transparent text-[var(--foreground)]'
            } ${focusRing}`}
          >
            {theme.name}
          </button>
        )
      })}
    </div>
  )
}

export function SiteHeader() {
  return (
    <>
      <a
        href="#main-content"
        className={`sr-only focus:not-sr-only focus:fixed focus:top-[var(--space-1)] focus:left-[var(--gutter-mobile)] sm:focus:left-[var(--gutter)] focus:z-50 focus:bg-[var(--accent)] focus:px-[var(--space-2)] focus:py-[var(--space-1)] font-[family-name:var(--font-body)] focus:text-[length:var(--step--1)] focus:text-[var(--accent-foreground)] ${focusRing}`}
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-[var(--space-2)] border-b-[length:var(--border-width)] border-b-[color:var(--border)] bg-[var(--background)] px-[var(--gutter-mobile)] py-[var(--space-3)] sm:gap-[var(--space-4)] sm:px-[var(--gutter)]">
        <span className="font-[family-name:var(--font-display)] text-[length:var(--step-0)] text-[var(--foreground)]">
          {agent.name}
        </span>
        <div className="flex flex-wrap items-center gap-[var(--space-2)] sm:gap-[var(--space-4)]">
          <nav aria-label="Primary">
            <ul className="flex flex-wrap items-center gap-[var(--space-2)] sm:gap-[var(--space-4)]">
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
          <ThemeSwitcher />
        </div>
      </header>
    </>
  )
}
