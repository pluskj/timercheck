"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Volume2, VolumeX, Flame } from "lucide-react";

function playBeep(freq = 880, duration = 0.18) {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // ignore audio errors
  }
}

export function FocusTimer() {
  const [mode, setMode] = useState<"focus" | "short" | "long">("focus");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(0);

  const durations = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          playBeep(880, 0.4);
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
    setSecondsLeft(durations[m]);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <section id="pomodoro" className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2 text-xs font-bold">
          {[
            { id: "focus", label: "집중 25분" },
            { id: "short", label: "휴식 5분" },
            { id: "long", label: "긴 휴식 15분" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => switchMode(t.id as "focus" | "short" | "long")}
              className={`rounded-full px-4 py-1.5 transition ${
                mode === t.id ? "bg-rose-600 text-white" : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-semibold text-slate-400">
          완료한 집중 세션: <strong className="text-rose-400">{sessions}회</strong>
        </span>
      </div>

      <div className="my-10 text-center">
        <div className="font-mono text-7xl font-extrabold tracking-tight sm:text-8xl">
          {mins}:{secs}
        </div>
        <p className="mt-2 text-xs text-slate-400">
          {mode === "focus" ? "지금은 방해 없이 한 가지 일에 집중할 시간입니다" : "잠시 눈을 쉬고 스트레칭하세요"}
        </p>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-8 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-rose-500"
        >
          {running ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          {running ? "일시정지" : "시작하기"}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSecondsLeft(durations[mode]);
          }}
          className="inline-flex items-center gap-1.5 rounded-2xl bg-white/10 px-5 py-3.5 text-sm font-semibold text-slate-200 hover:bg-white/20"
        >
          <RotateCcw className="h-4 w-4" />
          리셋
        </button>
      </div>
    </section>
  );
}

export function WhiteNoiseMixer() {
  const [active, setActive] = useState<"off" | "rain" | "cafe" | "brown">("off");
  const [volume, setVolume] = useState(0.35);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const srcRef = useRef<AudioBufferSourceNode | null>(null);

  const stopNoise = () => {
    try {
      srcRef.current?.stop();
      srcRef.current?.disconnect();
    } catch {
      // ignore
    }
    srcRef.current = null;
  };

  const startNoise = (type: "rain" | "cafe" | "brown") => {
    stopNoise();
    const ctx =
      ctxRef.current ||
      new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    ctxRef.current = ctx;
    if (ctx.state === "suspended") ctx.resume();

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (type === "brown") {
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.2;
      } else if (type === "rain") {
        data[i] = white * 0.45;
      } else {
        data[i] = (lastOut + 0.06 * white) / 1.06;
        lastOut = data[i];
        data[i] *= 1.8;
      }
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = type === "rain" ? 1800 : type === "cafe" ? 900 : 420;

    const gain = ctx.createGain();
    gain.gain.value = volume;
    gainRef.current = gain;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    srcRef.current = src;
    setActive(type);
  };

  useEffect(() => {
    if (gainRef.current) gainRef.current.gain.value = volume;
  }, [volume]);

  useEffect(() => () => stopNoise(), []);

  return (
    <section id="noise" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
            {active === "off" ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            무료 백색소음 플레이어
          </span>
          <h2 className="mt-2 text-xl font-bold text-slate-900">공부·업무 집중용 사운드</h2>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
          <span>볼륨</span>
          <input
            type="range"
            min={0.05}
            max={0.8}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-28 accent-sky-600"
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {[
          { id: "rain", label: "🌧️ 빗소리", desc: "차분한 빗방울 백색소음" },
          { id: "cafe", label: "☕ 카페 소음", desc: "부드러운 공간 앰비언스" },
          { id: "brown", label: "🔥 깊은 파도/바람", desc: "저음역 브라운 노이즈" },
        ].map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => startNoise(s.id as "rain" | "cafe" | "brown")}
            className={`rounded-2xl border p-4 text-left transition ${
              active === s.id
                ? "border-sky-600 bg-sky-50 text-sky-900"
                : "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-sky-300"
            }`}
          >
            <div className="text-sm font-bold">{s.label}</div>
            <div className="mt-1 text-xs text-slate-500">{s.desc}</div>
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            stopNoise();
            setActive("off");
          }}
          className={`rounded-2xl border p-4 text-left transition ${
            active === "off"
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          <div className="text-sm font-bold">🔇 소리 끄기</div>
          <div className="mt-1 text-xs opacity-75">재생 중지</div>
        </button>
      </div>
    </section>
  );
}

export function TabataTimer() {
  const [workSec, setWorkSec] = useState(20);
  const [restSec, setRestSec] = useState(10);
  const [rounds, setRounds] = useState(8);
  const [currentRound, setCurrentRound] = useState(1);
  const [phase, setPhase] = useState<"work" | "rest">("work");
  const [secLeft, setSecLeft] = useState(20);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecLeft((prev) => {
        if (prev > 1) return prev - 1;
        playBeep(phase === "work" ? 660 : 980, 0.25);
        if (phase === "work") {
          setPhase("rest");
          return restSec;
        }
        if (currentRound >= rounds) {
          setRunning(false);
          return 0;
        }
        setCurrentRound((r) => r + 1);
        setPhase("work");
        return workSec;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, phase, currentRound, rounds, workSec, restSec]);

  const reset = () => {
    setRunning(false);
    setPhase("work");
    setCurrentRound(1);
    setSecLeft(workSec);
  };

  return (
    <section id="tabata" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 space-y-5">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
        <Flame className="h-3.5 w-3.5" />
        타바타 · 인터벌 운동 타이머
      </span>
      <h2 className="text-xl font-bold text-slate-900">고강도 인터벌 (운동 {workSec}초 / 휴식 {restSec}초)</h2>

      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600">운동 시간 (초)</label>
          <input type="number" min={5} value={workSec} onChange={(e) => { const v = Math.max(5, Number(e.target.value)); setWorkSec(v); if (!running) setSecLeft(v); }} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">휴식 시간 (초)</label>
          <input type="number" min={5} value={restSec} onChange={(e) => setRestSec(Math.max(5, Number(e.target.value)))} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600">총 라운드</label>
          <input type="number" min={1} value={rounds} onChange={(e) => setRounds(Math.max(1, Number(e.target.value)))} className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold" />
        </div>
      </div>

      <div className={`rounded-2xl p-6 text-center ${phase === "work" ? "bg-amber-50 border border-amber-200" : "bg-emerald-50 border border-emerald-200"}`}>
        <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Round {currentRound} / {rounds} · {phase === "work" ? "🔥 운동 (WORK)" : "💧 휴식 (REST)"}
        </div>
        <div className="mt-2 font-mono text-6xl font-extrabold text-slate-900">{secLeft}s</div>
        <div className="mt-4 flex justify-center gap-2">
          <button type="button" onClick={() => setRunning((r) => !r)} className="rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-bold text-white hover:bg-slate-800">
            {running ? "일시정지" : "운동 시작"}
          </button>
          <button type="button" onClick={reset} className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700">
            초기화
          </button>
        </div>
      </div>
    </section>
  );
}
