import { Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { agent } from "@/data/agent";
import { useTheme } from "@/hooks/use-theme";
import { themes, type ThemeId } from "@/lib/theme/registry";

const focusRing =
  "focus-visible:outline focus-visible:outline-[length:var(--border-width)] focus-visible:outline-[var(--accent)] focus-visible:outline-offset-[var(--space-1)]";

const navLinks = [
  { href: "#listings", label: "Listings" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

function PrimaryNav({
  listClassName,
  onNavigate,
}: {
  listClassName: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Primary">
      <ul className={`flex ${listClassName}`}>
        {navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={onNavigate}
              className={`font-[family-name:var(--font-body)] text-[length:var(--step--1)] text-[var(--foreground)] ${focusRing}`}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ThemeSwitcher({ onSelect }: { onSelect?: () => void }) {
  const { themeId, setThemeId } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme"
      className="flex flex-wrap items-center gap-[var(--space-1)]"
    >
      {Object.entries(themes).map(([id, theme]) => {
        const isActive = id === themeId;

        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            onClick={() => {
              setThemeId(id as ThemeId);
              onSelect?.();
            }}
            className={`rounded-[var(--radius)] border-[length:var(--surface-border-width)] border-[color:var(--border)] px-[var(--space-2)] py-[var(--space-1)] font-[family-name:var(--font-body)] text-[length:var(--step--1)] ${
              isActive
                ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                : "bg-[var(--muted)] text-[var(--foreground)]"
            } ${focusRing}`}
          >
            {theme.name}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Collapses nav + theme switcher into a disclosure panel below lg.
 * Not a modal: background stays interactive, so no focus trap — just
 * Escape-to-close and focus-return-to-toggle, per a standard
 * disclosure-button pattern rather than the dialog pattern.
 */
function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className={`flex h-[calc(var(--space-4)*2)] w-[calc(var(--space-4)*2)] items-center justify-center rounded-[var(--radius)] border-[length:var(--border-width)] border-[color:var(--border)] text-[var(--foreground)] lg:hidden ${focusRing}`}
      >
        {open ? (
          <X
            aria-hidden="true"
            className="h-[var(--space-4)] w-[var(--space-4)]"
          />
        ) : (
          <Menu
            aria-hidden="true"
            className="h-[var(--space-4)] w-[var(--space-4)]"
          />
        )}
      </button>

      {open && (
        <div
          id={menuId}
          className="absolute inset-x-0 top-full flex flex-col gap-[var(--space-4)] border-t-[length:var(--border-width)] border-t-[color:var(--border)] bg-[var(--background)] px-[var(--gutter-mobile)] py-[var(--space-4)] lg:hidden"
        >
          <PrimaryNav
            listClassName="flex-col items-start gap-[var(--space-2)]"
            onNavigate={close}
          />
          <ThemeSwitcher onSelect={close} />
        </div>
      )}
    </>
  );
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
      <header className="sticky top-0 z-40 flex items-center justify-between gap-[var(--space-2)] border-b-[length:var(--surface-border-width)] border-b-[color:var(--border)] bg-[var(--background)] px-[var(--gutter-mobile)] py-[var(--space-3)] sm:px-[var(--gutter)] lg:gap-[var(--space-4)]">
        <span className="font-[family-name:var(--font-display)] font-semibold text-[length:var(--step-0)] text-[var(--foreground)]">
          {agent.name}
        </span>
        <div className="hidden items-center gap-[var(--space-4)] lg:flex">
          <PrimaryNav listClassName="items-center gap-[var(--space-4)]" />
          <ThemeSwitcher />
        </div>
        <MobileMenu />
      </header>
    </>
  );
}
