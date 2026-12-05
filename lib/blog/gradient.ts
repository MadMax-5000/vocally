/**
 * Deterministic cover art for a blog post: the slug is hashed into a soft mesh
 * gradient, so the same post always gets the same image with nothing stored.
 * Palettes are violet/blue/green/pink on purpose — the blog never uses orange.
 */
const PALETTES: readonly [base: string, blobA: string, blobB: string][] = [
  ["#6d5ef0", "#b9a6ff", "#4f7df3"],
  ["#4fb8d8", "#c8f7e6", "#6d8dfb"],
  ["#6d8dfb", "#ffb6d5", "#a78bfa"],
  ["#5b8def", "#bfe3ff", "#8f7bf5"],
  ["#8b7bf0", "#f0abfc", "#6ea8ff"],
  ["#3f9ec4", "#d7f5ff", "#7f8cf5"],
];

/** FNV-1a: small, stable across runs and platforms. */
function hash(seed: string): number {
  let value = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    value ^= seed.charCodeAt(index);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

export function blogGradient(seed: string): string {
  const value = hash(seed);
  const [base, blobA, blobB] = PALETTES[value % PALETTES.length];
  const ax = 15 + ((value >>> 3) % 70);
  const ay = 10 + ((value >>> 9) % 55);
  const bx = 10 + ((value >>> 15) % 80);
  const by = 35 + ((value >>> 21) % 55);

  return [
    `radial-gradient(90% 80% at ${ax}% ${ay}%, ${blobA} 0%, transparent 65%)`,
    `radial-gradient(85% 95% at ${bx}% ${by}%, ${blobB} 0%, transparent 70%)`,
    `linear-gradient(160deg, ${base} 0%, ${blobB} 55%, ${base} 100%)`,
  ].join(", ");
}
