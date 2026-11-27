"use client";

import { useEffect, useRef } from "react";

/**
 * Two hands reach toward each other, drawn live as an LED halftone:
 * horizontal scanline rows of dots whose size comes from a greyscale photo sheet.
 * Every hand periodically glitch-dissolves dot by dot into a second pose and back.
 */

const SHEET_SRC =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261030_025250_100df7b8-31fd-4614-aa4a-c1b7d5b6b273.png&w=1600&q=85";

/** Tile rects as fractions of the sheet's width/height: [x, y, w, h]. */
const SRC = {
  LA: [0, 0.06, 0.47, 0.4],
  RA: [0.53, 0.06, 0.47, 0.4],
  LB: [0, 0.55, 0.47, 0.4],
  RB: [0.53, 0.55, 0.47, 0.4],
} as const;

type TileKey = keyof typeof SRC;

const TILE_W = 420;
const LOOP = 20;
const LEVELS = [0, 0.26, 0.52, 0.78, 1] as const;
const DOT = "#FF5A36";
const PAPER = "#ffffff";

function hash(a: number, b: number) {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function smooth(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

function mixAt(t: number, on: number, off: number, dur: number) {
  return smooth(on, on + dur, t) * (1 - smooth(off, off + dur, t));
}

declare global {
  interface Window {
    /** Deterministic hook for recorders: drives the animation with an explicit time. */
    __render?: (seconds: number) => void;
  }
}

export function DotMatrixHands() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const node = canvasRef.current;
    if (!node) return;
    const scene = node.getContext("2d");
    if (!scene) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // One pixel per dot — both poses live in their own tiny field canvas.
    const fieldA = document.createElement("canvas");
    const fieldB = document.createElement("canvas");
    const faNode = fieldA.getContext("2d", { willReadFrequently: true });
    const fbNode = fieldB.getContext("2d", { willReadFrequently: true });
    if (!faNode || !fbNode) return;

    // Explicitly typed so the per-frame helpers keep the non-null narrowing.
    const canvas: HTMLCanvasElement = node;
    const ctx: CanvasRenderingContext2D = scene;
    const fa: CanvasRenderingContext2D = faNode;
    const fb: CanvasRenderingContext2D = fbNode;

    const tiles = new Map<TileKey, HTMLCanvasElement>();

    let W = 0;
    let H = 0;
    let dpr = 1;
    let step = 6;
    let rowStep = 12;
    let cols = 0;
    let rows = 0;
    let radius = 3;
    let portrait = false;
    let seeds = new Float32Array(0);
    let rowShift = new Int32Array(0);
    const buckets: number[][] = [[], [], [], []];

    let ready = false;
    let playing = false;
    let inView = true;
    let raf = 0;
    let clock = 0;
    let startedAt = 0;

    function buildTiles(img: HTMLImageElement) {
      (Object.keys(SRC) as TileKey[]).forEach((key) => {
        const [fx, fy, fw, fh] = SRC[key];
        const sw = img.naturalWidth * fw;
        const sh = img.naturalHeight * fh;
        if (sw <= 0 || sh <= 0) return;

        const tile = document.createElement("canvas");
        tile.width = TILE_W;
        tile.height = Math.max(1, Math.round((TILE_W * sh) / sw));

        const tc = tile.getContext("2d");
        if (!tc) return;
        tc.imageSmoothingEnabled = true;
        tc.imageSmoothingQuality = "high";
        tc.drawImage(
          img,
          img.naturalWidth * fx,
          img.naturalHeight * fy,
          sw,
          sh,
          0,
          0,
          tile.width,
          tile.height,
        );
        tiles.set(key, tile);
      });

      ready = tiles.size === 4;
    }

    function drawHand(
      field: CanvasRenderingContext2D,
      key: TileKey,
      left: boolean,
      t: number,
      ph: number,
    ) {
      const tile = tiles.get(key);
      if (!tile) return;

      const a = (2 * Math.PI * t) / LOOP;
      const hw = W * (portrait ? 0.52 : 0.44);
      const hh = hw * ((0.4 * 1520) / (0.47 * 2688));
      const cy = H * (portrait ? 0.66 : 0.54);
      const reach = (0.035 * Math.sin(a + ph) + 0.012 * Math.sin(2 * a + 1.3 + ph)) * W;
      const scale = 1 + 0.07 * Math.sin(a + 0.9 + ph);
      const rot = (left ? 1 : -1) * 0.045 * Math.sin(a + 2.1 + ph);
      const x = left ? reach - W * 0.085 : W - hw + W * 0.085 - reach;
      const pivotX = left ? 0 : W;

      field.save();
      field.scale(cols / W, rows / H);
      field.translate(pivotX, cy);
      field.rotate(rot);
      field.scale(scale, scale);
      field.translate(-pivotX, -cy);
      field.imageSmoothingEnabled = true;
      field.imageSmoothingQuality = "high";
      field.drawImage(tile, x, cy - hh / 2, hw, hh);
      field.restore();
    }

    function paint(tRaw: number) {
      if (!ready || cols === 0 || rows === 0) return;

      const t = ((tRaw % LOOP) + LOOP) % LOOP;
      clock = t;

      for (const field of [fa, fb]) {
        if (!field) continue;
        field.setTransform(1, 0, 0, 1, 0, 0);
        field.fillStyle = PAPER;
        field.fillRect(0, 0, cols, rows);
      }

      // Counter-phase so the hands reach toward each other.
      drawHand(fa, "LA", true, t, 0);
      drawHand(fa, "RA", false, t, Math.PI);
      drawHand(fb, "LB", true, t, 0);
      drawHand(fb, "RB", false, t, Math.PI);

      const poseA = fa.getImageData(0, 0, cols, rows).data;
      const poseB = fb.getImageData(0, 0, cols, rows).data;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = DOT;

      const mL = mixAt(t, 6.2, 14.6, 1.6);
      const mR = mixAt(t, 2.4, 10.4, 1.6);
      const tick = Math.floor(t * 7);
      const half = cols / 2;
      const quietX = portrait ? 0.44 : 0.2;
      const quietY = portrait ? 0.33 : 0.385;

      for (let j = 0; j < rows; j += 1) {
        rowShift[j] = hash(j, tick) > 0.965 ? Math.round((hash(tick, j) - 0.5) * 8) : 0;
      }

      for (let j = 0; j < rows; j += 1) {
        const y = (j + 0.5) * rowStep;
        const ey = (y / H - quietY) / 0.085;
        const shift = rowShift[j];
        const rowOffset = j * cols;

        for (let i = 0; i < cols; i += 1) {
          const seed = seeds[rowOffset + i];
          const m = i < half ? mL : mR;
          const shifted = i - shift;
          const si = shifted < 0 ? 0 : shifted > cols - 1 ? cols - 1 : shifted;
          const px = (rowOffset + si) * 4;

          const lum = (seed < m ? poseB[px] : poseA[px]) / 255;
          let v = (1 - lum - 0.06) / 0.44;
          if (v <= 0) continue;
          if (v > 1) v = 1;

          v *= 0.86 + 0.14 * Math.sin(t * 3.2 + seed * 40);

          // Fingertips dissolve just before the CTA and never touch.
          const cx = Math.abs((i + 0.5) / cols - 0.5);
          v *= smooth(0.035, 0.11, cx);

          // Copy quiet zone — no dots cross the headline/subline.
          const ex = cx / quietX;
          v *= smooth(0.85, 1.25, Math.sqrt(ex * ex + ey * ey));
          if (v <= 0) continue;

          if (m > 0.001 && m < 0.999) {
            const d = Math.abs(seed - m);
            if (d < 0.12) {
              v *= d / 0.12;
              if (hash(i + tick, j) <= 0.4) v *= 0.3;
            }
          }
          if (v <= 0) continue;

          let level = 0;
          for (let k = LEVELS.length - 1; k >= 0; k -= 1) {
            if (v >= LEVELS[k] - 0.16) {
              level = k;
              break;
            }
          }
          if (level === 0) continue;

          buckets[level - 1].push((i + 0.5) * step, y);
        }
      }

      for (let level = 1; level <= 4; level += 1) {
        const pts = buckets[level - 1];
        if (pts.length === 0) continue;
        const r = radius * (level === 1 ? 0.38 : LEVELS[level]);
        ctx.beginPath();
        for (let k = 0; k < pts.length; k += 2) {
          ctx.moveTo(pts[k] + r, pts[k + 1]);
          ctx.arc(pts[k], pts[k + 1], r, 0, Math.PI * 2);
        }
        ctx.fill();
        pts.length = 0;
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));

      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);

      step = Math.max(5, W / 215);
      rowStep = step * 2.05;
      cols = Math.ceil(W / step);
      rows = Math.ceil(H / rowStep);
      radius = step * 0.47;
      portrait = H > W;

      fieldA.width = cols;
      fieldA.height = rows;
      fieldB.width = cols;
      fieldB.height = rows;

      seeds = new Float32Array(cols * rows);
      for (let j = 0; j < rows; j += 1) {
        for (let i = 0; i < cols; i += 1) {
          seeds[j * cols + i] = 0.55 * hash(i, j) + 0.45 * hash(j * 3.1, 7.7);
        }
      }
      rowShift = new Int32Array(rows);

      paint(clock);
    }

    function frame(now: number) {
      if (!playing) return;
      paint((now - startedAt) / 1000);
      raf = requestAnimationFrame(frame);
    }

    function play() {
      if (playing || !ready || reduceMotion || !inView || document.hidden) return;
      playing = true;
      startedAt = performance.now() - clock * 1000;
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      playing = false;
      cancelAnimationFrame(raf);
    }

    function onVisibility() {
      if (document.hidden) stop();
      else play();
    }

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => {
            resize();
          });
    resizeObserver?.observe(canvas);

    const viewObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            if (inView) play();
            else stop();
          });

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => {
      buildTiles(img);
      resize();
      if (reduceMotion) paint(1.2);
      else play();
    };
    img.src = SHEET_SRC;

    resize();
    document.addEventListener("visibilitychange", onVisibility);
    viewObserver?.observe(canvas);
    window.__render = (seconds: number) => paint(seconds);

    return () => {
      stop();
      resizeObserver?.disconnect();
      viewObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      img.onload = null;
      delete window.__render;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 block h-full w-full"
    />
  );
}
