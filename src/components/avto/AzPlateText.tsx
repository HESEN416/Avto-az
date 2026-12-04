import { AZ_PLATE_GLYPHS } from "@/lib/az-plate-glyphs";

/** Fixed-height outlined lettering shared by previews and exported SVG/PNG. */
export function AzPlateText({ text, x, y, width, height }: { text: string; x: number; y: number; width: number; height: number }) {
  const chars = [...text];
  const gap = 7;
  const cell = (width - gap * Math.max(0, chars.length - 1)) / Math.max(1, chars.length);
  return (
    <g aria-label={text}>
      {chars.map((char, i) => {
        const glyph = AZ_PLATE_GLYPHS[char];
        if (!glyph) return null;
        const [left, bottom, right, top] = glyph.bounds;
        const reference = AZ_PLATE_GLYPHS["0"];
        const normalWidth = reference ? reference.bounds[2] - reference.bounds[0] : right - left;
        // A narrow “1” stays narrow instead of being stretched to the width of “0”.
        const sx = cell / Math.max(normalWidth, right - left), sy = height / (top - bottom);
        const inset = (cell - (right - left) * sx) / 2;
        return <path key={`${i}-${char}`} d={glyph.d} transform={`translate(${x + i * (cell + gap) + inset - left * sx} ${y + top * sy}) scale(${sx} ${-sy})`} />;
      })}
    </g>
  );
}
