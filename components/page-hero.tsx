import { Container } from "@/components/container";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  crumbs?: Crumb[];
}) {
  return (
    <section className="border-b border-line/70 bg-paper-2/40 pt-10 pb-14 sm:pt-14 sm:pb-20">
      <Container>
        {crumbs && (
          <div className="mb-6">
            <Breadcrumbs items={crumbs} />
          </div>
        )}
        {eyebrow && (
          <div className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-copper">
            {eyebrow}
          </div>
        )}
        <h1 className="max-w-4xl">{title}</h1>
        {lead && (
          <p className="mt-6 max-w-2xl text-[1.1rem] leading-relaxed text-ink-soft sm:text-[1.2rem]">
            {lead}
          </p>
        )}
      </Container>
    </section>
  );
}
