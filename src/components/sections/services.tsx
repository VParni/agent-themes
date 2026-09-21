import { SectionEyebrow } from '@/components/section-eyebrow'
import { services } from '@/data/agent'

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-[var(--background-alt)] px-[var(--gutter-mobile)] py-[var(--section-y)] text-[var(--foreground)] sm:px-[var(--gutter)]"
    >
      <SectionEyebrow label="How I work" />
      <h2
        id="services-heading"
        className="mt-[var(--space-2)] font-[family-name:var(--font-display)] [font-weight:var(--weight-display)] text-[length:var(--step-3)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--foreground)]"
      >
        Services
      </h2>
      <div className="mt-[var(--space-6)] grid grid-cols-1 gap-[var(--space-4)] sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <div
            key={service.title}
            className="flex flex-col gap-[var(--space-2)] rounded-[var(--radius)] bg-[var(--accent)] p-[var(--space-4)] text-[var(--accent-foreground)] sm:aspect-[var(--card-ratio)] sm:justify-between"
          >
            <h3 className="font-[family-name:var(--font-display)] [font-weight:var(--weight-display)] text-[length:var(--step-1)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)]">
              {service.title}
            </h3>
            <p className="font-[family-name:var(--font-body)] text-[length:var(--step-0)] leading-[var(--leading-normal)]">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
