import bmw_535d_msport from "@/assets/plate-cars/bmw-535d-msport.webp.asset.json";
import bmw_535d from "@/assets/plate-cars/bmw-535d.webp.asset.json";
import bmw_520d from "@/assets/plate-cars/bmw-520d.webp.asset.json";
import bmw_m5 from "@/assets/plate-cars/bmw-m5.webp.asset.json";
import merc_e_amg from "@/assets/plate-cars/merc-e-amg.webp.asset.json";
import merc_s from "@/assets/plate-cars/merc-s.webp.asset.json";
import merc_c from "@/assets/plate-cars/merc-c.webp.asset.json";
import audi_a6 from "@/assets/plate-cars/audi-a6.webp.asset.json";
import audi_rs6 from "@/assets/plate-cars/audi-rs6.webp.asset.json";
import audi_a4 from "@/assets/plate-cars/audi-a4.webp.asset.json";
import toyota_camry from "@/assets/plate-cars/toyota-camry.webp.asset.json";
import toyota_lc from "@/assets/plate-cars/toyota-lc.webp.asset.json";
import lexus_lx from "@/assets/plate-cars/lexus-lx.webp.asset.json";
import porsche_911 from "@/assets/plate-cars/porsche-911.webp.asset.json";
import porsche_cayenne from "@/assets/plate-cars/porsche-cayenne.webp.asset.json";
import hyundai_tucson from "@/assets/plate-cars/hyundai-tucson.webp.asset.json";

/** Studio front views (4:3). `plate` = blank plate box in % of image: [x, y, w, h]. */
export interface PlateCar { id: string; brand: string; model: string; body: "sedan" | "suv" | "sport"; src: string; plate: [number, number, number, number] }

export const PLATE_CARS: PlateCar[] = [
  { id: "bmw-535d-msport", brand: "BMW", model: "5 Series 535d M Sport", body: "sedan", src: bmw_535d_msport.url, plate: [37.7, 57.7, 24.86, 7.97] },
  { id: "bmw-535d", brand: "BMW", model: "5 Series 535d", body: "sedan", src: bmw_535d.url, plate: [38.72, 59.06, 22.49, 6.61] },
  { id: "bmw-520d", brand: "BMW", model: "5 Series 520d", body: "sedan", src: bmw_520d.url, plate: [39.06, 59.06, 22.01, 7.52] },
  { id: "bmw-m5", brand: "BMW", model: "M5", body: "sedan", src: bmw_m5.url, plate: [39.13, 55.53, 22.21, 6.16] },
  { id: "merc-e-amg", brand: "Mercedes-Benz", model: "E-Class AMG Line", body: "sedan", src: merc_e_amg.url, plate: [38.99, 61.05, 22.15, 6.07] },
  { id: "merc-s", brand: "Mercedes-Benz", model: "S-Class", body: "sedan", src: merc_s.url, plate: [39.54, 62.86, 20.31, 6.52] },
  { id: "merc-c", brand: "Mercedes-Benz", model: "C-Class", body: "sedan", src: merc_c.url, plate: [39.47, 61.96, 21.2, 5.89] },
  { id: "audi-a6", brand: "Audi", model: "A6 S-Line", body: "sedan", src: audi_a6.url, plate: [38.86, 56.88, 22.35, 6.61] },
  { id: "audi-rs6", brand: "Audi", model: "RS6 Avant", body: "sport", src: audi_rs6.url, plate: [38.72, 58.06, 22.35, 6.52] },
  { id: "audi-a4", brand: "Audi", model: "A4", body: "sedan", src: audi_a4.url, plate: [39.2, 55.34, 21.54, 5.98] },
  { id: "toyota-camry", brand: "Toyota", model: "Camry", body: "sedan", src: toyota_camry.url, plate: [40.15, 57.16, 19.9, 7.25] },
  { id: "toyota-lc", brand: "Toyota", model: "Land Cruiser 300", body: "suv", src: toyota_lc.url, plate: [41.3, 63.68, 17.39, 8.15] },
  { id: "lexus-lx", brand: "Lexus", model: "LX 600", body: "suv", src: lexus_lx.url, plate: [42.26, 52.9, 15.29, 8.06] },
  { id: "porsche-911", brand: "Porsche", model: "911 Carrera", body: "sport", src: porsche_911.url, plate: [38.04, 55.43, 23.98, 6.61] },
  { id: "porsche-cayenne", brand: "Porsche", model: "Cayenne", body: "suv", src: porsche_cayenne.url, plate: [39.2, 62.68, 21.67, 6.16] },
  { id: "hyundai-tucson", brand: "Hyundai", model: "Tucson", body: "suv", src: hyundai_tucson.url, plate: [39.1, 57.6, 21.5, 6.2] },
];
