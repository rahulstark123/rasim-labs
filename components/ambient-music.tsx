"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * A short looping piano-like progression (Cmaj7 - Am7 - Fmaj7 - G7).
 * Notes are plucked triangle waves with a soft echo. Generated with Web Audio, so no audio file is needed.
 */
const PROGRESSION: number[][] = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [220.0, 261.63, 329.63, 392.0], // Am7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 349.23], // G7
];
/** Order in which a chord's four notes are plucked, one per eighth note. */
const PATTERN = [0, 1, 2, 3, 2, 1, 2, 3];
const EIGHTH_SECONDS = 0.5;
const NOTE_VOLUME = 0.06;
const MASTER_VOLUME = 0.25;
const LOOKAHEAD_SECONDS = 1.2;

type Session = {
  ctx: AudioContext;
  master: GainNode;
  tone: BiquadFilterNode;
  timer: number;
  nextTime: number;
  step: number;
};

export function AmbientMusic() {
  const [playing, setPlaying] = useState(true);
  const playingRef = useRef(true);
  const sessionRef = useRef<Session | null>(null);

  useEffect(() => {
    const session = startSession();
    sessionRef.current = session;
    if (!session) return;

    // Browsers block sound until the visitor interacts with the page. If so, resume on the first interaction,
    // but only while the visitor has not muted it.
    const resume = () => {
      if (playingRef.current && session.ctx.state === "suspended") void session.ctx.resume();
    };
    const events = ["click", "keydown", "touchend"] as const;
    events.forEach((name) => window.addEventListener(name, resume));

    return () => {
      events.forEach((name) => window.removeEventListener(name, resume));
      closeSession(session);
      sessionRef.current = null;
    };
  }, []);

  function toggle() {
    const session = sessionRef.current;
    if (!session) return;

    const next = !playingRef.current;
    playingRef.current = next;
    setPlaying(next);

    if (next) {
      void session.ctx.resume().catch(() => {});
      fadeMaster(session, MASTER_VOLUME, 0.3);
      return;
    }

    // Mute at once, then suspend the audio clock so nothing keeps playing.
    fadeMaster(session, 0, 0.05);
    window.setTimeout(() => {
      if (!playingRef.current) void session.ctx.suspend().catch(() => {});
    }, 150);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Mute background music" : "Play soft background music"}
      className="absolute top-6 right-4 z-10 inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3.5 py-2 text-sm text-muted-foreground shadow-sm backdrop-blur transition-colors hover:text-foreground sm:right-8"
    >
      {playing ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
      <span>{playing ? "Music on" : "Music off"}</span>
    </button>
  );
}

function startSession(): Session | null {
  const AudioCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;

  const ctx = new AudioCtor();
  const now = ctx.currentTime;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0, now);
  master.gain.setTargetAtTime(MASTER_VOLUME, now, 0.6);

  // Soft tone: roll off the highs so plucks sound warm, not harsh.
  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 1400;
  tone.connect(master);

  // Gentle echo for a bit of space.
  const delay = ctx.createDelay(1);
  delay.delayTime.value = 0.45;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.32;
  const echoLevel = ctx.createGain();
  echoLevel.gain.value = 0.35;
  tone.connect(delay);
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(echoLevel);
  echoLevel.connect(master);

  master.connect(ctx.destination);

  const session: Session = { ctx, master, tone, timer: 0, nextTime: now + 0.3, step: 0 };
  session.timer = window.setInterval(() => scheduleNotes(session), 150);
  scheduleNotes(session);
  return session;
}

/** Schedules plucked notes a little ahead of time so the rhythm stays even. */
function scheduleNotes(session: Session) {
  const { ctx, tone } = session;
  while (session.nextTime < ctx.currentTime + LOOKAHEAD_SECONDS) {
    const chordIndex = Math.floor(session.step / PATTERN.length) % PROGRESSION.length;
    const noteIndex = PATTERN[session.step % PATTERN.length];
    const hz = PROGRESSION[chordIndex][noteIndex];
    pluck(ctx, tone, hz, session.nextTime);

    session.nextTime += EIGHTH_SECONDS;
    session.step += 1;
  }
}

function pluck(ctx: AudioContext, destination: AudioNode, hz: number, when: number) {
  const osc = ctx.createOscillator();
  osc.type = "triangle";
  osc.frequency.value = hz;

  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, when);
  env.gain.exponentialRampToValueAtTime(NOTE_VOLUME, when + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, when + 1.8);

  osc.connect(env);
  env.connect(destination);
  osc.start(when);
  osc.stop(when + 1.9);
}

function fadeMaster(session: Session, target: number, seconds: number) {
  const now = session.ctx.currentTime;
  session.master.gain.cancelScheduledValues(now);
  session.master.gain.setTargetAtTime(target, now, seconds / 3);
}

function closeSession(session: Session) {
  window.clearInterval(session.timer);
  void session.ctx.close().catch(() => {});
}
