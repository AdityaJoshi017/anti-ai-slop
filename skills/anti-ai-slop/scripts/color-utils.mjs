// color-utils — tiny colour helpers shared by slop-scan.mjs and palette-check.mjs. No dependencies.

const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));

// Parse #rgb/#rgba/#rrggbb/#rrggbbaa, rgb()/rgba(), hsl()/hsla(). Returns {r,g,b} or null.
export function parseColor(v) {
  if (!v) return null;
  const s = String(v).trim().toLowerCase();
  let m = s.match(/^#([0-9a-f]{3,8})\b/);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split("").map((c) => c + c).join("");
    if (h.length !== 6 && h.length !== 8) return null;
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
  }
  m = s.match(/^rgba?\(\s*([\d.]+)%?[\s,]+([\d.]+)%?[\s,]+([\d.]+)%?/);
  if (m) return { r: clamp(+m[1]), g: clamp(+m[2]), b: clamp(+m[3]) };
  m = s.match(/^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/);
  if (m) return fromHsl(+m[1], +m[2], +m[3]);
  return null;
}

export function fromHsl(h, s, l) {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return { r: clamp(f(0) * 255), g: clamp(f(8) * 255), b: clamp(f(4) * 255) };
}

export function toHsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s: s * 100, l: l * 100 };
}

export const toHex = ({ r, g, b }) => "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("").toUpperCase();

const lum = ({ r, g, b }) => {
  const c = [r, g, b].map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

// Reflex families — the "tasteful" and "luxury" defaults and their cousins.
export function family(rgb) {
  const { h, s, l } = toHsl(rgb);
  if (l >= 85 && s >= 10 && h >= 25 && h <= 65) return "warm-cream / beige paper family (cream reflex, 'ledger beige' and cousins)";
  if (l >= 30 && l <= 62 && s >= 35 && h >= 8 && h <= 28) return "terracotta / rust family (cream + terracotta reflex)";
  if (l >= 38 && l <= 66 && s >= 55 && h >= 40 && h <= 53) return "gold";
  if (l >= 35 && l <= 75 && s >= 45 && h >= 235 && h <= 290) return "indigo / violet family (purple-gradient reflex)";
  return null;
}

// Collect custom properties: [[name, {value, file, line}]], first declaration wins (prefers :root order in practice).
export function collectTokens(fileTexts) {
  const map = new Map();
  for (const [file, text] of fileTexts) {
    text.split(/\r?\n/).forEach((line, i) => {
      const re = /(--[\w-]+)\s*:\s*([^;{}]+)/g;
      let m;
      while ((m = re.exec(line))) if (!map.has(m[1])) map.set(m[1], { value: m[2].trim(), file, line: i + 1 });
    });
  }
  return map;
}

// Resolve var() chains; look in `map` first, then in `fallback` (e.g. same file first, then the whole project).
export function resolveToken(map, name, depth = 0, fallback = null) {
  const t = map.get(name) ?? fallback?.get(name);
  if (!t || depth > 10) return null;
  const m = t.value.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*([^)]+))?\)/);
  if (m) return resolveToken(map, m[1], depth + 1, fallback) ?? (m[2] ? m[2].trim() : null);
  return t.value;
}
