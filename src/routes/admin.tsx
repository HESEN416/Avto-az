import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CarFront, CheckCircle2, Database, Image, LayoutDashboard, Search, Settings2, Tags } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageIntro } from "@/components/avto/PageIntro";
import { BRANDS } from "@/data/brands";
import { CARS } from "@/data/cars";
import { PLATE_CARS } from "@/data/plate-cars";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin panel — Avto.az" },
      { name: "description", content: "Avto.az kataloq və nömrə konstruktoru üçün idarəetmə paneli." },
    ],
  }),
  component: AdminPage,
});

const NEW_MODEL_IDS = ["lada-2115", "lada-granta", "lada-priora", "porsche-911-gt3", "porsche-718-cayman"];

function AdminPage() {
  const [query, setQuery] = useState("");
  const addedCars = CARS.filter((car) => NEW_MODEL_IDS.includes(car.id));
  const filteredCars = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("az");
    if (!normalized) return addedCars;
    return addedCars.filter((car) => `${car.model} ${car.generation} ${car.brand}`.toLocaleLowerCase("az").includes(normalized));
  }, [addedCars, query]);

  return (
    <>
      <PageIntro eyebrow="İdarəetmə" title="Admin panel">
        Kataloq modellərini, nömrə konstruktorundakı avtomobilləri və saytın əsas göstəricilərini bir yerdən izləyin.
      </PageIntro>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Sayt göstəriciləri">
          <StatCard icon={CarFront} label="Kataloq modeli" value={CARS.length} detail="Texniki məlumatlı" />
          <StatCard icon={Tags} label="Marka" value={BRANDS.length} detail="Aktiv marka" />
          <StatCard icon={Image} label="Nömrə avtomobili" value={PLATE_CARS.length} detail="Konstruktor seçimi" />
          <StatCard icon={Database} label="Yeni əlavə" value={addedCars.length} detail="Bu yeniləmədə" />
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="surface p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Model idarəetməsi</p>
                <h2 className="mt-2 text-xl font-bold">Son əlavə olunan modellər</h2>
                <p className="mt-2 text-sm text-muted-foreground">Yeni modellər kataloqda aktivdir; nömrə konstruktorunda yalnız uyğun avtomobil seçimləri göstərilir.</p>
              </div>
              <div className="relative w-full sm:w-56">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Model axtar" className="h-10 pl-9" aria-label="Model axtar" />
              </div>
            </div>

            <div className="mt-6 grid gap-3">
              {filteredCars.map((car) => (
                <div key={car.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-secondary/35 p-4 transition-colors hover:border-primary/50">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><CarFront className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{car.model} <span className="text-primary">{car.generation}</span></p>
                      <p className="truncate text-xs text-muted-foreground">Lada · {car.body} · {car.from}–{car.to ?? "hazırda"}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-xs font-medium text-success">
                    <CheckCircle2 className="h-4 w-4" /> Aktiv
                  </div>
                </div>
              ))}
              {filteredCars.length === 0 && <p className="rounded-xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">Uyğun model tapılmadı.</p>}
            </div>
          </div>

          <div className="space-y-5">
            <div className="surface p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><LayoutDashboard className="h-5 w-5" /></span>
                <div>
                  <p className="eyebrow">Bölmələr</p>
                  <h2 className="mt-1 text-lg font-bold">Sürətli keçid</h2>
                </div>
              </div>
              <div className="mt-5 grid gap-2">
                <Button variant="glass" className="justify-between" asChild><Link to="/kataloq">Kataloqa bax <ArrowUpRight /></Link></Button>
                <Button variant="glass" className="justify-between" asChild><Link to="/oz-nomrem">Öz nömrəmə bax <ArrowUpRight /></Link></Button>
              </div>
            </div>

            <div className="surface p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <Settings2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <h2 className="font-semibold">Sistem vəziyyəti</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">Kataloq və nömrə konstruktoru eyni model məlumatları ilə sinxron işləyir.</p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-medium text-success"><CheckCircle2 className="h-4 w-4" /> Hazırdır</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function StatCard({ icon: Icon, label, value, detail }: { icon: typeof CarFront; label: string; value: number; detail: string }) {
  return (
    <div className="surface p-5 transition-transform duration-300 hover:-translate-y-0.5">
      <div className="flex items-center justify-between gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
        <span className="font-mono text-2xl font-bold text-foreground">{value}</span>
      </div>
      <p className="mt-4 text-sm font-semibold">{label}</p>
      <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
    </div>
  );
}
