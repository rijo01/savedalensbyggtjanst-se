import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export function CtaBlock({
  title = "Få offert inom 48 timmar",
  body = "Berätta vad du planerar – så hör Mats av sig med ett platsbesök och en fast offert utan förpliktelser.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="my-20 rounded-lg border border-line bg-paper-2 p-8 sm:p-12">
      <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="!text-[clamp(1.6rem,3vw,2.25rem)] !leading-tight">
            {title}
          </h2>
          <p className="mt-3 max-w-xl text-ink-soft">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <a
            href={site.phoneHref}
            className="flex flex-1 items-center justify-center gap-2 rounded-md border border-ink/15 bg-paper px-5 py-3.5 text-[0.95rem] font-medium text-ink hover:border-copper hover:text-copper"
          >
            <Phone size={16} /> {site.phoneDisplay}
          </a>
          <Link
            href="/kontakt#offert"
            className="flex flex-1 items-center justify-center gap-2 rounded-md bg-ink px-5 py-3.5 text-[0.95rem] font-medium text-paper hover:bg-copper"
          >
            Begär offert <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
