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
        const sx = cell / (right - left), sy = height / (top - bottom);
        return <path key={`${i}-${char}`} d={glyph.d} transform={`translate(${x + i * (cell + gap) - left * sx} ${y + top * sy}) scale(${sx} ${-sy})`} />;
      })}
    </g>
  );
}
