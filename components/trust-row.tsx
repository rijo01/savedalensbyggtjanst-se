import { ShieldCheck, Hammer, MapPin, Receipt } from "lucide-react";

const items = [
  { Icon: Hammer, label: "Snickrat sedan 2001" },
  { Icon: MapPin, label: "Lokala i Sävedalen" },
  { Icon: Receipt, label: "ROT-avdrag direkt" },
  { Icon: ShieldCheck, label: "F-skatt & försäkrade" },
];

export function TrustRow() {
  return (
    <div className="border-y border-line/70 bg-paper-2/60">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-6 sm:grid-cols-4 sm:px-8 lg:px-10">
        {items.map(({ Icon, label }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon size={18} className="shrink-0 text-copper" />
            <span className="text-[0.92rem] font-medium text-ink-2">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
