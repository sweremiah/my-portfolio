"use client";

import { useEffect, useRef } from "react";

const TILE = 2400;
type WindowLight = { x: number; y: number; darkness: number; lastHovered: number };
type Layer = { seed: number; minH: number; maxH: number; minW: number; maxW: number; color: string; windows: number; base: number; speed: number; landmark?: boolean };
const layers: Layer[] = [
  { seed: 7, minH: .1, maxH: .3, minW: 30, maxW: 60, color: "#18202a", windows: 0, base: .8, speed: 6 },
  { seed: 21, minH: .14, maxH: .42, minW: 36, maxW: 80, color: "#10161e", windows: .22, base: .86, speed: 16, landmark: true },
  { seed: 42, minH: .18, maxH: .5, minW: 50, maxW: 110, color: "#080c11", windows: .16, base: .94, speed: 40 },
];

export function rng(seed: number) {
  let state = seed;
  return () => (state = state * 16807 % 2147483647) / 2147483647;
}

export function drawEmpire(g: CanvasRenderingContext2D, x: number, base: number, height: number, color: string) {
  g.fillStyle = color;
  let y = base;
  const tiers = [[120, .3], [84, .1], [56, .07], [34, .05]] as const;
  for (const [width, fraction] of tiers) {
    y -= height * fraction;
    g.fillRect(x - width / 2, y, width, height * fraction);
  }
  g.beginPath();
  g.moveTo(x - 6, y);
  g.lineTo(x, y - height * .13);
  g.lineTo(x + 6, y);
  g.fill();
}

// All DOM allocation stays in the effect; drawing helpers receive their canvas.
export function makeLayer(tile: HTMLCanvasElement, layer: Layer, height: number, dpr: number): WindowLight[] {
  const lights: WindowLight[] = [];
  tile.width = TILE * dpr;
  tile.height = Math.ceil(height * dpr);
  const g = tile.getContext("2d");
  if (!g) return lights;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const random = rng(layer.seed);
  const base = height * layer.base;
  let x = 0;
  while (x < TILE) {
    const width = Math.min(layer.minW + random() * (layer.maxW - layer.minW), TILE - x);
    const h = height * (layer.minH + random() * (layer.maxH - layer.minH));
    g.fillStyle = layer.color;
    g.fillRect(x, base - h, width, height + h);
    if (random() < .4) g.fillRect(x + width * .2, base - h - height * .035, width * .6, height * .035);
    if (random() < .2) g.fillRect(x + width / 2 - 1, base - h - height * .07, 2, height * .07);
    if (layer.windows) {
      for (let wy = base - h + 8; wy < base - 4; wy += 9) {
        for (let wx = x + 4; wx < x + width - 6; wx += 7) {
          if (random() < layer.windows) {
            g.fillStyle = random() < .8 ? "rgba(255,205,140,.65)" : "rgba(180,205,225,.55)";
            g.fillRect(wx, wy, 3, 4);
            lights.push({ x: wx, y: wy, darkness: 0, lastHovered: -Infinity });
          }
        }
      }
    }
    x += width + random() * 4;
  }
  if (layer.landmark) drawEmpire(g, TILE * .4, base - height * .12, height, layer.color);
  return lights;
}

export default function SkylineBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    let pointer: { x: number; y: number } | null = null;
    let lights: WindowLight[][] = layers.map(() => []);
    const tiles = layers.map(() => document.createElement("canvas"));
    const random = rng(91);
    const stars = Array.from({ length: 90 }, () => ({ x: random(), y: random() * .5, phase: random() * Math.PI * 2 }));
    let width = 0, height = 0, dpr = 1, elapsed = 0;
    let offsets = [0, 0, 0];
    let frameId = 0;
    let previous: number | null = null;
    let visible = true;
    let disposed = false;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let sky: CanvasGradient;

    function paint(dt: number) {
      if (!ctx || !width || !height) return;
      elapsed += dt;
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);
      for (const star of stars) {
        ctx.fillStyle = `rgba(231,224,204,${(.4 + .6 * Math.abs(Math.sin(elapsed / 1.2 + star.phase))) * .65})`;
        ctx.fillRect(star.x * width, star.y * height, 1, 1);
      }
      // A brief, seeded meteor every 12 seconds; buildings naturally occlude it.
      const cometTime = (elapsed + 10) % 12;
      if (!reduced.matches && cometTime < 2.4) {
        const cycle = Math.floor((elapsed + 10) / 12);
        const cometRandom = rng(123 + cycle * 17);
        const progress = cometTime / 2.4;
        const startX = width * (.15 + cometRandom() * .2);
        const startY = height * (.07 + cometRandom() * .1);
        const travelX = width * .8;
        const travelY = height * .55;
        const length = Math.hypot(travelX, travelY);
        const tail = Math.min(100, width * .23);
        const x = startX + travelX * progress;
        const y = startY + travelY * progress;
        const tailX = x - travelX / length * tail;
        const tailY = y - travelY / length * tail;
        ctx.save();
        ctx.globalAlpha = Math.min(1, progress * 8, (1 - progress) * 5) * .85;
        const trail = ctx.createLinearGradient(tailX, tailY, x, y);
        trail.addColorStop(0, "rgba(231,224,204,0)");
        trail.addColorStop(.7, "rgba(231,224,204,.3)");
        trail.addColorStop(1, "#f2eee5");
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(x, y);
        ctx.stroke();
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 7);
        glow.addColorStop(0, "rgba(255,242,215,.9)");
        glow.addColorStop(1, "rgba(255,242,215,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(x - 7, y - 7, 14, 14);
        ctx.restore();
      }
      layers.forEach((layer, i) => {
        offsets[i] = (offsets[i] + layer.speed * dt) % TILE;
        // Hit-test in screen coordinates, but retain fading state on each moving window.
        for (const light of lights[i]) {
          let hovered = false;
          if (pointer && finePointer.matches && !reduced.matches) {
            for (let origin = -offsets[i]; origin < width; origin += TILE) {
              const dx = origin + light.x + 1.5 - pointer.x;
              const dy = light.y + 2 - pointer.y;
              if (dx * dx + dy * dy <= 18 * 18) { hovered = true; break; }
            }
          }
          if (hovered) light.lastHovered = elapsed;
          const target = !reduced.matches && elapsed - light.lastHovered < 1 ? 1 : 0;
          const step = dt / (target ? .12 : .55);
          light.darkness = reduced.matches ? 0 : target
            ? Math.min(1, light.darkness + step)
            : Math.max(0, light.darkness - step);
        }
        for (let x = -offsets[i]; x < width; x += TILE) {
          ctx.drawImage(tiles[i], x, 0, TILE, height);
          ctx.fillStyle = layer.color;
          for (const light of lights[i]) {
            if (light.darkness <= 0 || x + light.x < -3 || x + light.x > width) continue;
            ctx.globalAlpha = light.darkness;
            ctx.fillRect(x + light.x, light.y, 3, 4);
          }
          ctx.globalAlpha = 1;
        }
      });
      ctx.fillStyle = Math.floor(elapsed * 2) % 2 ? "#c97d70" : "#e2ded0";
      ctx.fillRect((elapsed * 30 + width * .18) % (width + 4) - 2, height * .18, 2, 2);
    }

    function tick(time: number) {
      frameId = 0;
      if (disposed || document.hidden || !visible || reduced.matches) return;
      const dt = previous === null ? 0 : Math.min((time - previous) / 1000, .05);
      previous = time;
      paint(dt);
      frameId = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frameId);
      frameId = 0;
      previous = null;
      if (document.hidden || !visible || reduced.matches || !finePointer.matches) pointer = null;
      if (disposed || document.hidden || !visible) return;
      paint(0);
      if (!reduced.matches) frameId = requestAnimationFrame(tick);
    }

    function resize() {
      if (!canvas || !ctx || disposed) return;
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "#0b101b");
      sky.addColorStop(.6, "#242b3a");
      sky.addColorStop(1, "#51414a");
      pointer = null;
      lights = layers.map((layer, i) => makeLayer(tiles[i], layer, height, dpr));
      // Frame the landmark in the narrow panel from the first render.
      offsets = [0, (TILE * .4 - width * .55 + TILE) % TILE, 0];
      sync();
    }

    function scheduleResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    }
    function movePointer(event: PointerEvent) {
      if (!canvas || event.pointerType === "touch" || !finePointer.matches || reduced.matches) {
        pointer = null;
        return;
      }
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    }
    function clearPointer() { pointer = null; }
    const observer = new ResizeObserver(scheduleResize);
    observer.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    intersection.observe(canvas);
    window.addEventListener("resize", scheduleResize);
    canvas.addEventListener("pointermove", movePointer);
    canvas.addEventListener("pointerleave", clearPointer);
    canvas.addEventListener("pointercancel", clearPointer);
    window.addEventListener("blur", clearPointer);
    window.addEventListener("scroll", clearPointer, { passive: true });
    finePointer.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    resize();
    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(resizeTimer);
      observer.disconnect();
      intersection.disconnect();
      window.removeEventListener("resize", scheduleResize);
      canvas.removeEventListener("pointermove", movePointer);
      canvas.removeEventListener("pointerleave", clearPointer);
      canvas.removeEventListener("pointercancel", clearPointer);
      window.removeEventListener("blur", clearPointer);
      window.removeEventListener("scroll", clearPointer);
      finePointer.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      tiles.forEach((tile) => { tile.width = 0; tile.height = 0; });
    };
  }, []);

  return <canvas ref={canvasRef} className="skyline-canvas" aria-hidden="true" />;
}
