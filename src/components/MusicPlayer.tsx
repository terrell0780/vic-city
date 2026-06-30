import { useEffect, useRef, useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music2, ChevronDown, ChevronUp } from "lucide-react";
import { tracks } from "../data/tracks";

const TRACK_LENGTH = 32; // seconds, demo loop length

export default function MusicPlayer() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.6);
  const [muted, setMuted] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const schedulerRef = useRef<number | null>(null);
  const progressRef = useRef<number | null>(null);
  const nextNoteTimeRef = useRef(0);
  const stepRef = useRef(0);

  const track = tracks[index];

  // Set up audio context + master gain once
  useEffect(() => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const gain = ctx.createGain();
    gain.gain.value = muted ? 0 : volume;
    gain.connect(ctx.destination);
    audioCtxRef.current = ctx;
    masterGainRef.current = gain;
    return () => {
      ctx.close();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (masterGainRef.current) {
      masterGainRef.current.gain.value = muted ? 0 : volume;
    }
  }, [volume, muted]);

  const playKick = (time: number) => {
    const ctx = audioCtxRef.current;
    const gain = masterGainRef.current;
    if (!ctx || !gain) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.frequency.setValueAtTime(150, time);
    osc.frequency.exponentialRampToValueAtTime(0.001 + track.baseFreq * 0.4, time + 0.15);
    g.gain.setValueAtTime(0.9, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.25);
    osc.connect(g);
    g.connect(gain);
    osc.start(time);
    osc.stop(time + 0.3);
  };

  const playHat = (time: number, accent = false) => {
    const ctx = audioCtxRef.current;
    const gain = masterGainRef.current;
    if (!ctx || !gain) return;
    const bufferSize = ctx.sampleRate * 0.05;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 6000;
    const g = ctx.createGain();
    g.gain.setValueAtTime(accent ? 0.35 : 0.15, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.05);
    noise.connect(filter);
    filter.connect(g);
    g.connect(gain);
    noise.start(time);
    noise.stop(time + 0.06);
  };

  const playBassNote = (time: number, step: number) => {
    const ctx = audioCtxRef.current;
    const gain = masterGainRef.current;
    if (!ctx || !gain) return;
    if (step % 4 !== 2) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.value = track.baseFreq;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(0.18, time + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 400;
    osc.connect(filter);
    filter.connect(g);
    g.connect(gain);
    osc.start(time);
    osc.stop(time + 0.32);
  };

  const scheduleLoop = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    const secondsPerStep = 60 / track.bpm / 2;
    while (nextNoteTimeRef.current < ctx.currentTime + 0.15) {
      const step = stepRef.current % 16;
      if (step % 4 === 0) playKick(nextNoteTimeRef.current);
      if (step % 2 === 1) playHat(nextNoteTimeRef.current, step === 15);
      playBassNote(nextNoteTimeRef.current, step);
      nextNoteTimeRef.current += secondsPerStep;
      stepRef.current += 1;
    }
    schedulerRef.current = window.setTimeout(scheduleLoop, 30);
  };

  useEffect(() => {
    if (playing) {
      const ctx = audioCtxRef.current;
      if (ctx?.state === "suspended") ctx.resume();
      nextNoteTimeRef.current = (ctx?.currentTime ?? 0) + 0.05;
      stepRef.current = 0;
      scheduleLoop();
      progressRef.current = window.setInterval(() => {
        setProgress((p) => (p + 1 >= TRACK_LENGTH ? 0 : p + 1));
      }, 1000);
    } else {
      if (schedulerRef.current) window.clearTimeout(schedulerRef.current);
      if (progressRef.current) window.clearInterval(progressRef.current);
    }
    return () => {
      if (schedulerRef.current) window.clearTimeout(schedulerRef.current);
      if (progressRef.current) window.clearInterval(progressRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, index]);

  useEffect(() => {
    if (progress === 0 && playing) {
      // loop restarted naturally — could auto advance, keep simple and loop track
    }
  }, [progress, playing]);

  const togglePlay = () => setPlaying((p) => !p);
  const nextTrack = () => {
    setProgress(0);
    setIndex((i) => (i + 1) % tracks.length);
  };
  const prevTrack = () => {
    setProgress(0);
    setIndex((i) => (i - 1 + tracks.length) % tracks.length);
  };

  const mins = Math.floor(progress / 60);
  const secs = String(progress % 60).padStart(2, "0");
  const totalMins = Math.floor(TRACK_LENGTH / 60);
  const totalSecs = String(TRACK_LENGTH % 60).padStart(2, "0");

  if (collapsed) {
    return (
      <button
        onClick={() => setCollapsed(false)}
        className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-3 text-white shadow-xl ring-1 ring-white/10 hover:bg-zinc-800 transition-colors"
        aria-label="Open music player"
      >
        <Music2 size={18} className="text-amber-400" />
        <span className="text-sm font-medium hidden sm:inline">Vic City Radio</span>
        <ChevronUp size={16} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 w-[19rem] sm:w-80 overflow-hidden rounded-2xl bg-zinc-900/95 backdrop-blur text-white shadow-2xl ring-1 ring-white/10">
      <div className="flex items-center justify-between px-4 pt-3">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
          <Music2 size={14} />
          Vic City Radio · Local 250
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="rounded-full p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
          aria-label="Minimize player"
        >
          <ChevronDown size={16} />
        </button>
      </div>

      <div className="flex items-center gap-3 px-4 pt-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/10 bg-zinc-800">
          {playing && (
            <span className="absolute inset-0 flex items-center justify-center gap-0.5 bg-black/30">
              {[0, 1, 2].map((b) => (
                <span
                  key={b}
                  className="w-0.5 bg-amber-400 animate-[bounce_1s_ease-in-out_infinite]"
                  style={{ height: 8 + b * 3, animationDelay: `${b * 0.15}s` }}
                />
              ))}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{track.title}</p>
          <p className="truncate text-xs text-zinc-400">{track.artist} · Victoria, BC</p>
        </div>
      </div>

      <div className="px-4 pt-3">
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${(progress / TRACK_LENGTH) * 100}%`, backgroundColor: track.color }}
          />
        </div>
        <div className="mt-1 flex justify-between text-[10px] text-zinc-500">
          <span>
            {mins}:{secs}
          </span>
          <span>
            {totalMins}:{totalSecs}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMuted((m) => !m)}
            className="rounded-full p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
            aria-label="Toggle mute"
          >
            {muted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => {
              setMuted(false);
              setVolume(Number(e.target.value));
            }}
            className="h-1 w-14 accent-amber-400"
          />
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={prevTrack}
            className="rounded-full p-2 text-zinc-300 hover:bg-white/10 hover:text-white"
            aria-label="Previous track"
          >
            <SkipBack size={16} />
          </button>
          <button
            onClick={togglePlay}
            className="rounded-full bg-amber-400 p-2.5 text-zinc-900 hover:bg-amber-300 transition-colors"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            onClick={nextTrack}
            className="rounded-full p-2 text-zinc-300 hover:bg-white/10 hover:text-white"
            aria-label="Next track"
          >
            <SkipForward size={16} />
          </button>
        </div>
        <div className="w-[52px]" />
      </div>
      <p className="border-t border-white/5 px-4 py-1.5 text-center text-[10px] text-zinc-500">
        In-shop demo mix · supporting Victoria's own
      </p>
    </div>
  );
}
