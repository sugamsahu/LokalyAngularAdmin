/** Relative luminance of a #rgb / #rrggbb colour (WCAG 2), or null if not a hex colour. */
function luminance(hex: string): number | null {
  const m = String(hex).trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.substr(i, 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Darkens `colour` step by step until text in `textColour` on it reaches
 * 4.5 : 1. Colours that already pass, light text colours that are not hex, or
 * dark button text (where darkening would not help) are returned unchanged.
 */
export function readableBrandColour(colour: string, textColour: string): string {
  const text = luminance(textColour);
  const bg = luminance(colour);
  if (text == null || bg == null || text < 0.5) return colour;
  const ratio = (l: number) => (text + 0.05) / (l + 0.05);
  if (ratio(bg) >= 4.5) return colour;
  const h = colour.trim().replace(/^#/, '');
  const full = h.length === 3 ? h.replace(/./g, (c) => c + c) : h;
  let [r, g, b] = [0, 2, 4].map((i) => parseInt(full.substr(i, 2), 16));
  for (let step = 0; step < 100; step++) {
    r = Math.round(r * 0.97); g = Math.round(g * 0.97); b = Math.round(b * 0.97);
    const out = '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
    if (ratio(luminance(out)!) >= 4.5) return out;
  }
  return colour;
}
