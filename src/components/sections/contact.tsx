import { SectionEyebrow } from "@/components/section-eyebrow";
import { agent } from "@/data/agent";

const phoneHref = `tel:+1${agent.phone.replace(/\D/g, "")}`;
const emailHref = `mailto:${agent.email}`;

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--background)] px-[var(--gutter-mobile)] py-[var(--section-y)] text-[var(--foreground)] sm:px-[var(--gutter)]"
    >
      <div className="flex flex-col gap-[var(--space-3)]">
        <SectionEyebrow label="Contact" />
        <h2
          id="contact-heading"
          className="font-[family-name:var(--font-display)] [font-weight:var(--weight-display)] text-[length:var(--step-3)] leading-[var(--leading-tight)] tracking-[var(--tracking-display)] text-[var(--foreground)]"
        >
          Contact
        </h2>
        <p className="max-w-[var(--measure)] font-[family-name:var(--font-body)] text-[length:var(--step-0)] leading-[var(--leading-normal)] text-[var(--foreground)]">
          Have a property in mind, or thinking about what&rsquo;s next? <br />
          Call or email directly I answer both myself.
        </p>
        <div className="flex flex-col gap-[var(--space-1)] font-[family-name:var(--font-body)] text-[length:var(--step-0)] text-[var(--foreground)]">
          <a href={phoneHref}>{agent.phone}</a>
          <a href={emailHref}>{agent.email}</a>
        </div>
      </div>
    </section>
  );
}
