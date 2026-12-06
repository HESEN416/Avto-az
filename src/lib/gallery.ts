export const PHOTO_VIEWS = [
  ["front", "Ön görünüş"], ["rear", "Arxa görünüş"], ["side", "Yan görünüş"],
  ["interior", "İçi / Salon"], ["dashboard", "Cihazlar paneli"], ["engine", "Mühərrik hissəsi"],
  ["wheel", "Təkər / Disk"], ["trunk", "Baqaj hissəsi"], ["taillights", "Stoplar"],
  ["details", "Digər detallar"],
] as const;
export type PhotoView = typeof PHOTO_VIEWS[number][0];

/** Conservative file-caption classification: unknown photos are not invented angles. */
export function photoView(url: string): PhotoView {
  let name = url.split("?")[0] ?? url;
  try { name = decodeURIComponent(name); } catch { /* retain readable URL */ }
  if (/dashboard|cockpit|pribor|instrument|hud/i.test(name)) return "dashboard";
  if (/engine|motorraum|moteur/i.test(name)) return "engine";
  if (/taillight|tail.light|rücklicht|stop.lamp/i.test(name)) return "taillights";
  if (/trunk|boot|kofferraum/i.test(name)) return "trunk";
  if (/wheel|rim|felge/i.test(name)) return "wheel";
  if (/interior|interieur|innen|salon|seat/i.test(name)) return "interior";
  if (/rear|heck|back.view/i.test(name)) return "rear";
  if (/front|vorne|frontal/i.test(name)) return "front";
  if (/side|profile|seiten/i.test(name)) return "side";
  return "details";
}

export function photosForView(images: string[], view: PhotoView, cover: string) {
  const matched = images.filter((url) => photoView(url) === view);
  const fallback = [cover, ...images].filter((url, i, list) => Boolean(url) && list.indexOf(url) === i);
  return { images: matched.length ? matched : fallback, available: matched.length > 0 };
}