"use client";

import { useState } from "react";
import { Send, Check } from "lucide-react";
import { site } from "@/lib/site";

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setErrorMsg("");
    const data = new FormData(e.currentTarget);
    const payload = Object.fromEntries(data.entries());
    try {
      const res = await fetch("/api/offert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const t = await res.json().catch(() => ({}));
        throw new Error(t.error || "Något gick fel. Ring oss på " + site.phoneDisplay);
      }
      setState("ok");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setState("error");
      setErrorMsg(err instanceof Error ? err.message : "Något gick fel");
    }
  }

  if (state === "ok") {
    return (
      <div className="rounded-md border border-moss/40 bg-moss/10 p-8 text-center">
        <Check className="mx-auto mb-3 text-moss" size={32} />
        <h3 className="!text-[1.4rem]">Tack – din förfrågan är skickad</h3>
        <p className="mt-2 text-ink-soft">
          Mats hör av sig inom en arbetsdag. Är det bråttom – ring{" "}
          <a href={site.phoneHref} className="font-medium text-copper underline">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      {/* Honeypot */}
      <input
        type="text"
        name="honeypot"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden
      />

      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <Field label="Namn" name="name" required />
        <Field label="Telefon" name="phone" type="tel" required />
        <Field label="E-post" name="email" type="email" required />
        <Field label="Ort" name="city" placeholder="t.ex. Sävedalen" required />
      </div>

      <div className="grid gap-1">
        <label className="text-[0.85rem] font-medium text-ink-2" htmlFor="service">
          Vad gäller det?
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className="rounded-md border border-line bg-paper px-3.5 py-2.5 text-[0.95rem] focus:border-copper focus:outline-none"
        >
          <option value="" disabled>
            Välj typ av projekt
          </option>
          {site.services.map((s) => (
            <option key={s.slug} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Annat">Annat – beskriv nedan</option>
        </select>
      </div>

      <div className="grid gap-1">
        <label className="text-[0.85rem] font-medium text-ink-2" htmlFor="message">
          Beskriv kort vad du planerar
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="t.ex. Bygga ny altan ca 25 m² på baksidan, gärna i komposit. Klar till sommaren."
          className="rounded-md border border-line bg-paper px-3.5 py-3 text-[0.95rem] focus:border-copper focus:outline-none"
        />
      </div>

      <div className="grid gap-1">
        <label className="text-[0.85rem] font-medium text-ink-2" htmlFor="start">
          Önskad starttid (valfritt)
        </label>
        <input
          id="start"
          name="start"
          placeholder="t.ex. Mars-april 2026 eller ingen brådska"
          className="rounded-md border border-line bg-paper px-3.5 py-2.5 text-[0.95rem] focus:border-copper focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3.5 text-[0.95rem] font-medium text-paper transition-colors hover:bg-copper disabled:opacity-60"
      >
        {state === "sending" ? "Skickar..." : "Skicka förfrågan"} <Send size={15} />
      </button>

      {state === "error" && (
        <p className="text-[0.9rem] text-copper-dark">{errorMsg}</p>
      )}

      <p className="text-[0.78rem] text-stone">
        Vi använder dina uppgifter bara för att svara på din förfrågan. Läs{" "}
        <a href="/integritetspolicy" className="underline">integritetspolicyn</a>.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="grid gap-1">
      <label className="text-[0.85rem] font-medium text-ink-2" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="rounded-md border border-line bg-paper px-3.5 py-2.5 text-[0.95rem] focus:border-copper focus:outline-none"
      />
    </div>
  );
}
