import { CURRENT_YEAR } from "@/lib/config";
import { FocusTimer, StopwatchTimer, WhiteNoiseMixer, TabataTimer } from "@/components/Timers";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Subtle Ambient Background Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-rose-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:py-14 space-y-12">
        <section className="text-center space-y-3.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-semibold text-rose-300 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
            {CURRENT_YEAR} FREE FOCUS STUDIO
          </div>
          <h1 className="mx-auto max-w-3xl break-keep text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-tight">
            뽀모도로 · 스톱워치 · 헬스 운동 타이머
          </h1>
          <p className="mx-auto max-w-xl break-keep text-sm text-slate-300 sm:text-base">
            앱 설치나 로그인 없이 브라우저를 켜두고 바로 쓰는 집중 타이머, 구간 기록 스톱워치,
            헬스·타바타 인터벌 타이머, 백색소음 믹서입니다.
          </p>
        </section>

        <FocusTimer />
        <StopwatchTimer />
        <AdSlot slotName="timer-home-mid1" />
        <TabataTimer />
        <WhiteNoiseMixer />
        <AdSlot slotName="timer-home-mid2" />
      </div>
    </div>
  );
}
