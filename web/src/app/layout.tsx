import type { Metadata } from "next";
import Link from "next/link";
import { Timer } from "lucide-react";
import { CURRENT_YEAR, SITE_URL } from "@/lib/config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `타이머체크 — ${CURRENT_YEAR} 뽀모도로 공부 타이머 · 백색소음 · 타바타 운동 타이머`,
    template: "%s | 타이머체크",
  },
  description:
    "화면 켜두고 쓰는 무료 뽀모도로 집중 타이머(25분/5분), 빗소리·카페 백색소음 믹서, 타바타 인터벌 운동 타이머를 로그인 없이 바로 사용하세요.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "타이머체크",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "타이머체크" }],
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ||
      "2XiZVIMaTlvqy2yl8ekmTR9_Ja0qOdhzS90-oYXXeqA",
    other: {
      "naver-site-verification":
        process.env.NEXT_PUBLIC_NAVER_VERIFICATION || "518a2a99ca58e9116244488a8e6a4c141ececfd7",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const adsenseId =
    process.env.NEXT_PUBLIC_ADSENSE_ID || "ca-pub-5710532873615835";

  return (
    <html lang="ko">
      <head>
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className="min-h-screen flex flex-col overflow-x-hidden bg-[#070913] text-slate-100 antialiased selection:bg-rose-500/30">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070913]/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 text-white shadow-lg shadow-rose-900/50">
                <Timer className="h-4.5 w-4.5" />
              </span>
              <span className="text-lg tracking-tight">타이머체크</span>
              <span className="hidden rounded-full border border-rose-400/30 bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-300 sm:inline-block">
                {CURRENT_YEAR}
              </span>
            </Link>
            <nav className="flex items-center gap-1 text-xs sm:text-sm font-medium text-slate-300">
              <Link href="/#pomodoro" className="rounded-xl px-2.5 py-1.5 hover:bg-white/10 hover:text-white transition">
                뽀모도로
              </Link>
              <Link href="/#stopwatch" className="rounded-xl px-2.5 py-1.5 hover:bg-white/10 hover:text-white transition">
                스톱워치
              </Link>
              <Link href="/#tabata" className="rounded-xl px-2.5 py-1.5 hover:bg-white/10 hover:text-white transition">
                헬스·타바타
              </Link>
              <Link href="/#noise" className="hidden sm:inline-block rounded-xl px-2.5 py-1.5 hover:bg-white/10 hover:text-white transition">
                백색소음
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-16 border-t border-white/10 bg-[#05070f] py-10 text-sm text-slate-400">
          <div className="mx-auto max-w-5xl px-4 space-y-5">
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4 text-xs">
              <span className="font-bold text-slate-300 mr-1">무료 패밀리 서비스:</span>
              <a href="https://play.mpluskj.com/" className="rounded-lg bg-white/5 px-2.5 py-1 hover:bg-white/10 hover:text-white transition">Game Collection ↗</a>
              <a href="https://test.mpluskj.com/" className="rounded-lg bg-white/5 px-2.5 py-1 hover:bg-white/10 hover:text-white transition">MBTI·감정진단 ↗</a>
              <a href="https://pick.mpluskj.com/" className="rounded-lg bg-white/5 px-2.5 py-1 hover:bg-white/10 hover:text-white transition">룰렛·사다리 ↗</a>
              <a href="https://jiwon.mpluskj.com/" className="rounded-lg bg-white/5 px-2.5 py-1 hover:bg-white/10 hover:text-white transition">정부지원금 ↗</a>
            </div>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 font-semibold text-slate-200">
                <Timer className="h-4 w-4 text-rose-400" />
                <span>타이머체크 (TimerCheck)</span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs">
                <Link href="/about/" className="hover:text-white">서비스 소개</Link>
                <Link href="/privacy/" className="hover:text-white">개인정보처리방침</Link>
                <Link href="/sitemap.xml" className="hover:text-white">사이트맵</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
