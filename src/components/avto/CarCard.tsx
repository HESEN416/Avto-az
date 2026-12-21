import { Link } from "@tanstack/react-router";
import { Check, Fuel, Gauge, GitCompareArrows, Timer, Zap, Cog } from "lucide-react";
import { BRAND_BY_ID } from "@/data/brands";
import type { Car } from "@/data/cars";
import { consumption, years } from "@/lib/catalog";
import { SmartImage } from "./SmartImage";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";

interface Props {
  car: Car;
  compared: boolean;
  onToggleCompare: () => void;
}

export function CarCard({ car, compared, onToggleCompare }: Props) {
  const { t, tv } = useT();
  const brand = BRAND_BY_ID[car.brand];
  const specs = [
    { icon: Cog, label: "Mühərrik", value: car.cc ? `${(car.cc / 1000).toFixed(1)} L` : "Elektrik" },
    { icon: Zap, label: "Güc", value: `${car.hp} a.g.` },
    { icon: Timer, label: "0–100", value: `${car.acc} san` },
    { icon: Fuel, label: "Sərfiyyat", value: consumption(car).replace("/100km", "") },
    { icon: Gauge, label: "Maks.", value: `${car.vmax} km/s` },
  ];

  return (
    <article
      className={cn(
        "group surface flex flex-col overflow-hidden text-card-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/50",
        compared && "border-primary/70 ring-1 ring-primary/40",
      )}
    >
      <Link to="/avtomobil/$id" params={{ id: car.id }} className="relative block aspect-[16/10] overflow-hidden bg-white" aria-label={`${brand.name} ${car.model} ${car.generation} — ${t("ətraflı bax")}`}>
        <SmartImage
          srcs={[car.cover]}
          alt={`${brand.name} ${car.model} ${car.generation}`}
          className="h-full w-full object-contain bg-white p-2 transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#132238] shadow-sm">
            {t(car.added ? "Yeni" : car.era === "klassik" ? "Klassik" : "Yeni nəsil")}
          </span>
          <span
            className={cn(
              "rounded-full px-2.5 py-0.5 text-[11px] font-medium backdrop-blur",
              car.fuel === "Elektrik" ? "border border-success/40 bg-white text-success" : car.fuel === "Hibrid" ? "border border-warning/40 bg-white text-warning" : "border border-slate-300 bg-white text-[#132238]",
            )}
          >
            {t(car.fuel)}
          </span>
        </div>
        <span className="absolute bottom-3 right-3 rounded-md border border-slate-300 bg-white px-2 py-0.5 font-mono text-[11px] text-[#132238] shadow-sm">
          {t("Ön görünüş")}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link to="/avtomobil/$id" params={{ id: car.id }} className="text-left">
          <p className="text-xs font-medium text-muted-foreground">{brand.name}</p>
          <h3 className="mt-0.5 text-base font-bold leading-tight">
            {car.model} <span className="text-primary">{car.generation}</span>
          </h3>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            {tv(years(car))} · {car.trim} · {t(car.body)}
          </p>
        </Link>

        <dl className="mt-4 grid grid-cols-2 gap-x-2 gap-y-3 border-t border-border pt-3 sm:grid-cols-5 sm:gap-1">
          {specs.map((s) => (
            <div key={s.label} className="min-w-0 text-center last:col-span-2 sm:last:col-span-1">
              <s.icon className="mx-auto h-3.5 w-3.5 text-primary" />
              <dd className="mt-1 truncate font-mono text-[11px] font-semibold">{tv(s.value)}</dd>
              <dt className="truncate text-[10px] text-muted-foreground">{t(s.label)}</dt>
            </div>
          ))}
        </dl>

        <button
          onClick={onToggleCompare}
          aria-pressed={compared}
          className={cn(
            "mt-4 inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
            compared
              ? "border-primary bg-primary/15 text-primary"
              : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground",
          )}
        >
          {compared ? <Check className="h-4 w-4" /> : <GitCompareArrows className="h-4 w-4" />}
          {t(compared ? "Müqayisədədir" : "Müqayisə et")}
        </button>
      </div>
    </article>
  );
}
