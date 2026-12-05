import type { GradientConfig } from "hazeglow";

/**
 * Deterministic Hazeglow mesh for a blog post: the slug becomes the seed, so the
 * same post always gets the same animated cover. Base look (mesh + glass + grain)
 * stays fixed; palette and mesh points are what vary. No orange on the blog.
 */
const PALETTES: readonly (readonly string[])[] = [
  ["#7c5cff", "#b18cff", "#8a8f9a", "#4b6a9b", "#131a2e"], // violet
  ["#2fd6c3", "#7fe8ff", "#9aa7a3", "#3d7d8f", "#0e1e2a"], // teal
  ["#ff6fa8", "#c084fc", "#a9a39c", "#5b6f8a", "#1d2c44"], // rose
  ["#8ae05a", "#5ddfd0", "#a3b0a0", "#4f7a6a", "#101f1c"], // lime
  ["#3f8cff", "#8fc7ff", "#a9b1bd", "#5b6f8a", "#141c2b"], // steel blue
  ["#a855f7", "#f472b6", "#a9a39c", "#5b6f8a", "#1d2c44"], // plum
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

/** Same PRNG Hazeglow uses, inlined so this module stays free of the WebGL bundle. */
function mulberry32(input: number): () => number {
  let state = input >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function blogGradientConfig(seed: string): GradientConfig {
  const value = hash(seed);
  const palette = PALETTES[value % PALETTES.length];
  const random = mulberry32(value);

  const mesh: GradientConfig["mesh"] = Array.from({ length: 7 }, (_, index) => [
    Math.round(random() * 1000) / 1000,
    Math.round(random() * 1000) / 1000,
    palette[index % palette.length],
  ]);

  return {
    version: 1,
    seed: value,
    shape: "mesh",
    center: [0.409, 0.527],
    size: [0.525, 0.834],
    roundness: 0.404,
    softness: 0.55,
    rotation: 0,
    rampDirection: 0.7,
    angle: 86,
    warp: 0.645,
    warpScale: 0.953,
    palette: [...palette],
    background: "#000000",
    mesh,
    grain: 0.495,
    motion: "drift",
    speed: 1,
    loop: 0,
    hover: 0,
    hoverMode: "pull",
    effect: "glass",
    effectSize: 28,
    effectAmount: 0.6,
  };
}
