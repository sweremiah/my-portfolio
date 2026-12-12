"use client";

export type SoundKind = "tick" | "note" | "click" | "toggle" | "success";

const PENTATONIC_FREQS = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
  1174.66, // D6
  1318.51, // E6
];

let audioCtx: AudioContext | null = null;
let lastTickAt = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  return audioCtx;
}

export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {
      // Ignore autoplay blocks until next gesture
    });
  }
}

export function playSynthesizedSound(
  kind: SoundKind,
  option?: number | boolean
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
    if (ctx.state === "suspended") return;
  }

  const now = ctx.currentTime;

  if (kind === "tick") {
    const perfNow = performance.now();
    if (perfNow - lastTickAt < 60) return;
    lastTickAt = perfNow;

    const pitchOffset = typeof option === "number" ? option : 0;
    const multiplier = Math.pow(2, pitchOffset / 12);

    // Soft, warm, rounded pop (audible yet gentle on repeated hovers)
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(420 * multiplier, now);
    osc.frequency.exponentialRampToValueAtTime(560 * multiplier, now + 0.018);
    osc.frequency.exponentialRampToValueAtTime(480 * multiplier, now + 0.075);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1100, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.085);
    return;
  }

  if (kind === "note") {
    const perfNow = performance.now();
    if (perfNow - lastTickAt < 55) return;
    lastTickAt = perfNow;

    const idx = typeof option === "number" ? Math.max(0, Math.floor(option)) : 0;
    const freq = PENTATONIC_FREQS[idx % PENTATONIC_FREQS.length];

    // Clear, warm acoustic marimba/chime pluck (audible on laptop speakers)
    const fundamental = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const fundGain = ctx.createGain();
    const harmGain = ctx.createGain();

    fundamental.type = "triangle";
    fundamental.frequency.setValueAtTime(freq, now);

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 1.5, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, now);

    fundGain.gain.setValueAtTime(0.0001, now);
    fundGain.gain.linearRampToValueAtTime(0.16, now + 0.008);
    fundGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    harmGain.gain.setValueAtTime(0.0001, now);
    harmGain.gain.linearRampToValueAtTime(0.045, now + 0.006);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    fundamental.connect(fundGain);
    harmonic.connect(harmGain);
    fundGain.connect(filter);
    harmGain.connect(filter);
    filter.connect(ctx.destination);

    fundamental.start(now);
    harmonic.start(now);
    fundamental.stop(now + 0.17);
    harmonic.stop(now + 0.09);
    return;
  }

  if (kind === "click") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.036);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.044);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
    return;
  }

  if (kind === "toggle") {
    const isDark = Boolean(option);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(isDark ? 520 : 390, now);
    osc.frequency.exponentialRampToValueAtTime(isDark ? 340 : 580, now + 0.07);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.085);
    return;
  }

  if (kind === "success") {
    const notes = [587.33, 880]; // D5 -> A5 warm fifth
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 0.17);
    });
  }
}
