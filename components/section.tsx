import { Container } from "@/components/container";
import { cn } from "@/lib/utils";

export function Section({
  className,
  innerClassName,
  children,
  id,
}: {
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-20", className)}>
      <Container className={innerClassName}>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
}) {
  return (
    <div className="mb-10 max-w-3xl sm:mb-14">
      {eyebrow && (
        <div className="mb-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-copper">
          {eyebrow}
        </div>
      )}
      <h2>{title}</h2>
      {lead && <p className="mt-4 text-[1.05rem] leading-relaxed text-ink-soft">{lead}</p>}
    </div>
  );
}
