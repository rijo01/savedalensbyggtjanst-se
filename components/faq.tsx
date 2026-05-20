import { JsonLd } from "@/components/json-ld";

export type FaqItem = { q: string; a: string };

export function Faq({ items, title = "Vanliga frågor" }: { items: FaqItem[]; title?: string }) {
  const json = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
  return (
    <section className="my-20">
      <h2 className="mb-8">{title}</h2>
      <div className="divide-y divide-line/70 border-y border-line/70">
        {items.map((it, i) => (
          <details key={i} className="group py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[1.05rem] font-medium text-ink">
              <span>{it.q}</span>
              <span className="mt-1 shrink-0 text-copper transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 max-w-3xl text-ink-soft">{it.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={json} />
    </section>
  );
}
