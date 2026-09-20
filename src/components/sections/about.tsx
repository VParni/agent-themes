import { agent } from "@/data/agent";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="px-[var(--gutter-mobile)] py-[var(--section-y)] sm:px-[var(--gutter)]"
    >
      <div className="flex flex-col gap-[var(--space-6)] sm:flex-row sm:items-start">
        <img
          src={agent.photoUrl}
          alt={`Portrait of ${agent.name}`}
          className="block h-auto w-full [filter:var(--image-filter)] sm:w-auto sm:basis-1/3"
        />
        <div className="flex flex-col gap-[var(--space-3)] sm:basis-2/3">
          <h2
            id="about-heading"
            className="font-[family-name:var(--font-display)] text-[length:var(--step-3)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--foreground)]"
          >
            About
          </h2>
          <p className="max-w-[var(--measure)] font-[family-name:var(--font-body)] text-[length:var(--step-0)] leading-[var(--leading-normal)] text-[var(--foreground)]">
            {agent.bio}
          </p>
        </div>
      </div>
    </section>
  );
}
