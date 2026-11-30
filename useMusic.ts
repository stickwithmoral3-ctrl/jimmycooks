import { useCallback, useEffect, useRef, useState } from "react";
import { createYouTubeAudio, type YouTubeAudio } from "./youtubePlayer";

/**
 * Background music that never autoplays.
 * - If `src` is provided, it plays that audio file on loop.
 * - Otherwise it plays a soft, generated music-box style tune using Web Audio.
 */

const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

// Gentle progression: Fmaj7 – Am7 – Dm9 – Bbmaj7 (notes as MIDI numbers)
const CHORDS = [
  [53, 60, 64, 69, 72],
  [57, 60, 64, 67, 72],
  [50, 57, 62, 65, 69],
  [46, 57, 62, 65, 70],
];
const PATTERN = [0, 2, 3, 4, 3, 2, 1, 3];
const STEP = 0.42; // seconds per note

function makeImpulse(ctx: AudioContext, seconds = 3.2) {
  const rate = ctx.sampleRate;
  const len = rate * seconds;
  const buf = ctx.createBuffer(2, len, rate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  return buf;
}

type MusicConfig = { file?: string; youtubeIds?: string[]; startAt?: number };

export function useMusic({ file: src, youtubeIds = [], startAt = 0 }: MusicConfig) {
  const [playing, setPlaying] = useState(false);
  const [usingFallback, setUsingFallback] = useState(!src && youtubeIds.length === 0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytRef = useRef<YouTubeAudio | null>(null);
  const ytFailedRef = useRef(false);
  const playingRef = useRef(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const nextTimeRef = useRef(0);

  const note = (ctx: AudioContext, out: AudioNode, freq: number, t: number, vel = 0.12, len = 2.4) => {
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc2.type = "triangle";
    osc.frequency.value = freq;
    osc2.frequency.value = freq * 2.0;
    const g2 = ctx.createGain();
    g2.gain.value = 0.12;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vel, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    osc.connect(g);
    osc2.connect(g2).connect(g);
    g.connect(out);
    osc.start(t);
    osc2.start(t);
    osc.stop(t + len + 0.1);
    osc2.stop(t + len + 0.1);
  };

  const schedule = useCallback(() => {
    const ctx = ctxRef.current;
    const out = masterRef.current;
    if (!ctx || !out) return;
    while (nextTimeRef.current < ctx.currentTime + 0.6) {
      const s = stepRef.current;
      const chord = CHORDS[Math.floor(s / PATTERN.length) % CHORDS.length];
      const idx = PATTERN[s % PATTERN.length];
      const t = nextTimeRef.current;
      // soft bass on the first beat of each chord
      if (s % PATTERN.length === 0) note(ctx, out, midi(chord[0] - 12), t, 0.09, 4.5);
      // tiny human variation
      const vel = 0.06 + Math.random() * 0.035;
      note(ctx, out, midi(chord[idx] + 12), t + Math.random() * 0.015, vel, 2.6);
      stepRef.current = s + 1;
      nextTimeRef.current += STEP;
    }
  }, []);

  const startSynth = useCallback(async () => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AC();
      const master = ctx.createGain();
      master.gain.value = 0;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 2400;
      const verb = ctx.createConvolver();
      verb.buffer = makeImpulse(ctx);
      const wet = ctx.createGain();
      wet.gain.value = 0.45;
      master.connect(lp);
      lp.connect(ctx.destination);
      lp.connect(verb).connect(wet).connect(ctx.destination);
      ctxRef.current = ctx;
      masterRef.current = master;
    }
    const ctx = ctxRef.current!;
    await ctx.resume();
    const m = masterRef.current!;
    m.gain.cancelScheduledValues(ctx.currentTime);
    m.gain.setValueAtTime(m.gain.value, ctx.currentTime);
    m.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 2);
    nextTimeRef.current = ctx.currentTime + 0.1;
    schedule();
    timerRef.current = window.setInterval(schedule, 150);
  }, [schedule]);

  const stopSynth = useCallback(() => {
    const ctx = ctxRef.current;
    const m = masterRef.current;
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
    if (ctx && m) {
      m.gain.cancelScheduledValues(ctx.currentTime);
      m.gain.setValueAtTime(m.gain.value, ctx.currentTime);
      m.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);
    }
  }, []);

  // If YouTube can't play the song, switch to the built-in tune seamlessly.
  const fallBackToSynth = useCallback(() => {
    if (ytFailedRef.current) return;
    ytFailedRef.current = true;
    setUsingFallback(true);
    if (playingRef.current) startSynth();
  }, [startSynth]);

  // Prepare the YouTube player in advance (nothing plays until she taps).
  // Preload the mp3 (if set) and note whether it actually exists.
  const fileFailedRef = useRef(!src);
  useEffect(() => {
    if (!src) return;
    const a = new Audio();
    a.loop = true;
    a.volume = 0.6;
    a.preload = "auto";
    const onError = () => {
      fileFailedRef.current = true;
      audioRef.current = null;
    };
    a.addEventListener("error", onError);
    a.addEventListener("loadedmetadata", () => {
      if (startAt) a.currentTime = startAt;
    });
    a.src = src;
    fileFailedRef.current = false;
    audioRef.current = a;
    return () => {
      a.pause();
      a.removeEventListener("error", onError);
    };
  }, [src, startAt]);

  // Prepare the YouTube player as a backup (nothing plays until she taps).
  useEffect(() => {
    if (youtubeIds.length === 0) return;
    let cancelled = false;
    createYouTubeAudio(youtubeIds, startAt, fallBackToSynth)
      .then((p) => {
        if (cancelled) p.destroy();
        else ytRef.current = p;
      })
      .catch(fallBackToSynth);
    return () => {
      cancelled = true;
      ytRef.current?.destroy();
      ytRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, youtubeIds.join(","), startAt]);

  const toggle = useCallback(async () => {
    const next = !playingRef.current;
    playingRef.current = next;
    setPlaying(next);

    // 1. Your own mp3, if it exists
    if (src && !fileFailedRef.current && audioRef.current) {
      if (!next) {
        audioRef.current.pause();
        return;
      }
      try {
        await audioRef.current.play();
        return;
      } catch {
        fileFailedRef.current = true; // file missing/unplayable, so fall through to YouTube
      }
    }

    if (youtubeIds.length && !ytFailedRef.current) {
      if (ytRef.current) {
        if (next) ytRef.current.play();
        else ytRef.current.pause();
        return;
      }
      // player still loading: play the soft tune meanwhile rather than nothing
    }

    if (next) await startSynth();
    else stopSynth();
  }, [src, youtubeIds, startAt, startSynth, stopSynth]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      audioRef.current?.pause();
      ctxRef.current?.close().catch(() => undefined);
    };
  }, []);

  return { playing, toggle, usingFallback };
}
