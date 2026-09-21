export function SectionEyebrow({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-[var(--space-2)]">
      <span
        aria-hidden="true"
        className="h-[var(--border-width)] w-[var(--space-6)] bg-[var(--muted-foreground)]"
      />
      <span className="font-[family-name:var(--font-body)] text-[length:var(--step--1)] text-[var(--muted-foreground)]">
        {label}
      </span>
    </div>
  )
}
