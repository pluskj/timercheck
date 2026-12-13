"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Volume2, VolumeX, Flame, Sparkles, CloudRain, Coffee, Wind, Waves, Flag, Clock } from "lucide-react";

function playChime(freqs = [523.25, 659.25, 783.99]) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime + i * 0.1;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.45);
    });
  } catch {
    // ignore audio errors
  }
}

const MODE_CONFIG = {
  focus: {
    label: "집중 25분",
    duration: 25 * 60,
    subtitle: "지금은 방해 없이 한 가지 일에 몰입할 시간입니다",
    accent: "from-rose-500 to-orange-500",
    glow: "bg-rose-500/20",
    stroke: "#fb7185",
    pill: "bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-lg shadow-rose-900/40",
    badge: "text-rose-300",
  },
  short: {
    label: "휴식 5분",
    duration: 5 * 60,
    subtitle: "잠시 자리에서 일어나 눈과 어깨를 가볍게 풀어주세요",
    accent: "from-emerald-400 to-teal-500",
    glow: "bg-emerald-500/20",
    stroke: "#34d399",
    pill: "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-lg shadow-emerald-900/40",
    badge: "text-emerald-300",
  },
  long: {
    label: "긴 휴식 15분",
    duration: 15 * 60,
    subtitle: "충분한 휴식으로 다음 집중 세션을 준비하세요",
    accent: "from-indigo-400 to-violet-500",
    glow: "bg-indigo-500/20",
    stroke: "#818cf8",
    pill: "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-900/40",
    badge: "text-indigo-300",
  },
} as const;

export function FocusTimer() {
  const [mode, setMode] = useState<"focus" | "short" | "long">("focus");
  const [totalSeconds, setTotalSeconds] = useState(MODE_CONFIG.focus.duration);
  const [secondsLeft, setSecondsLeft] = useState(MODE_CONFIG.focus.duration);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [task, setTask] = useState("");

  const cfg = MODE_CONFIG[mode];

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          playChime([523.25, 659.25, 783.99, 1046.5]);
          setRunning(false);
          if (mode === "focus") setSessions((s) => s + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode]);

  const switchMode = (m: "focus" | "short" | "long") => {
    setRunning(false);
    setMode(m);
    setTotalSeconds(MODE_CONFIG[m].duration);
    setSecondsLeft(MODE_CONFIG[m].duration);
  };

  const adjustMinutes = (delta: number) => {
    if (running) return;
    const next = Math.max(60, Math.min(90 * 60, secondsLeft + delta * 60));
    setSecondsLeft(next);
    setTotalSeconds(next);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  const radius = 124;
  const circumference = 2 * Math.PI * radius;
  const progress = totalSeconds > 0 ? secondsLeft / totalSeconds : 0;
  const dashOffset = circumference * (1 - progress);

  return (
    <section
      id="pomodoro"
      className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#111629] to-[#0b0f1d] p-6 text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-10"
    >
      {/* Dynamic Mode Ambient Glow */}
      <div
        className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full blur-[110px] transition-colors duration-700 ${cfg.glow}`}
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-white/10 bg-black/30 p-1 backdrop-blur">
          {(["focus", "short", "long"] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => switchMode(id)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                mode === id ? MODE_CONFIG[id].pill : "text-slate-400 hover:text-white"
              }`}
            >
              {MODE_CONFIG[id].label}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-300">
          <Sparkles className={`h-3.5 w-3.5 ${cfg.badge}`} />
          완료 세션 <strong className={cfg.badge}>{sessions}회</strong>
        </div>
      </div>

      {/* Center Circular Progress Ring */}
      <div className="relative z-10 my-8 flex flex-col items-center">
        <div className="relative flex h-[240px] w-[240px] items-center justify-center sm:h-[280px] sm:w-[280px]">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 280 280">
            <circle
              cx="140"
              cy="140"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="10"
            />
            <circle
              cx="140"
              cy="140"
              r={radius}
              fill="none"
              stroke={cfg.stroke}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{
                transition: "stroke-dashoffset 0.6s ease, stroke 0.5s ease",
                filter: `drop-shadow(0 0 12px ${cfg.stroke}88)`,
              }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
              {running ? "RUNNING" : "READY"}
            </span>
            <div className="mt-1 font-mono text-5xl font-black tracking-tight tabular-nums text-white sm:text-7xl">
              {mins}:{secs}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <button
                type="button"
                disabled={running}
                onClick={() => adjustMinutes(-5)}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:bg-white/10 disabled:opacity-30 transition"
              >
                -5분
              </button>
              <button
                type="button"
                disabled={running}
                onClick={() => adjustMinutes(5)}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:bg-white/10 disabled:opacity-30 transition"
              >
                +5분
              </button>
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-sm text-slate-400 break-keep">{cfg.subtitle}</p>

        {/* Optional Focus Goal Input */}
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="지금 집중할 목표를 적어두세요 (예: 영어 단어 50개 암기)"
          className="mt-4 w-full max-w-md rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-center text-sm text-white placeholder:text-slate-500 focus:border-rose-400/50 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
        />

        {/* Primary Controls */}
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className={`inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r ${cfg.accent} px-8 py-3.5 text-sm font-bold text-white shadow-xl hover:brightness-110 active:scale-95 transition`}
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "일시정지" : "집중 시작"}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(totalSeconds);
            }}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition"
          >
            <RotateCcw className="h-4 w-4" />
            리셋
          </button>
        </div>
      </div>
    </section>
  );
}

type NoiseKey = "rain" | "cafe" | "wind" | "waves";

const NOISE_ITEMS: { key: NoiseKey; label: string; desc: string; color: string; freq: number; Icon: typeof CloudRain }[] = [
  { key: "rain", label: "빗소리", desc: "차분한 로우패스 빗줄기", color: "text-sky-300", freq: 650, Icon: CloudRain },
  { key: "cafe", label: "카페 백색소음", desc: "부드러운 공간 앰비언스", color: "text-amber-300", freq: 1100, Icon: Coffee },
  { key: "wind", label: "숲속 바람", desc: "깊은 저주파 바람 소리", color: "text-emerald-300", freq: 380, Icon: Wind },
  { key: "waves", label: "파도 화이트노이즈", desc: "집중력 유지용 균일 노이즈", color: "text-indigo-300", freq: 900, Icon: Waves },
];

export function WhiteNoiseMixer() {
  const [volumes, setVolumes] = useState<Record<NoiseKey, number>>({
    rain: 0,
    cafe: 0,
    wind: 0,
    waves: 0,
  });

  const nodesRef = useRef<Partial<Record<NoiseKey, { ctx: AudioContext; gain: GainNode }>>>({});

  useEffect(() => {
    const nodes = nodesRef.current;
    return () => {
      Object.values(nodes).forEach((n) => n?.ctx.close().catch(() => {}));
    };
  }, []);

  const setVolume = (key: NoiseKey, val: number) => {
    setVolumes((prev) => ({ ...prev, [key]: val }));
    const existing = nodesRef.current[key];

    if (val <= 0) {
      if (existing) {
        existing.gain.gain.setTargetAtTime(0, existing.ctx.currentTime, 0.05);
      }
      return;
    }

    if (!existing) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.04 * white) / 1.04;
          lastOut = data[i];
        }
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = NOISE_ITEMS.find((x) => x.key === key)?.freq ?? 800;

        const gain = ctx.createGain();
        gain.gain.value = (val / 100) * 0.35;

        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start();
        nodesRef.current[key] = { ctx, gain };
      } catch {
        // ignore audio errors
      }
    } else {
      if (existing.ctx.state === "suspended") existing.ctx.resume();
      existing.gain.gain.setTargetAtTime((val / 100) * 0.35, existing.ctx.currentTime, 0.05);
    }
  };

  const stopAll = () => {
    (["rain", "cafe", "wind", "waves"] as NoiseKey[]).forEach((k) => setVolume(k, 0));
  };

  const activeCount = Object.values(volumes).filter((v) => v > 0).length;

  return (
    <section
      id="noise"
      className="rounded-[2rem] border border-white/10 bg-[#101526] p-6 shadow-xl sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Volume2 className="h-5 w-5 text-sky-400" />
            백색소음 사운드 믹서
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            원하는 소리를 조합해 나만의 집중 환경을 만들어보세요.
          </p>
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={stopAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 transition"
          >
            <VolumeX className="h-3.5 w-3.5" />
            모두 끄기
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {NOISE_ITEMS.map(({ key, label, desc, color, Icon }) => {
          const vol = volumes[key];
          const active = vol > 0;
          return (
            <div
              key={key}
              className={`rounded-2xl border p-4 transition ${
                active
                  ? "border-sky-400/40 bg-sky-500/10 shadow-[0_0_24px_rgba(56,189,248,0.12)]"
                  : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVolume(key, active ? 0 : 60)}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                      active ? "bg-sky-500/20 text-sky-300" : "bg-white/5 text-slate-400"
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${active ? color : ""}`} />
                  </button>
                  <div>
                    <div className="text-sm font-bold text-white">{label}</div>
                    <div className="text-[11px] text-slate-400">{desc}</div>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-slate-300">{vol}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={vol}
                onChange={(e) => setVolume(key, Number(e.target.value))}
                className="mt-3.5 w-full accent-sky-400 cursor-pointer"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}

function formatMs(ms: number) {
  const totalCs = Math.floor(ms / 10);
  const cs = String(totalCs % 100).padStart(2, "0");
  const totalSec = Math.floor(totalCs / 100);
  const sec = String(totalSec % 60).padStart(2, "0");
  const min = String(Math.floor(totalSec / 60)).padStart(2, "0");
  return `${min}:${sec}.${cs}`;
}

export function StopwatchTimer() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<{ num: number; total: number; split: number }[]>([]);
  const startRef = useRef<number>(0);

  useEffect(() => {
    if (!running) return;
    startRef.current = performance.now() - elapsed;
    let raf = 0;
    const tick = () => {
      setElapsed(performance.now() - startRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const handleLap = () => {
    if (!running) return;
    const prevTotal = laps.length > 0 ? laps[0].total : 0;
    setLaps((prev) => [{ num: prev.length + 1, total: elapsed, split: elapsed - prevTotal }, ...prev]);
  };

  const handleReset = () => {
    setRunning(false);
    setElapsed(0);
    setLaps([]);
  };

  return (
    <section
      id="stopwatch"
      className="rounded-[2rem] border border-white/10 bg-[#101526] p-6 shadow-xl sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Clock className="h-5 w-5 text-cyan-400" />
            정밀 스톱워치 · 구간 기록 (Lap)
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            0.01초 단위 측정 및 구간별 랩 타임 기록
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-5 rounded-2xl border border-white/10 bg-black/35 p-6">
        <div className="font-mono text-5xl sm:text-6xl font-black tracking-tight tabular-nums text-white">
          {formatMs(elapsed)}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 transition"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "일시정지" : "시작"}
          </button>
          <button
            type="button"
            disabled={!running}
            onClick={handleLap}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/15 px-5 py-3 text-sm font-bold text-cyan-200 hover:bg-cyan-500/25 disabled:opacity-40 transition"
          >
            <Flag className="h-4 w-4" />
            구간 기록
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-white/10 transition"
          >
            <RotateCcw className="h-4 w-4" />
            리셋
          </button>
        </div>

        {laps.length > 0 && (
          <div className="w-full max-w-md max-h-44 overflow-y-auto rounded-xl border border-white/10 bg-white/[0.03] divide-y divide-white/5 text-xs">
            {laps.map((l) => (
              <div key={l.num} className="flex items-center justify-between px-4 py-2 font-mono">
                <span className="font-bold text-cyan-300">LAP {l.num}</span>
                <span className="text-slate-400">+{formatMs(l.split)}</span>
                <span className="font-bold text-white">{formatMs(l.total)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const WORKOUT_PRESETS = [
  { id: "tabata", label: "🔥 타바타 HIIT", work: 20, rest: 10, rounds: 8 },
  { id: "weight", label: "🏋️ 웨이트 세트", work: 45, rest: 60, rounds: 5 },
  { id: "hypertrophy", label: "💪 근비대 휴식", work: 40, rest: 90, rounds: 4 },
  { id: "emom", label: "⚡ EMOM 1분", work: 50, rest: 10, rounds: 10 },
];

export function TabataTimer() {
  const [workSec, setWorkSec] = useState(20);
  const [restSec, setRestSec] = useState(10);
  const [totalRounds, setTotalRounds] = useState(8);
  const [phase, setPhase] = useState<"work" | "rest">("work");
  const [round, setRound] = useState(1);
  const [sec, setSec] = useState(20);
  const [running, setRunning] = useState(false);

  const applyPreset = (p: (typeof WORKOUT_PRESETS)[number]) => {
    setRunning(false);
    setWorkSec(p.work);
    setRestSec(p.rest);
    setTotalRounds(p.rounds);
    setPhase("work");
    setRound(1);
    setSec(p.work);
  };

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSec((prev) => {
        if (prev <= 4 && prev > 1) {
          playChime([660]); // 3-2-1 countdown beep
        }
        if (prev <= 1) {
          if (phase === "work") {
            playChime([659.25, 523.25]);
            setPhase("rest");
            return restSec;
          } else {
            if (round >= totalRounds) {
              playChime([523.25, 659.25, 783.99, 1046.5]);
              setRunning(false);
              return 0;
            }
            playChime([880, 1046.5]);
            setRound((r) => r + 1);
            setPhase("work");
            return workSec;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, phase, round, workSec, restSec, totalRounds]);

  const reset = () => {
    setRunning(false);
    setPhase("work");
    setRound(1);
    setSec(workSec);
  };

  return (
    <section
      id="tabata"
      className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#101526] p-6 shadow-xl sm:p-8 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-400" />
            헬스 · 타바타 인터벌 운동 타이머
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            웨이트 세트 휴식 · 타바타 HIIT · EMOM 프리셋 및 운동/휴식/세트 자유 설정 (3·2·1 카운트다운 알림음)
          </p>
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap gap-2">
        {WORKOUT_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => applyPreset(p)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              workSec === p.work && restSec === p.rest && totalRounds === p.rounds
                ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow"
                : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {p.label} ({p.work}s/{p.rest}s × {p.rounds}R)
          </button>
        ))}
      </div>

      {/* Custom Settings */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "운동 (초)", val: workSec, set: (v: number) => { setWorkSec(v); if (!running && phase === "work") setSec(v); } },
          { label: "휴식 (초)", val: restSec, set: (v: number) => { setRestSec(v); if (!running && phase === "rest") setSec(v); } },
          { label: "총 세트", val: totalRounds, set: (v: number) => setTotalRounds(v) },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center">
            <div className="text-[11px] text-slate-400">{item.label}</div>
            <div className="mt-1.5 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={running}
                onClick={() => item.set(Math.max(1, item.val - (item.label === "총 세트" ? 1 : 5)))}
                className="h-7 w-7 rounded-lg bg-white/10 text-sm font-bold text-white hover:bg-white/20 disabled:opacity-30"
              >
                -
              </button>
              <span className="w-10 font-mono text-base font-black text-white">{item.val}</span>
              <button
                type="button"
                disabled={running}
                onClick={() => item.set(item.val + (item.label === "총 세트" ? 1 : 5))}
                className="h-7 w-7 rounded-lg bg-white/10 text-sm font-bold text-white hover:bg-white/20 disabled:opacity-30"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Live Display */}
      <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-black/35 p-6 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <span
            className={`rounded-2xl px-4 py-2 text-sm font-black tracking-wide ${
              phase === "work"
                ? "bg-orange-500/20 text-orange-300 ring-1 ring-orange-400/40"
                : "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40"
            }`}
          >
            {phase === "work" ? "🔥 운동" : "🌿 휴식"}
          </span>
          <div className="font-mono text-5xl font-black tabular-nums text-white">
            {String(Math.floor(sec / 60)).padStart(2, "0")}:{String(sec % 60).padStart(2, "0")}
          </div>
          <span className="text-sm font-semibold text-slate-400">
            {round} / {totalRounds} 세트
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-3 text-sm font-bold text-white shadow-lg hover:brightness-110 transition"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "정지" : "시작"}
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-white/10 transition"
          >
            <RotateCcw className="h-4 w-4" />
            리셋
          </button>
        </div>
      </div>
    </section>
  );
}
