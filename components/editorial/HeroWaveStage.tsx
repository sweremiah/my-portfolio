"use client";

import { useEffect, useRef } from "react";

// 4x4 Bayer ordered dithering matrix (normalized 0..1)
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

type RGB = [number, number, number];

const DARK_STOPS: RGB[] = [
  [0, 0, 0],        // plain black (#000000) matching Hero background
  [14, 28, 52],     // deep midnight slate
  [28, 70, 132],    // ocean cobalt
  [72, 138, 228],   // signal sky-cobalt
  [212, 132, 92],   // warm horizon glint
];

const LIGHT_STOPS: RGB[] = [
  [255, 255, 255],  // pure white (#ffffff) matching light Hero background
  [219, 232, 250],  // pale mist blue
  [120, 172, 235],  // mid sky blue
  [35, 98, 196],    // deep cobalt
  [216, 126, 86],   // warm horizon glint
];

function samplePalette(stops: RGB[], t: number, bayer: number): RGB {
  if (t <= 0.008) return stops[0];
  const clamped = Math.max(0, Math.min(0.999, t + (bayer - 0.5) * 0.18));
  const scaled = clamped * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  return frac > bayer ? stops[idx + 1] : stops[idx];
}

export default function HeroWaveStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const PIXEL = 3;
    let cols = 0;
    let rows = 0;
    let imgData: ImageData | null = null;
    let rafId = 0;
    let lastFrame = 0;

    function resize() {
      if (!canvas) return;
      const rect = canvas.parentElement?.getBoundingClientRect();
      const w = Math.max(240, Math.floor((rect?.width ?? 740) / PIXEL));
      const h = Math.max(60, Math.floor((rect?.height ?? 228) / PIXEL));
      cols = w;
      rows = h;
      canvas.width = cols;
      canvas.height = rows;
      imgData = ctx!.createImageData(cols, rows);
    }

    function render(timeMs: number) {
      if (!ctx || !imgData) return;
      const isDark = document.documentElement.classList.contains("dark");
      const stops = isDark ? DARK_STOPS : LIGHT_STOPS;
      const data = imgData.data;
      const t = timeMs * 0.00055;

      for (let y = 0; y < rows; y++) {
        const ny = y / rows; // 0 = top, 1 = bottom behind bio
        const bayerRow = BAYER_4X4[y & 3];

        // Smooth envelope so waves fill the banner nicely before dissolving cleanly
        const verticalEnvelope = Math.pow(Math.max(0, 1 - ny * 0.92), 1.18);

        for (let x = 0; x < cols; x++) {
          const nx = x / cols;
          const bayer = bayerRow[x & 3];

          const wave1 = Math.sin(nx * 5.2 + t) * 0.16;
          const wave2 = Math.cos(nx * 9.5 - t * 1.3 + ny * 2.6) * 0.09;
          const wave3 = Math.sin((nx + ny) * 14.0 + t * 0.7) * 0.04;

          const val = Math.max(
            0,
            Math.min(1, (0.86 + wave1 + wave2 + wave3) * verticalEnvelope)
          );

          const [r, g, b] = samplePalette(stops, val, bayer);
          const idx = (y * cols + x) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);
    }

    function loop(now: number) {
      if (now - lastFrame >= 33) {
        lastFrame = now;
        render(now);
      }
      rafId = window.requestAnimationFrame(loop);
    }

    resize();
    render(1200);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      render(lastFrame || 1200);
    });
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    const themeObserver = new MutationObserver(() => {
      render(lastFrame || 1200);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[155px] w-full overflow-hidden sm:h-[180px]"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full opacity-95 [image-rendering:pixelated]"
      />
      {/* Seamless dissolve into the sheet background */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-white dark:to-black" />
    </div>
  );
}
