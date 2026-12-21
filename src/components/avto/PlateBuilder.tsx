import { useRef, useState } from "react";
import { Download, Shuffle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { COUNTRIES, COUNTRY_BY_ID, clean, showsAzChip, type CountryId, type Values } from "@/lib/plate";
import { useT } from "@/lib/i18n";
import { PLATE_CARS } from "@/data/plate-cars";
import { SmartImage } from "./SmartImage";
import { AzPlateText } from "./AzPlateText";

type Size = "long" | "square";

// Real-world plate artwork colours (a physical object, not the UI theme).
const C = {
  ink: "#141414", white: "#ffffff", metal: "#eef0f3", edge: "#d5d9df",
  euBlue: "#003399", star: "#ffcc00", azBlue: "#00b5e2", azRed: "#ef3340", azGreen: "#509e2f", ruBlue: "#2455a4", ruRed: "#d52b1e",
  usRed: "#b3122e", usBlue: "#1d3f8f", jpGreen: "#1f6b3a", aeRed: "#c8102e",
};
// Narrow, tall plate lettering; textLength squeezes glyphs so it renders the same in the PNG.
const FONT = "'DIN Condensed','Arial Narrow','Roboto Condensed',Arial,sans-serif";
const JP_FONT = "'Hiragino Sans','Noto Sans JP','Yu Gothic',sans-serif";

function AzFlag({ x, y, w }: { x: number; y: number; w: number }) {
  const h = w / 2, s = h / 3, cx = x + w / 2, cy = y + h / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={s} fill={C.azBlue} />
      <rect x={x} y={y + s} width={w} height={s} fill={C.azRed} />
      <rect x={x} y={y + 2 * s} width={w} height={s} fill={C.azGreen} />
      <circle cx={cx - s * 0.1} cy={cy} r={s * 0.4} fill={C.white} />
      <circle cx={cx} cy={cy} r={s * 0.32} fill={C.azRed} />
      <polygon fill={C.white} points={Array.from({ length: 16 }, (_, i) => {
        const r = i % 2 ? s * 0.08 : s * 0.18, a = (Math.PI / 8) * i;
        return `${cx + s * 0.38 + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
      }).join(" ")} />
    </g>
  );
}

function EuStars({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g fill={C.star}>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (Math.PI / 6) * i;
        const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        return <polygon key={i} points={Array.from({ length: 10 }, (_, j) => {
          const angle = -Math.PI / 2 + j * Math.PI / 5, radius = r * (j % 2 ? 0.08 : 0.19);
          return `${x + radius * Math.cos(angle)},${y + radius * Math.sin(angle)}`;
        }).join(" ")} />;
      })}
    </g>
  );
}

/** Text that always fits its box: tall glyphs, width forced via textLength. */
function Fit({ x, y, w, size, text, color = C.ink, font = FONT, weight = 700, embossed = true }: { x: number; y: number; w: number; size: number; text: string; color?: string; font?: string; weight?: number; embossed?: boolean }) {
  const natural = [...text].length * size * (font === JP_FONT ? 0.95 : 0.46);
  const len = Math.min(w, natural);
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fontFamily={font} fontWeight={weight} fill={color}
      textLength={len} lengthAdjust="spacingAndGlyphs" filter={embossed ? "url(#emboss)" : undefined}>
      {text}
    </text>
  );
}

function PlateSvg({ country, v, size, chip, label, svgRef, flat = false }: { country: CountryId; v: Values; size: Size; chip: boolean; label: string; svgRef: React.Ref<SVGSVGElement>; flat?: boolean }) {
  const def = COUNTRY_BY_ID[country];
  const long = size === "long";
  const W = long ? 520 : 300, H = long ? 112 : 210;
  const hasBand = country === "az" || country === "de" || country === "tr" || country === "uk";
  const rightBand = country === "ru";
  const band = hasBand ? (long ? 50 : 58) : 0;
  const rightBandWidth = rightBand ? (long ? 58 : 72) : 0;
  const border = country === "jp" ? C.jpGreen : C.ink;
  const ink = country === "jp" ? C.jpGreen : C.ink;
  const top = def.top(v);
  const x0 = 10 + band + (hasBand ? 8 : 6), x1 = W - 16 - rightBandWidth;
  const cx = (x0 + x1) / 2, avail = x1 - x0;
  const rows = def.rows(v);

  return (
    <svg ref={svgRef} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className={flat ? "block h-auto w-full" : "h-auto w-full drop-shadow-2xl"}>
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={C.white} /><stop offset="0.55" stopColor={country === "az" ? C.white : C.metal} /><stop offset="1" stopColor={country === "az" ? C.metal : C.edge} />
        </linearGradient>
        <filter id="emboss" x="-5%" y="-10%" width="110%" height="120%">
          <feDropShadow dx="0.8" dy="1.2" stdDeviation="0.5" floodColor="#000" floodOpacity="0.35" />
        </filter>
      </defs>
      {country === "az" ? (
        <g>
          <rect x="1.5" y="1.5" width={W - 3} height={H - 3} rx="10" fill="#111111" stroke="#050505" strokeWidth="3" />
          <rect x="8" y="8" width={W - 16} height={H - 16} rx="7" fill={C.white} stroke="#aeb4bb" strokeWidth="2" />
          <rect x="11" y="11" width={W - 22} height={H - 22} rx="5" fill="none" stroke="#f8f9fa" strokeWidth="1.5" />
        </g>
      ) : (
        <rect x="1.5" y="1.5" width={W - 3} height={H - 3} rx="9" fill={country === "uk" || country === "tr" || country === "de" ? C.white : "url(#metal)"} stroke={border} strokeWidth={hasBand ? 2 : 3} />
      )}
      {country === "az" && <rect x="5" y="5" width={W - 10} height={H - 10} rx="6" fill="none" stroke="#000000" strokeWidth="1.3" />}
      {!hasBand && <rect x="6" y="6" width={W - 12} height={H - 12} rx="6" fill="none" stroke={border} strokeWidth={country === "jp" ? 3 : 2} />}

      {/* Left band */}
      {country === "az" && (
        <g>
          <AzFlag x={long ? 26 : 18} y={long ? 20 : 24} w={long ? 39 : 42} />
          <rect x={long ? 27 : 17} y={long ? 62 : 65} width={long ? 37 : 44} height={long ? 27 : 30} rx="4" fill="#f5f6f7" stroke="#d0d5da" strokeWidth="1" />
          <text x={long ? 45.5 : 39} y={long ? 81 : 86} textAnchor="middle" fontSize={long ? 26 : 24} fontFamily="Arial,sans-serif" fontWeight={500} fill={C.ink}>AZ</text>
          {showsAzChip(country, chip) && (
            <g data-plate-chip="az">
              <rect x={long ? 40.5 : 34} y={long ? 90 : 100} width="10" height="7" rx="1" fill="#c9a227" stroke={C.ink} strokeWidth="0.5" />
              <path d={`M${long ? 45.5 : 39} ${long ? 90 : 100}v7M${long ? 40.5 : 34} ${long ? 93.5 : 103.5}h10`} stroke={C.ink} strokeWidth="0.4" />
            </g>
          )}
        </g>
      )}
      {country === "ru" && (
        <g>
          <line x1={W - rightBandWidth} y1="8" x2={W - rightBandWidth} y2={H - 8} stroke={C.ink} strokeWidth="1.5" />
          <rect x={W - rightBandWidth + 8} y={long ? 18 : 36} width={rightBandWidth - 16} height={long ? 22 : 42} fill={C.white} />
          <rect x={W - rightBandWidth + 8} y={long ? 18 : 36} width={rightBandWidth - 16} height={long ? 7 : 14} fill={C.white} />
          <rect x={W - rightBandWidth + 8} y={long ? 25 : 50} width={rightBandWidth - 16} height={long ? 7 : 14} fill={C.ruBlue} />
          <rect x={W - rightBandWidth + 8} y={long ? 32 : 64} width={rightBandWidth - 16} height={long ? 7 : 14} fill={C.ruRed} />
          <text x={W - rightBandWidth / 2} y={long ? 70 : 126} textAnchor="middle" fontSize={long ? 17 : 21} fontFamily="Arial,sans-serif" fontWeight={700} fill={C.ink}>RUS</text>
        </g>
      )}
      {(country === "de" || country === "tr" || country === "uk") && (
        <g>
          <path d={`M10 8h${band}v${H - 16}h-${band}a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z`} fill={C.euBlue} />
          {country === "de" && <EuStars cx={10 + band / 2} cy={long ? 34 : 50} r={long ? 13 : 16} />}
          {country === "uk" && (
            <svg x="15" y={long ? 22 : 34} width={band - 10} height="23" viewBox="0 0 60 30">
              <rect width="60" height="30" fill={C.euBlue} />
              <path d="M0 0L60 30M60 0L0 30" stroke={C.white} strokeWidth="6" />
              <path d="M0 0L60 30M60 0L0 30" stroke={C.azRed} strokeWidth="2" />
              <path d="M30 0V30M0 15H60" stroke={C.white} strokeWidth="10" />
              <path d="M30 0V30M0 15H60" stroke={C.azRed} strokeWidth="6" />
            </svg>
          )}
          <text x={10 + band / 2} y={long ? 92 : 170} textAnchor="middle" fontSize={long ? 26 : 30} fontFamily={FONT} fontWeight={700} fill={C.white}>
            {country === "de" ? "D" : country === "uk" ? "UK" : "TR"}
          </text>
        </g>
      )}

      {/* Header line (US state, Dubai, Japan region) */}
      {country === "us" && (
        <g>
          <Fit x={W / 2} y={long ? 28 : 34} w={W * 0.6} size={long ? 22 : 26} text={top} color={C.usRed} font="'Brush Script MT',cursive" weight={400} />
          <rect x="14" y={H - 22} width={W - 28} height="10" fill={C.usBlue} opacity="0.9" />
        </g>
      )}
      {country === "ae" && (
        <g>
          <rect x="12" y="12" width={long ? 86 : W - 24} height={long ? H - 24 : 40} rx="4" fill={C.aeRed} />
          <Fit x={long ? 55 : W / 2} y={long ? 64 : 41} w={long ? 70 : 120} size={long ? 24 : 26} text="DUBAI" color={C.white} />
        </g>
      )}

      {/* Main text */}
      {long ? (
        country === "az" ? (
          <g fill={C.ink}>
            <AzPlateText text={v["region"] || "00"} x={91} y={17} width={85} height={79} />
            <AzPlateText text={v["series"] || "AA"} x={215} y={17} width={91} height={79} />
            <AzPlateText text={(v["number"] || "000").padStart(3, "0")} x={345} y={17} width={143} height={79} />
          </g>
        ) : country === "ru" ? (
          <Fit x={cx} y={87} w={avail} size={82} text={def.main(v)} font="'Arial Narrow',Arial,sans-serif" weight={700} />
        ) : country === "de" ? (
          <g>
            <Fit x={112} y={87} w={74} size={86} text={v["city"] || "M"} font="'DIN Condensed','Arial Narrow',monospace" weight={500} />
            <g data-plate-seals="de">
              <circle cx="170" cy="39" r="12" fill={C.metal} stroke={C.ink} strokeWidth="1" />
              <circle cx="170" cy="39" r="8" fill="none" stroke={C.ink} strokeWidth="0.7" strokeDasharray="1 2" />
              <path d="M170 27V34" stroke={C.ink} strokeWidth="2" />
              <circle cx="170" cy="73" r="12" fill={C.white} stroke={C.ink} strokeWidth="1" />
              <circle cx="170" cy="73" r="9" fill="none" stroke={C.ink} strokeWidth="0.5" />
              <path d="M166 67H174V76L170 79L166 76Z" fill={C.ink} />
            </g>
            <Fit x={346} y={87} w={304} size={86} text={`${v["letters"] || "AB"} ${v["number"] || "1234"}`} font="'DIN Condensed','Arial Narrow',monospace" weight={500} />
          </g>
        ) : country === "uk" || country === "tr" ? (
          <Fit x={cx} y={87} w={avail - 8} size={88} text={def.main(v)} font="'Arial Narrow',Arial,sans-serif" weight={600} embossed={false} />
        ) : country === "jp" ? (
          <g>
            <Fit x={cx} y={42} w={avail * 0.6} size={28} text={top} color={ink} font={JP_FONT} />
            <Fit x={cx} y={96} w={avail * 0.9} size={54} text={def.main(v)} color={ink} font={JP_FONT} />
          </g>
        ) : country === "ae" ? (
          <Fit x={(110 + x1) / 2} y={84} w={x1 - 116} size={76} text={def.main(v)} />
        ) : country === "us" ? (
          <Fit x={cx} y={84} w={avail * 0.9} size={62} text={def.main(v)} color={C.usBlue} />
        ) : (
          <Fit x={cx} y={86} w={avail} size={80} text={def.main(v)} />
        )
      ) : country === "az" ? (
        <g fill={C.ink}>
          <AzPlateText text={rows[0].replace(/ /g, "")} x={88} y={20} width={185} height={74} />
          <AzPlateText text={rows[1]} x={94} y={117} width={171} height={74} />
        </g>
      ) : country === "jp" ? (
        <g>
          <Fit x={cx} y={70} w={avail * 0.7} size={42} text={rows[0]} color={ink} font={JP_FONT} />
          <Fit x={cx} y={170} w={avail * 0.95} size={80} text={rows[1]} color={ink} font={JP_FONT} />
        </g>
      ) : (
        <g>
          <Fit x={cx} y={country === "ae" ? 120 : country === "us" ? 112 : 98} w={avail * 0.95} size={country === "ae" ? 60 : 76} text={rows[0]} color={country === "us" ? C.usBlue : C.ink} embossed={country !== "uk" && country !== "tr"} />
          <Fit x={cx} y={country === "us" ? 176 : 186} w={avail * 0.95} size={country === "us" ? 60 : 80} text={rows[1]} color={country === "us" ? C.usBlue : C.ink} embossed={country !== "uk" && country !== "tr"} />
        </g>
      )}
    </svg>
  );
}

function Choice<T extends string>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}>
      {options.map(([v, l]) => (
        <Button key={v} type="button" variant="chip" className="h-auto min-h-10 whitespace-normal py-2 text-xs" data-active={value === v} aria-pressed={value === v} onClick={() => onChange(v)}>
          {l}
        </Button>
      ))}
    </div>
  );
}

export function PlateBuilder() {
  const { t } = useT();
  const [country, setCountry] = useState<CountryId>("az");
  const [values, setValues] = useState<Values>(COUNTRY_BY_ID.az.defaults);
  const [size, setSize] = useState<Size>("long");
  const [chip, setChip] = useState(true);
  const [carId, setCarId] = useState(PLATE_CARS[0]?.id ?? "");
  const [view, setView] = useState<"car" | "plate">("car");
  const car = PLATE_CARS.find((c) => c.id === carId) ?? PLATE_CARS[0];
  const imgRef = useRef<HTMLImageElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const def = COUNTRY_BY_ID[country];
  const label = t("Qeydiyyat nişanı: {p}", { p: `${def.top(values)} ${def.main(values)}`.trim() });

  const changeCountry = (id: CountryId) => {
    setCountry(id);
    setValues(COUNTRY_BY_ID[id].defaults);
  };

  if (!car) return null;

  // Plate placement on the car photo, in % of the photo width/height.
  const [px, py, pw, ph] = car.plate;
  const plateW = size === "long" ? pw : pw * 0.5;
  const plateBox = { left: px + (pw - plateW) / 2, width: plateW, cy: py + ph / 2 };

  const download = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const vb = svg.viewBox.baseVal;
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
    const plateImg = new Image();
    plateImg.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const photo = imgRef.current;
      if (!ctx) return;
      if (view === "car" && photo && photo.naturalWidth) {
        canvas.width = photo.naturalWidth;
        canvas.height = photo.naturalHeight;
        ctx.drawImage(photo, 0, 0);
        const w = (plateBox.width / 100) * canvas.width;
        const h = w * (vb.height / vb.width);
        ctx.drawImage(plateImg, (plateBox.left / 100) * canvas.width, (plateBox.cy / 100) * canvas.height - h / 2, w, h);
      } else {
        canvas.width = vb.width * 4;
        canvas.height = vb.height * 4;
        ctx.drawImage(plateImg, 0, 0, canvas.width, canvas.height);
      }
      URL.revokeObjectURL(url);
      const a = document.createElement("a");
      a.download = `avto-az-${view === "car" ? car.id + "-" : ""}${country}-${def.main(values).replace(/\s+/g, "-")}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      toast.success(t("Şəkil yükləndi"));
    };
    plateImg.src = url;
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-center">
      <div className="space-y-3">
        <div className="studio-bg relative overflow-hidden rounded-2xl border border-border">
          {view === "car" ? (
            <div className="relative aspect-[4/3] w-full">
              <SmartImage ref={imgRef} srcs={[car.src]} alt={`${car.brand} ${car.model}`} loading="eager" className="absolute inset-0 h-full w-full bg-white object-contain" />
              <div className="absolute -translate-y-1/2" style={{ left: `${plateBox.left}%`, top: `${plateBox.cy}%`, width: `${plateBox.width}%` }}>
                <PlateSvg country={country} v={values} size={size} chip={chip} label={label} svgRef={svgRef} flat />
              </div>
            </div>
          ) : (
            <div className="grid min-h-80 place-items-center p-6 sm:p-10">
              <div className={size === "long" ? "w-full max-w-2xl" : "w-full max-w-xs"}>
                <PlateSvg country={country} v={values} size={size} chip={chip} label={label} svgRef={svgRef} />
              </div>
            </div>
          )}
        </div>
        <p className="text-center text-xs text-muted-foreground">{t("Studiya görünüşü — vizual məqsədlidir.")}</p>
      </div>

      <div className="plate-builder-controls surface space-y-5 p-5">
        <div>
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{t("Görünüş")}</span>
          <Choice value={view} onChange={setView} options={[["car", t("Avtomobildə")], ["plate", t("Yalnız nömrə")]]} />
        </div>
        {view === "car" && (
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{t("Avtomobil modeli / Komplektasiya")}</span>
            <Select value={carId} onValueChange={setCarId}>
              <SelectTrigger className="h-10 bg-secondary/50"><SelectValue /></SelectTrigger>
              <SelectContent>
                {PLATE_CARS.map((c) => <SelectItem key={c.id} value={c.id}>{c.brand} {c.model}</SelectItem>)}
              </SelectContent>
            </Select>
          </label>
        )}
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{t("Ölkə / Standart")}</span>
          <Select value={country} onValueChange={(v) => changeCountry(v as CountryId)}>
            <SelectTrigger className="h-10 bg-secondary/50"><SelectValue /></SelectTrigger>
            <SelectContent>
              {COUNTRIES.map((c) => <SelectItem key={c.id} value={c.id}>{t(c.label)}</SelectItem>)}
            </SelectContent>
          </Select>
        </label>
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${def.fields.length}, minmax(0,1fr))` }}>
          {def.fields.map((fl) => (
            <label key={fl.key} className="block min-w-0">
              <span className="mb-1.5 block truncate text-xs font-medium text-muted-foreground" title={t(fl.label)}>{t(fl.label)}</span>
              <Input value={values[fl.key] ?? ""} placeholder={fl.placeholder} inputMode={fl.kind === "digits" ? "numeric" : "text"}
                className="h-11 bg-secondary/50 px-2 text-center font-mono text-base font-bold uppercase tracking-wider"
                onChange={(e) => setValues((s) => ({ ...s, [fl.key]: clean(fl.kind, fl.max, e.target.value) }))} />
            </label>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          {t(country === "az" ? "Format: 2 rəqəm — 2 hərf — 3 rəqəm. Yalnız Latın hərfləri (A–Z)."
            : country === "ru" ? "Format: A 123 BC 77 — bir hərf, üç rəqəm, iki hərf və bölgə kodu."
            : country === "tr" ? "Format: 34 ABC 123 — il kodu, hərflər və rəqəmlər."
            : country === "de" ? "Format: M AB 1234 — şəhər kodu, möhürlər, hərflər və rəqəmlər."
            : country === "uk" ? "Format: AB12 CDE — 2 hərf, 2 rəqəm və 3 hərf. Ön lövhə ağdır."
            : "Seçilmiş ölkənin formatına uyğun doldurun.")}
        </p>
        <Button variant="glass" className="w-full" onClick={() => setValues(def.random(Math.random))}>
          <Shuffle /> {t("Təsadüfi nömrə yarat")}
        </Button>
        <div>
          <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{t("Nömrə ölçüsü")}</span>
          <Choice value={size} onChange={setSize} options={[["long", t("Standart uzun (520×110 mm)")], ["square", t("Kvadrat / 2 qat")]]} />
        </div>
        {country === "az" && (
          <div>
            <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{t("Standart")}</span>
            <Choice value={chip ? "chip" : "plain"} onChange={(v) => setChip(v === "chip")} options={[["chip", t("Çipli")], ["plain", t("Çipsiz")]]} />
          </div>
        )}
        <Button variant="hero" size="lg" className="w-full" onClick={download}>
          <Download /> {t("Şəkil kimi yüklə (PNG)")}
        </Button>
      </div>
    </div>
  );
}
