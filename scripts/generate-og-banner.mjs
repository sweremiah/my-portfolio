import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as fontkit from "fontkit";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

const WIDTH = 1200;
const HEIGHT = 630;
const PIXEL = 4; // clean 4×4 pixel blocks (300 × 158 grid) for crisp downscaling to 600px / 300px
const COLS = Math.ceil(WIDTH / PIXEL);
const ROWS = Math.ceil(HEIGHT / PIXEL);

const NAME_FONT_PATH = join(ROOT, "scripts", "fonts", "Caveat-Bold.ttf");
const SANS_FONT_PATH = join(ROOT, "scripts", "fonts", "DMSans-Variable.woff2");
const OG_OUT = join(ROOT, "app", "opengraph-image.png");
const TWITTER_OUT = join(ROOT, "app", "twitter-image.png");
const PREVIEW_OUT =
  "C:\\Users\\IT DEV\\.gemini\\antigravity\\brain\\7fe9396e-f009-4fe7-9566-3e9f935d75c8\\scratch\\og-twitter-preview.png";
const MOBILE_PREVIEW_OUT =
  "C:\\Users\\IT DEV\\.gemini\\antigravity\\brain\\7fe9396e-f009-4fe7-9566-3e9f935d75c8\\scratch\\og-mobile-400px.jpg";

// 4×4 Bayer ordered dithering matrix (0..15 / 16)
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

// Portfolio dark-mode tokens (app/globals.css .dark & DeveloperCoffeeSprite.tsx)
const VOID_RGB = [20, 17, 15]; // #14110f --folio-paper / --folio-canvas

// Soft muted stone-gray steam palette (matches fill-muted/* in DeveloperCoffeeSprite.tsx, zero orange)
const STEAM_PALETTE = [
  VOID_RGB,        // #14110f warm espresso charcoal void
  [36, 32, 29],    // #24201d faint vapor shadow
  [64, 58, 53],    // #403a35 soft mist
  [106, 98, 91],   // #6a625b mid translucent haze
  [166, 157, 147], // #a69d93 --folio-muted
  [224, 217, 208], // #e0d9d0 pale warm-linen vapor crest
];

// Matte stoneware ceramic palette (matches mug #f5f0e8 / #e7dfd3 / #a69d93 in DeveloperCoffeeSprite.tsx)
const CERAMIC_PALETTE = [
  VOID_RGB,        // #14110f void
  [54, 46, 40],    // #362e28 deep glaze shadow
  [104, 92, 82],   // #685c52 shaded ceramic
  [162, 149, 136], // #a29588 warm stone midtone
  [218, 208, 196], // #dad0c4 soft cream glaze
  [245, 240, 232], // #f5f0e8 --folio-ink porcelain highlight
];

// Rich espresso & crema strictly inside the mug opening (anchored at #6f4e37)
const COFFEE_PALETTE = [
  VOID_RGB,        // #14110f void
  [44, 26, 15],    // #2c1a0f dark roast espresso
  [111, 78, 55],   // #6f4e37 exact coffee hex from DeveloperCoffeeSprite.tsx
  [168, 112, 66],  // #a87042 warm crema
  [216, 178, 138], // #d8b28a microfoam highlight
  [245, 236, 224], // #f5ece0 specular sheen
];

// --- Deliberately deeper cropped 3/4 coffee mug (upper lip, espresso & crema, upper arch of handle) ---
const MUG = {
  cx: 928,
  rimY: 524,
  rx: 142,
  ry: 46,
  irx: 125,
  iry: 35,
  coffeeDrop: 9,
  handleCx: 1056,
  handleCy: 598,
  handleRx: 64,
  handleRy: 48,
  handleInnerRx: 34,
  handleInnerRy: 25,
};

// --- Deterministic seeded 2D value noise & fBM ---
function hash2D(ix, iy) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + 1442695041;
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function smoothstep(t) {
  return t * t * (3 - 2 * t);
}

function clamp(v, lo = 0, hi = 1) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function valueNoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smoothstep(x - ix);
  const fy = smoothstep(y - iy);

  const v00 = hash2D(ix, iy);
  const v10 = hash2D(ix + 1, iy);
  const v01 = hash2D(ix, iy + 1);
  const v11 = hash2D(ix + 1, iy + 1);

  return lerp(lerp(v00, v10, fx), lerp(v01, v11, fx), fy);
}

function fbm(x, y, octaves = 5) {
  let value = 0;
  let amp = 0.52;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    value += amp * valueNoise(x * freq, y * freq);
    norm += amp;
    const nx = x * 1.6 - y * 1.2;
    const ny = x * 1.2 + y * 1.6;
    x = nx + 17.3;
    y = ny + 9.7;
    amp *= 0.5;
  }
  return value / norm;
}

function gaussian(x, mu, sigma) {
  const d = (x - mu) / sigma;
  return Math.exp(-0.5 * d * d);
}

// --- Soft, wavy, asymmetrical steam wisps rising upward with gentle rightward breeze drift ---
const STEAM_WISPS = [
  { off: -46, amp: 28, freq: 1.75, phase: 0.35, w: 20, maxH: 0.80, s: 0.78 },
  { off: 6, amp: 44, freq: 2.05, phase: 2.15, w: 24, maxH: 1.0, s: 0.90 },
  { off: 50, amp: 34, freq: 2.25, phase: 4.10, w: 18, maxH: 0.72, s: 0.70 },
];

function breezeDriftX(h) {
  return 44 * Math.pow(Math.max(0, h), 1.3);
}

function verticalSteamField(nx, ny, x, y) {
  if (y > MUG.rimY + 12) {
    return { density: 0, h: 0, nLarge: 0, nFine: 0 };
  }

  // Height above the espresso surface: 0 at rim -> 1 near top edge
  const h = clamp((MUG.rimY - y) / 480, 0, 1.15);
  const drift = breezeDriftX(h);

  // Lazy broad convective sway following a gentle rightward drift
  const spineX =
    MUG.cx +
    drift +
    Math.sin(h * Math.PI * 1.75 + 0.6) * 28 * Math.min(1, h * 1.4);

  // Widens gently into soft, diffused humidity as it rises
  const halfWidth = 84 + Math.pow(Math.min(1, h), 0.9) * 92;

  // Soft low-frequency domain warp for organic curling vapor (no spiky vertical streaks)
  const warpX = (fbm(nx * 3.8 + 1.9, ny * 2.0 + 0.7, 4) - 0.5) * (46 + h * 108);
  const warpY = (fbm(nx * 3.2 + 6.3, ny * 2.2 + 3.4, 4) - 0.5) * (24 + h * 36);
  const u = (x + warpX) / WIDTH;
  const v = (y + warpY) / HEIGHT;

  const nLarge = fbm(u * 4.2 + 2.1, v * 2.4 + 1.4, 5);
  const nMid = fbm(u * 7.2 + 5.7, v * 4.0 + 3.2, 4);
  const nFine = fbm(u * 12.0 + 1.3, v * 6.0 + 7.1, 3);

  // Very soft translucent haze right over the cup tying the wisps together
  const dx = Math.abs(x + warpX * 0.55 - spineX) / halfWidth;
  const radialBody = Math.exp(-dx * dx * 2.1) * 0.22;

  // Asymmetrical, undulating vapor ribbons with airy gaps between curls
  let ribbonAcc = 0;
  for (const f of STEAM_WISPS) {
    const lh = h / f.maxH;
    if (lh > 1.06) continue;
    const fx =
      MUG.cx +
      breezeDriftX(h) +
      f.off * (1 + lh * 0.42) +
      Math.sin(lh * Math.PI * f.freq + f.phase) * f.amp * (0.25 + lh * 0.92);
    const fw = f.w * (0.82 + lh * 1.45);
    const fd = Math.abs(x + warpX * 0.42 - fx) / fw;
    if (fd > 2.6) continue;
    const wispFadeIn = smoothstep(clamp(lh / 0.14, 0, 1));
    const wispFadeOut = smoothstep(clamp((1.06 - lh) / 0.48, 0, 1));
    const env = Math.exp(-fd * fd * 1.85) * wispFadeIn * wispFadeOut * f.s;
    ribbonAcc = 1 - (1 - ribbonAcc) * (1 - env);
  }

  // Smooth rise just above the espresso surface, fading cleanly to transparent near top
  const riseIn = smoothstep(clamp((MUG.rimY - 2 - y) / 38, 0, 1));
  const topFade = Math.pow(clamp(1 - h * 0.96, 0, 1), 1.25);
  const coolOut = topFade * smoothstep(clamp((y - 28) / 115, 0, 1));
  const rightMargin = smoothstep(clamp((WIDTH - 20 - x) / 115, 0, 1));
  const leftMargin = smoothstep(clamp((x - 660) / 170, 0, 1));

  // Soft cloudy breakup preserving graceful undulating wisps
  const turb = clamp(0.52 + nLarge * 0.48 + (nMid - 0.5) * 0.24 + (nFine - 0.5) * 0.10, 0, 1.08);
  const raw = Math.max(radialBody, ribbonAcc) * turb;
  const density = clamp(raw * riseIn * coolOut * rightMargin * leftMargin, 0, 0.98);

  return { density, h, nLarge, nFine };
}

// --- Foreground delicate translucent wisps curling off the espresso surface ---
function foregroundSteamIntensity(x, y) {
  if (y > MUG.rimY + 12 || y < 120) return 0;
  const h = clamp((MUG.rimY + 6 - y) / 420, 0, 1);

  let acc = 0;
  for (const w of STEAM_WISPS) {
    if (h > w.maxH) continue;
    const localH = h / w.maxH;
    const drift = breezeDriftX(h);
    const warp = (fbm(x * 0.012 + w.phase, y * 0.008 + w.off * 0.02, 3) - 0.5) * (20 + localH * 42);
    const wx =
      MUG.cx +
      drift +
      w.off * (1 + localH * 0.45) +
      Math.sin(localH * Math.PI * w.freq + w.phase) * w.amp * (0.24 + localH * 0.85);
    const width = w.w * (0.68 + localH * 1.45);
    const d = Math.abs(x + warp * 0.5 - wx) / width;
    if (d > 2.4) continue;

    const profile = Math.exp(-d * d * 1.65);
    const fadeIn = smoothstep(clamp(localH / 0.18, 0, 1));
    const fadeOut = Math.pow(clamp(1 - localH, 0, 1), 1.65);
    const breakNoise = fbm(x * 0.018 + w.phase, y * 0.010 + w.off * 0.03, 3);
    const val = profile * fadeIn * fadeOut * w.s * 0.56 * (0.45 + breakNoise * 0.72);
    acc = 1 - (1 - acc) * (1 - clamp(val, 0, 1));
  }

  return clamp(acc, 0, 0.85);
}

// --- 3/4-perspective deeply cropped coffee mug pixel evaluator ---
function mugRadiusAtY(y) {
  const t = clamp((y - MUG.rimY) / 140, 0, 1);
  return MUG.rx * (1 - 0.05 * t);
}

function sampleMugPixel(x, y) {
  const dx = x - MUG.cx;
  const dyRim = y - MUG.rimY;

  const outerRimDist = Math.hypot(dx / MUG.rx, dyRim / MUG.ry);
  const innerRimDist = Math.hypot(dx / MUG.irx, dyRim / MUG.iry);

  const dyCoffee = y - (MUG.rimY + MUG.coffeeDrop);
  const coffeeDist = Math.hypot(dx / (MUG.irx - 1), dyCoffee / (MUG.iry - 1));

  // Inside the mug opening
  if (innerRimDist <= 1.0) {
    if (coffeeDist <= 1.0) {
      const r = coffeeDist;
      const nx = dx / MUG.irx;
      const ny = dyCoffee / MUG.iry;
      const swirlNoise = fbm(nx * 3.8 + 2.3, ny * 3.8 + 5.7, 4);
      const microNoise = fbm(nx * 9.5 + 1.1, ny * 9.5 + 3.4, 3);

      const cremaRing = Math.exp(-Math.pow((r - 0.88) / 0.16, 2)) * (0.78 + swirlNoise * 0.42);
      const swirlAngle = Math.atan2(ny, nx) + r * 2.4;
      const swirlRibbon =
        Math.exp(-Math.pow((Math.sin(swirlAngle) + 0.15) / 0.42, 2)) *
        gaussian(r, 0.46, 0.25) *
        clamp(swirlNoise * 1.45 - 0.22, 0, 1) *
        0.58;
      const sheen = gaussian(nx, -0.34, 0.28) * gaussian(ny, -0.18, 0.22) * 0.36;
      const meniscus = Math.exp(-Math.pow((r - 0.96) / 0.045, 2)) * clamp(-nx * 0.6 + 0.4, 0, 1) * 0.44;

      const lum = clamp(
        0.14 +
          (microNoise - 0.5) * 0.06 +
          cremaRing * 0.62 +
          swirlRibbon +
          sheen +
          meniscus,
        0.07,
        0.92
      );
      return { lum, kind: "coffee" };
    }

    const wallT = clamp((y - (MUG.rimY - MUG.iry)) / 24, 0, 1);
    const nx = dx / MUG.irx;
    const innerLight = clamp(0.32 + nx * 0.24 + (1 - wallT) * 0.20, 0.24, 0.72);
    return { lum: innerLight, kind: "inner-wall" };
  }

  // Thick porcelain top rim lip
  if (outerRimDist <= 1.0) {
    const nx = dx / MUG.rx;
    const ny = dyRim / MUG.ry;
    const frontFactor = clamp((ny + 1) * 0.5, 0, 1);
    const rimLight =
      0.66 +
      clamp(-nx * 0.16, -0.14, 0.16) +
      (1 - frontFactor) * 0.04;
    return { lum: clamp(rimLight, 0.50, 0.86), kind: "rim" };
  }

  // Exterior mug body (warm matte stoneware glaze)
  if (y >= MUG.rimY) {
    const bodyRx = mugRadiusAtY(y);
    if (Math.abs(dx) <= bodyRx) {
      const nx = dx / bodyRx;
      const cosTheta = Math.sqrt(Math.max(0, 1 - nx * nx));
      const diffuse = clamp(-nx * 0.52 + cosTheta * 0.48 + 0.14, 0, 1);

      const spec = Math.exp(-Math.pow((nx + 0.48) / 0.22, 2)) * 0.19;
      const rimBounce = Math.exp(-Math.pow((nx - 0.91) / 0.11, 2)) * 0.15;

      const frontRimY = MUG.rimY + MUG.ry * cosTheta;
      const underLipDist = y - frontRimY;
      const underLipShadow =
        underLipDist >= 0 && underLipDist < 18
          ? (1 - underLipDist / 18) * 0.14
          : 0;

      const glaze = (fbm(nx * 4.5 + 3.1, y * 0.015 + 1.4, 3) - 0.5) * 0.07;

      const lum = clamp(
        0.16 + diffuse * 0.56 + spec + rimBounce - underLipShadow + glaze,
        0.12,
        0.88
      );
      return { lum, kind: "body" };
    }
  }

  // Curved ceramic ear-handle on the right side (cropped intentionally at bottom edge)
  if (x >= MUG.cx + mugRadiusAtY(y) - 8) {
    const hdx = x - MUG.handleCx;
    const hdy = y - MUG.handleCy;
    const outerH = Math.hypot(hdx / MUG.handleRx, hdy / MUG.handleRy);
    const innerH = Math.hypot(hdx / MUG.handleInnerRx, hdy / MUG.handleInnerRy);

    if (outerH <= 1.0 && innerH >= 1.0) {
      const ringT = clamp((outerH - 0.52) / 0.48, 0, 1);
      const topLight = clamp((-hdy / MUG.handleRy) * 0.55 + 0.45, 0, 1);
      const edgeHighlight = Math.sin(clamp((innerH - 1) * 2.2, 0, Math.PI)) * 0.12;
      const attachShadow =
        clamp((x - (MUG.cx + mugRadiusAtY(y))) / 24, 0, 1) * 0.25 + 0.75;
      const lum = clamp((0.20 + topLight * 0.46 + (1 - ringT) * 0.12 + edgeHighlight) * attachShadow, 0.14, 0.84);
      return { lum, kind: "handle" };
    }
  }

  return null;
}

function sampleOrderedDither(value, bayer, palette) {
  if (value <= 0.012) return palette[0];
  const n = palette.length - 1;
  const scaled = clamp(value, 0, 0.9999) * n;
  const idx = Math.min(n - 1, Math.floor(scaled));
  const frac = scaled - idx;
  const threshold = bayer * 0.92 + 0.04;
  return frac > threshold ? palette[idx + 1] : palette[idx];
}

function renderDitheredBaseBuffer() {
  const rgba = Buffer.alloc(WIDTH * HEIGHT * 4);

  const steamField = new Float32Array(COLS * ROWS);
  const hField = new Float32Array(COLS * ROWS);
  const largeField = new Float32Array(COLS * ROWS);
  const fineField = new Float32Array(COLS * ROWS);

  for (let py = 0; py < ROWS; py++) {
    const y = (py + 0.5) * PIXEL;
    const ny = y / HEIGHT;
    for (let px = 0; px < COLS; px++) {
      const x = (px + 0.5) * PIXEL;
      const nx = x / WIDTH;
      const sample = verticalSteamField(nx, ny, x, y);
      const i = py * COLS + px;
      steamField[i] = sample.density;
      hField[i] = sample.h;
      largeField[i] = sample.nLarge;
      fineField[i] = sample.nFine;
    }
  }

  for (let py = 0; py < ROWS; py++) {
    const y = (py + 0.5) * PIXEL;
    const bayerRow = BAYER_4X4[py & 3];

    for (let px = 0; px < COLS; px++) {
      const x = (px + 0.5) * PIXEL;
      const bayer = bayerRow[px & 3];
      const i = py * COLS + px;
      const steam = steamField[i];
      const h = hField[i];

      // --- Layer 1: Soft translucent wavy steam (warm stone vapor fading upward to #14110f) ---
      let lum = 0;
      let activePalette = STEAM_PALETTE;
      if (steam > 0.03) {
        const large = largeField[i];
        const fine = fineField[i];
        const softEdge = smoothstep(clamp((steam - 0.04) / 0.30, 0, 1));

        // Subtle legible stone vapor (~0.78 near mug) fading smoothly to transparent at top
        const verticalFade = Math.pow(clamp(1 - h * 0.92, 0, 1), 0.62);
        const bodyGlow =
          Math.pow(steam, 0.80) * 0.78 +
          Math.pow(large, 0.92) * 0.14 +
          (fine - 0.5) * 0.05;

        lum = clamp(bodyGlow * softEdge * (0.34 + 0.66 * verticalFade), 0, lerp(0.80, 0.32, clamp(h, 0, 1)));
      }

      // --- Layer 2: Deliberately deeper cropped 3/4 ceramic mug + rich #6f4e37 espresso ---
      const mugSample = sampleMugPixel(x, y);
      if (mugSample !== null) {
        lum = mugSample.lum;
        activePalette = mugSample.kind === "coffee" ? COFFEE_PALETTE : CERAMIC_PALETTE;
      }

      // --- Layer 3: Foreground delicate steam wisps using STEAM_PALETTE ---
      const wisp = foregroundSteamIntensity(x, y);
      if (wisp > 0.02) {
        const mask =
          mugSample?.kind === "rim"
            ? 0.08
            : mugSample?.kind === "coffee"
              ? 0.56
              : mugSample?.kind === "body" || mugSample?.kind === "handle"
                ? 0
                : 1;
        const steamAlpha = wisp * mask;
        if (steamAlpha > 0.01) {
          const steamTarget = clamp(0.42 + wisp * 0.34, 0, 0.74);
          if (mugSample?.kind === "coffee") {
            // Ordered-dither veil over dark espresso so vapor stays cool stone gray, not orange
            if (steamAlpha * 0.85 > bayer * 0.82 + 0.10) {
              activePalette = STEAM_PALETTE;
              lum = clamp(steamTarget, 0, 0.72);
            }
          } else if (mugSample?.kind === "rim") {
            lum = lerp(lum, Math.max(lum, steamTarget), clamp(steamAlpha * 0.35, 0, 0.35));
          } else {
            activePalette = STEAM_PALETTE;
            lum = lerp(lum, Math.max(lum, steamTarget), clamp(steamAlpha * 0.72, 0, 0.72));
          }
        }
      }

      const rgb = sampleOrderedDither(lum, bayer, activePalette);
      const r = rgb[0];
      const g = rgb[1];
      const b = rgb[2];
      const startX = px * PIXEL;
      const startY = py * PIXEL;
      const maxY = Math.min(HEIGHT, startY + PIXEL);
      const maxX = Math.min(WIDTH, startX + PIXEL);
      for (let yy = startY; yy < maxY; yy++) {
        let offset = (yy * WIDTH + startX) * 4;
        for (let xx = startX; xx < maxX; xx++) {
          rgba[offset] = r;
          rgba[offset + 1] = g;
          rgba[offset + 2] = b;
          rgba[offset + 3] = 255;
          offset += 4;
        }
      }
    }
  }

  return rgba;
}

// --- Convert text into exact kerning-aware vector SVG glyph paths via fontkit ---
function buildTextPaths(fontPath, text, fontSize, startX, baselineY, trackingEm = 0) {
  const font = fontkit.openSync(fontPath);
  const run = font.layout(text);
  const scale = fontSize / font.unitsPerEm;
  const trackingUnits = trackingEm * font.unitsPerEm;

  let cursorX = startX;
  const paths = [];

  for (let i = 0; i < run.glyphs.length; i++) {
    const glyph = run.glyphs[i];
    const pos = run.positions[i];
    const svgD = glyph.path.toSVG();

    if (svgD && svgD.trim().length > 0) {
      const gx = cursorX + pos.xOffset * scale;
      const gy = baselineY - pos.yOffset * scale;
      paths.push(
        `<path d="${svgD}" transform="translate(${gx.toFixed(2)}, ${gy.toFixed(2)}) scale(${scale.toFixed(6)}, ${(-scale).toFixed(6)})" />`
      );
    }

    cursorX += (pos.xAdvance + (i < run.glyphs.length - 1 ? trackingUnits : 0)) * scale;
  }

  return {
    markup: paths.join("\n      "),
    endX: cursorX,
    width: cursorX - startX,
  };
}

function buildOverlaySvg() {
  // Optically center-left 2-line lockup matching homepage h1 (Caveat Bold, tracking -0.01em)
  const name = buildTextPaths(NAME_FONT_PATH, "Jeremiah Manalang", 100, 78, 338, -0.01);
  const role = buildTextPaths(
    SANS_FONT_PATH,
    "Systems Developer & Solutions Engineer",
    30,
    78,
    408,
    -0.005
  );

  console.log(`Name width: ${name.width.toFixed(1)}px (endX=${name.endX.toFixed(1)})`);
  console.log(`Role width: ${role.width.toFixed(1)}px (endX=${role.endX.toFixed(1)})`);

  return `<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <!-- Line 1: Name — Caveat Bold 700 (#F5F0E8, folio-ink) -->
  <g fill="#f5f0e8">
    ${name.markup}
  </g>

  <!-- Line 2: Role — DM Sans (#C4BAB0 warm muted stone, crisp thumbnail legibility) -->
  <g fill="#c4bab0">
    ${role.markup}
  </g>
</svg>`;
}

// --- Mock X/Twitter card preview & 400px phone JPEG-80 downscale check ---
async function writeQaPreviews(bannerBuffer) {
  const padX = 24;
  const padTop = 24;
  const metaHeight = 44;
  const mockW = WIDTH + padX * 2;
  const mockH = HEIGHT + padTop + metaHeight + 16;

  const roundedMask = Buffer.from(
    `<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" rx="28" ry="28" fill="#ffffff" />
    </svg>`
  );

  const roundedBanner = await sharp(bannerBuffer)
    .ensureAlpha()
    .composite([{ input: roundedMask, blend: "dest-in" }])
    .png()
    .toBuffer();

  const chromeSvg = Buffer.from(
    `<svg width="${mockW}" height="${mockH}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${padX}" y="${padTop}" width="${WIDTH}" height="${HEIGHT}" rx="28" ry="28" fill="none" stroke="#2f3336" stroke-width="2" />
      <rect x="${padX + 26}" y="${padTop + HEIGHT - 68}" width="690" height="44" rx="10" ry="10" fill="#000000" fill-opacity="0.78" />
      <text x="${padX + 42}" y="${padTop + HEIGHT - 39}" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="600" fill="#e7e9ea">Jeremiah Manalang — Systems Developer &amp; Computer Engineer</text>
      <text x="${padX + 6}" y="${padTop + HEIGHT + 32}" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#71767b">From the-jeremiah-portfolio.vercel.app</text>
    </svg>`
  );

  mkdirSync(dirname(PREVIEW_OUT), { recursive: true });
  await sharp({
    create: { width: mockW, height: mockH, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 1 } },
  })
    .composite([
      { input: roundedBanner, left: padX, top: padTop },
      { input: chromeSvg, left: 0, top: 0 },
    ])
    .removeAlpha()
    .png()
    .toFile(PREVIEW_OUT);

  await sharp(bannerBuffer)
    .resize({ width: 400, kernel: "lanczos3" })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(MOBILE_PREVIEW_OUT);
}

async function main() {
  readFileSync(NAME_FONT_PATH);
  readFileSync(SANS_FONT_PATH);

  const rawRgba = renderDitheredBaseBuffer();
  const overlaySvg = Buffer.from(buildOverlaySvg());

  const finalBuffer = await sharp(rawRgba, {
    raw: { width: WIDTH, height: HEIGHT, channels: 4 },
  })
    .composite([{ input: overlaySvg, top: 0, left: 0 }])
    .removeAlpha()
    .png({ compressionLevel: 9, palette: false })
    .toBuffer();

  writeFileSync(OG_OUT, finalBuffer);
  copyFileSync(OG_OUT, TWITTER_OUT);

  await writeQaPreviews(finalBuffer);

  const meta = await sharp(OG_OUT).metadata();
  console.log(
    `Generated ${OG_OUT} (${meta.width}x${meta.height}, ${meta.channels}ch, ${(finalBuffer.length / 1024).toFixed(1)} KB)`
  );
  console.log(`Copied to ${TWITTER_OUT}`);
  console.log(`Wrote X mockup to ${PREVIEW_OUT}`);
  console.log(`Wrote 400px mobile JPEG-80 to ${MOBILE_PREVIEW_OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
