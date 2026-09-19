import { useTheme } from '@/hooks/use-theme'

function App() {
  const { theme } = useTheme()

  return (
    <main className="flex min-h-svh flex-col justify-center gap-[var(--space-4)] bg-[var(--background)] px-[var(--gutter)] text-[var(--foreground)]">
      <p className="font-[family-name:var(--font-body)] text-[length:var(--step--1)] text-[var(--muted-foreground)]">
        Theme: {theme.name}
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-[length:var(--step-5)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)]">
        Theme system online
      </h1>
      <p className="max-w-[var(--measure)] font-[family-name:var(--font-body)] text-[length:var(--step-0)] leading-[var(--leading-normal)]">
        CSS custom properties are being set by the active theme on the document
        root. No page sections yet — this checks that tokens flow from the
        theme object to the DOM.
      </p>
    </main>
  )
}

export default App
