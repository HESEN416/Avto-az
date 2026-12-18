/** Studio front views (4:3), served from public/images/plate-cars. `plate` = blank plate box in % of image: [x, y, w, h]. */
export interface PlateCar { id: string; brand: string; model: string; body: "sedan" | "suv" | "sport"; src: string; plate: [number, number, number, number] }

export const PLATE_CARS: PlateCar[] = [
  { id: "bmw-535d-msport", brand: "BMW", model: "5 Series 535d M Sport", body: "sedan", src: "/images/plate-cars/bmw-535d-msport.webp", plate: [37.7, 57.7, 24.86, 7.97] },
  { id: "bmw-535d", brand: "BMW", model: "5 Series 535d", body: "sedan", src: "/images/plate-cars/bmw-535d.webp", plate: [38.72, 59.06, 22.49, 6.61] },
  { id: "bmw-520d", brand: "BMW", model: "5 Series 520d", body: "sedan", src: "/images/plate-cars/bmw-520d.webp", plate: [39.06, 59.06, 22.01, 7.52] },
  { id: "bmw-m5", brand: "BMW", model: "M5", body: "sedan", src: "/images/plate-cars/bmw-m5.webp", plate: [39.13, 55.53, 22.21, 6.16] },
  { id: "merc-e-amg", brand: "Mercedes-Benz", model: "E-Class AMG Line", body: "sedan", src: "/images/plate-cars/merc-e-amg.webp", plate: [38.99, 61.05, 22.15, 6.07] },
  { id: "merc-s", brand: "Mercedes-Benz", model: "S-Class", body: "sedan", src: "/images/plate-cars/merc-s.webp", plate: [39.54, 62.86, 20.31, 6.52] },
  { id: "merc-c", brand: "Mercedes-Benz", model: "C-Class", body: "sedan", src: "/images/plate-cars/merc-c.webp", plate: [39.47, 61.96, 21.2, 5.89] },
  { id: "audi-a6", brand: "Audi", model: "A6 S-Line", body: "sedan", src: "/images/plate-cars/audi-a6.webp", plate: [38.86, 56.88, 22.35, 6.61] },
  { id: "audi-rs6", brand: "Audi", model: "RS6 Avant", body: "sport", src: "/images/plate-cars/audi-rs6.webp", plate: [38.72, 58.06, 22.35, 6.52] },
  { id: "audi-a4", brand: "Audi", model: "A4", body: "sedan", src: "/images/plate-cars/audi-a4.webp", plate: [39.2, 55.34, 21.54, 5.98] },
  { id: "toyota-camry", brand: "Toyota", model: "Camry", body: "sedan", src: "/images/plate-cars/toyota-camry.webp", plate: [40.15, 57.16, 19.9, 7.25] },
  { id: "toyota-lc", brand: "Toyota", model: "Land Cruiser 300", body: "suv", src: "/images/plate-cars/toyota-lc.webp", plate: [41.3, 63.68, 17.39, 8.15] },
  { id: "lexus-lx", brand: "Lexus", model: "LX 600", body: "suv", src: "/images/plate-cars/lexus-lx.webp", plate: [42.26, 52.9, 15.29, 8.06] },
  { id: "porsche-911", brand: "Porsche", model: "911 Carrera", body: "sport", src: "/images/plate-cars/porsche-911.webp", plate: [38.04, 55.43, 23.98, 6.61] },
  { id: "porsche-cayenne", brand: "Porsche", model: "Cayenne", body: "suv", src: "/images/plate-cars/porsche-cayenne.webp", plate: [39.2, 62.68, 21.67, 6.16] },
  { id: "hyundai-tucson", brand: "Hyundai", model: "Tucson", body: "suv", src: "/images/plate-cars/hyundai-tucson.webp", plate: [39.1, 57.6, 21.5, 6.2] },
  { id: "lada-2114", brand: "Lada", model: "Samara VAZ-2114", body: "sedan", src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Lada_Samara-2_-_Flickr_-_SergeyRod.jpg/1280px-Lada_Samara-2_-_Flickr_-_SergeyRod.jpg", plate: [27, 64, 46, 9] },
  { id: "lada-granta", brand: "Lada", model: "Granta VAZ-2190", body: "sedan", src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/2017_Lada_Granta_219010_green_front.jpg/1280px-2017_Lada_Granta_219010_green_front.jpg", plate: [30, 65, 40, 8] },
  { id: "lada-priora", brand: "Lada", model: "Priora VAZ-2170", body: "sedan", src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/LADA_Priora_2170_front.jpg/1280px-LADA_Priora_2170_front.jpg", plate: [38, 63, 24, 8] },
];
