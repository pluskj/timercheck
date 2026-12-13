import { CURRENT_YEAR } from "@/lib/config";
import { FocusTimer, WhiteNoiseMixer, TabataTimer } from "@/components/Timers";
import { AdSlot } from "@/components/AdSlot";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12 space-y-10">
      <section className="text-center space-y-3">
        <h1 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {CURRENT_YEAR} 뽀모도로 · 백색소음 · 타바타 타이머
        </h1>
        <p className="mx-auto max-w-2xl text-sm text-slate-600 sm:text-base">
          앱 설치나 로그인 없이 브라우저를 켜두고 바로 쓰는 집중 타이머, 백색소음 믹서, 운동
          인터벌 타이머입니다.
        </p>
      </section>

      <FocusTimer />
      <AdSlot slotName="timer-home-mid1" />
      <WhiteNoiseMixer />
      <TabataTimer />
      <AdSlot slotName="timer-home-mid2" />
    </div>
  );
}
