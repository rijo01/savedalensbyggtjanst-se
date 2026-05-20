const defaultSteps = [
  {
    n: "01",
    title: "Kontakt",
    body:
      "Ring 070-595 51 20 eller skicka in formuläret. Vi hör av oss inom en arbetsdag för att stämma av vad du planerar.",
  },
  {
    n: "02",
    title: "Platsbesök",
    body:
      "Vi kommer ut, tittar på förutsättningarna, mäter upp och pratar igenom material, lösningar och tidplan.",
  },
  {
    n: "03",
    title: "Fast offert",
    body:
      "Du får en skriftlig offert med tydligt pris, omfattning och tidplan. Inga öppna poster eller överraskningar.",
  },
  {
    n: "04",
    title: "Genomförande",
    body:
      "Vi genomför jobbet med samma snickare hela vägen, städar efter oss och slutbesiktar tillsammans med dig.",
  },
];

export function ProcessSteps({
  steps = defaultSteps,
}: {
  steps?: { n: string; title: string; body: string }[];
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s) => (
        <div
          key={s.n}
          className="border-t border-ink/15 pt-5"
        >
          <div className="serif-italic mb-3 text-[1.5rem] text-copper">{s.n}</div>
          <h3 className="!text-[1.25rem]">{s.title}</h3>
          <p className="mt-2 text-[0.95rem] text-ink-soft">{s.body}</p>
        </div>
      ))}
    </div>
  );
}
