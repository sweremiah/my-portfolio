"use client";

export type SoundKind =
  | "tick"
  | "note"
  | "medal"
  | "seal"
  | "gibberish"
  | "shout"
  | "brush"
  | "confetti"
  | "click"
  | "toggle"
  | "success";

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
let noiseBuffer: AudioBuffer | null = null;
let lastTickAt = 0;
let hasUnlockedOnce = false;

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) {
    return noiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 0.09);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function getAudioContext(createIfMissing: boolean): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx && !createIfMissing) return null;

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

export function isAudioUnlocked(): boolean {
  return Boolean(audioCtx && audioCtx.state === "running");
}

export async function unlockAudio(): Promise<boolean> {
  const ctx = getAudioContext(true);
  if (!ctx) return false;

  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch {
      return false;
    }
  }
  if (ctx.state === "running") {
    hasUnlockedOnce = true;
    return true;
  }
  return false;
}

function renderSound(
  ctx: AudioContext,
  kind: SoundKind,
  option?: number | boolean
): void {
  const now = ctx.currentTime;

  if (kind === "tick") {
    const perfNow = performance.now();
    if (perfNow - lastTickAt < 30) return;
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
    if (perfNow - lastTickAt < 30) return;
    lastTickAt = perfNow;

    const idx =
      typeof option === "number" ? Math.max(0, Math.floor(option)) : 0;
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

  if (kind === "medal") {
    const perfNow = performance.now();
    if (perfNow - lastTickAt < 30) return;
    lastTickAt = perfNow;

    const bellFreqs = [880.0, 987.77, 1174.66, 1318.51, 1567.98]; // A5, B5, D6, E6, G6
    const idx =
      typeof option === "number" ? Math.max(0, Math.floor(option)) : 0;
    const base = bellFreqs[idx % bellFreqs.length];

    // Bright, glassy metallic bell shimmer for awards & recognition
    const partials = [
      { ratio: 1, amp: 0.09, decay: 0.24 },
      { ratio: 2.01, amp: 0.04, decay: 0.14 },
      { ratio: 3.03, amp: 0.018, decay: 0.09 },
    ];

    partials.forEach(({ ratio, amp, decay }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(base * ratio, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(amp, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decay + 0.01);
    });
    return;
  }

  if (kind === "seal") {
    const perfNow = performance.now();
    if (perfNow - lastTickAt < 30) return;
    lastTickAt = perfNow;

    const idx =
      typeof option === "number" ? Math.max(0, Math.floor(option)) : 0;
    const step = Math.pow(2, (idx % 5) * (2 / 12));

    // Crisp credential stamp: soft low-mid tactile thud + delicate verified glint
    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = "triangle";
    thud.frequency.setValueAtTime(260 * step, now);
    thud.frequency.exponentialRampToValueAtTime(145, now + 0.042);

    thudGain.gain.setValueAtTime(0.0001, now);
    thudGain.gain.linearRampToValueAtTime(0.11, now + 0.005);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    thud.connect(thudGain);
    thudGain.connect(ctx.destination);
    thud.start(now);
    thud.stop(now + 0.055);

    const glint = ctx.createOscillator();
    const glintGain = ctx.createGain();
    glint.type = "sine";
    glint.frequency.setValueAtTime(1046.5 * step, now + 0.022);
    glint.frequency.exponentialRampToValueAtTime(1318.51 * step, now + 0.095);

    glintGain.gain.setValueAtTime(0.0001, now + 0.022);
    glintGain.gain.linearRampToValueAtTime(0.055, now + 0.03);
    glintGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    glint.connect(glintGain);
    glintGain.connect(ctx.destination);
    glint.start(now + 0.022);
    glint.stop(now + 0.12);
    return;
  }

  if (kind === "gibberish") {
    const syllables =
      typeof option === "number"
        ? Math.max(4, Math.min(10, Math.floor(option)))
        : 7;

    // Retro RPG / Animal Crossing-style rapid vocalized chatter
    const basePitches = [290, 330, 370, 415, 350, 310, 440];
    let cursor = now;

    for (let i = 0; i < syllables; i++) {
      const dur = 0.044 + Math.random() * 0.022;
      const gap = 0.012 + Math.random() * 0.014;
      const startPitch =
        basePitches[Math.floor(Math.random() * basePitches.length)] *
        (0.92 + Math.random() * 0.16);
      const isLast = i === syllables - 1;
      const endPitch = isLast
        ? startPitch * 1.18
        : startPitch * (0.86 + Math.random() * 0.28);

      const osc = ctx.createOscillator();
      const formant = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = i % 2 === 0 ? "triangle" : "sawtooth";
      osc.frequency.setValueAtTime(startPitch, cursor);
      osc.frequency.exponentialRampToValueAtTime(endPitch, cursor + dur);

      formant.type = "bandpass";
      formant.Q.setValueAtTime(2.6, cursor);
      formant.frequency.setValueAtTime(
        820 + Math.random() * 680,
        cursor
      );

      gain.gain.setValueAtTime(0.0001, cursor);
      gain.gain.linearRampToValueAtTime(
        osc.type === "sawtooth" ? 0.095 : 0.13,
        cursor + 0.008
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, cursor + dur);

      osc.connect(formant);
      formant.connect(gain);
      gain.connect(ctx.destination);

      osc.start(cursor);
      osc.stop(cursor + dur + 0.008);

      cursor += dur + gap;
    }
    return;
  }

  if (kind === "shout") {
    // Comical "AHHHHH!" flashbang yell: vocal formant sweep + vibrato + breath burst
    const duration = 0.46;

    const voice = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();
    const formant = ctx.createBiquadFilter();
    const masterGain = ctx.createGain();

    voice.type = "sawtooth";
    voice.frequency.setValueAtTime(300, now);
    voice.frequency.exponentialRampToValueAtTime(590, now + 0.085);
    voice.frequency.exponentialRampToValueAtTime(520, now + 0.28);
    voice.frequency.exponentialRampToValueAtTime(410, now + duration);

    sub.type = "triangle";
    sub.frequency.setValueAtTime(150, now);
    sub.frequency.exponentialRampToValueAtTime(295, now + 0.085);
    sub.frequency.exponentialRampToValueAtTime(205, now + duration);

    vibrato.type = "sine";
    vibrato.frequency.setValueAtTime(17, now);
    vibratoGain.gain.setValueAtTime(16, now);
    vibrato.connect(vibratoGain);
    vibratoGain.connect(voice.frequency);

    // Open "AH" vowel formant filter
    formant.type = "bandpass";
    formant.Q.setValueAtTime(2.0, now);
    formant.frequency.setValueAtTime(980, now);
    formant.frequency.exponentialRampToValueAtTime(1520, now + 0.1);
    formant.frequency.exponentialRampToValueAtTime(1150, now + duration);

    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.16, now + 0.025);
    masterGain.gain.setValueAtTime(0.15, now + 0.22);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    voice.connect(formant);
    sub.connect(formant);
    formant.connect(masterGain);
    masterGain.connect(ctx.destination);

    voice.start(now);
    sub.start(now);
    vibrato.start(now);
    voice.stop(now + duration + 0.02);
    sub.stop(now + duration + 0.02);
    vibrato.stop(now + duration + 0.02);

    // Short breathy attack layer
    const breath = ctx.createBufferSource();
    breath.buffer = getNoiseBuffer(ctx);
    const breathFilter = ctx.createBiquadFilter();
    breathFilter.type = "bandpass";
    breathFilter.frequency.setValueAtTime(1800, now);
    breathFilter.Q.setValueAtTime(1.2, now);
    const breathGain = ctx.createGain();
    breathGain.gain.setValueAtTime(0.0001, now);
    breathGain.gain.linearRampToValueAtTime(0.06, now + 0.015);
    breathGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);

    breath.connect(breathFilter);
    breathFilter.connect(breathGain);
    breathGain.connect(ctx.destination);
    breath.start(now);
    breath.stop(now + 0.09);
    return;
  }

  if (kind === "brush") {
    const perfNow = performance.now();
    if (perfNow - lastTickAt < 35) return;
    lastTickAt = perfNow;

    // Soft pen / pencil stroke sweeping across paper
    const source = ctx.createBufferSource();
    source.buffer = getNoiseBuffer(ctx);

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.Q.setValueAtTime(1.8, now);
    bandpass.frequency.setValueAtTime(1400, now);
    bandpass.frequency.exponentialRampToValueAtTime(2700, now + 0.075);

    const highpass = ctx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.setValueAtTime(750, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.082);

    source.connect(highpass);
    highpass.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(ctx.destination);

    source.start(now);
    source.stop(now + 0.088);
    return;
  }

  if (kind === "confetti") {
    // Party-popper cork pop + tiny fizzy sparkle crackles
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = "sine";
    popOsc.frequency.setValueAtTime(190, now);
    popOsc.frequency.exponentialRampToValueAtTime(690, now + 0.038);

    popGain.gain.setValueAtTime(0.0001, now);
    popGain.gain.linearRampToValueAtTime(0.18, now + 0.006);
    popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.052);

    popOsc.connect(popGain);
    popGain.connect(ctx.destination);
    popOsc.start(now);
    popOsc.stop(now + 0.058);

    // Quick tiny confetti sparkle pings
    const sparkles = [
      { freq: 1380, offset: 0.032 },
      { freq: 1760, offset: 0.058 },
      { freq: 2140, offset: 0.082 },
    ];
    sparkles.forEach(({ freq, offset }) => {
      const t0 = now + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, t0);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.15, t0 + 0.025);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.05, t0 + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.035);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.04);
    });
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

export function playSynthesizedSound(
  kind: SoundKind,
  option?: number | boolean
): void {
  const isGestureInitiated =
    kind === "click" ||
    kind === "toggle" ||
    kind === "success" ||
    kind === "gibberish" ||
    kind === "shout";

  // Never create an AudioContext on hover before a user gesture unlocks audio
  const ctx = getAudioContext(isGestureInitiated);
  if (!ctx) return;

  if (ctx.state === "running") {
    hasUnlockedOnce = true;
    renderSound(ctx, kind, option);
    return;
  }

  if (ctx.state === "suspended" && (isGestureInitiated || hasUnlockedOnce)) {
    ctx
      .resume()
      .then(() => {
        if (ctx.state === "running") {
          hasUnlockedOnce = true;
          renderSound(ctx, kind, option);
        }
      })
      .catch(() => {
        // Ignore if browser still blocks audio
      });
  }
}
