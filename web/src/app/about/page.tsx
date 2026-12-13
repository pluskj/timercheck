import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "서비스 소개",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 space-y-6">
      <Link href="/" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-700">
        <ArrowLeft className="h-3.5 w-3.5" />
        홈으로 돌아가기
      </Link>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4 text-sm leading-relaxed text-slate-700">
        <h1 className="text-2xl font-extrabold text-slate-900">타이머체크(TimerCheck) 소개</h1>
        <p>
          타이머체크는 공부·업무 집중을 위한 뽀모도로 타이머, 브라우저 기반 무료 백색소음 믹서,
          타바타 인터벌 운동 타이머를 로그인 없이 제공하는 웹 유틸리티입니다.
        </p>
      </div>
    </article>
  );
}
