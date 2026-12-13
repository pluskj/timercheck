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
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ||
      "2XiZVIMaTlvqy2yl8ekmTR9_Ja0qOdhzS90-oYXXeqA",
    other: process.env.NEXT_PUBLIC_NAVER_VERIFICATION
      ? { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_VERIFICATION }
      : undefined,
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
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600 text-white shadow-xs">
                <Timer className="h-5 w-5" />
              </span>
              <span className="text-lg">타이머체크</span>
              <span className="hidden rounded-full bg-rose-50 px-2 py-0.5 text-xs font-semibold text-rose-700 sm:inline-block">
                {CURRENT_YEAR}
              </span>
            </Link>
            <nav className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Link href="/#pomodoro" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-rose-700">
                뽀모도로
              </Link>
              <Link href="/#noise" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-rose-700">
                백색소음
              </Link>
              <Link href="/#tabata" className="rounded-md px-2.5 py-1.5 hover:bg-slate-100 hover:text-rose-700">
                타바타 운동
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-16 border-t border-slate-200 bg-white py-10 text-sm text-slate-500">
          <div className="mx-auto max-w-5xl px-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-semibold text-slate-800">
              <Timer className="h-4 w-4 text-rose-600" />
              <span>타이머체크 (TimerCheck)</span>
            </div>
            <div className="flex flex-wrap gap-4 text-xs">
              <Link href="/about/" className="hover:text-slate-900">서비스 소개</Link>
              <Link href="/privacy/" className="hover:text-slate-900">개인정보처리방침</Link>
              <Link href="/sitemap.xml" className="hover:text-slate-900">사이트맵</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
