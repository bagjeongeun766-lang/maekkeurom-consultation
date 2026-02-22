"use client";

import { useEffect } from "react";
import ProgramCard from "@/components/ui/ProgramCard";
import { clearAll } from "@/lib/store";

const programs = [
  {
    title: "윤곽 밸런스",
    description: "얼굴 윤곽 고민 체크 & 맞춤 관리 안내",
    icon: "💎",
    href: "/contour",
  },
  {
    title: "바디 밸런스",
    description: "바디 고민 체크 & 유형별 관리 설계",
    icon: "🧘‍♀️",
    href: "/body",
  },
  {
    title: "웨딩 프로그램",
    description: "D-Day 맞춤 웨딩 케어 설계",
    icon: "👗",
    href: "/wedding",
  },
  {
    title: "임산부 프로그램",
    description: "안전한 산전·산후 맞춤 케어",
    icon: "🤰",
    href: "/maternity",
  },
];

export default function Home() {
  useEffect(() => {
    clearAll();
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--background)]">
      {/* Header */}
      <header className="px-6 pt-[env(safe-area-inset-top)]">
        <div className="pb-2 pt-12">
          <h1 className="text-[28px] font-bold tracking-tight text-[var(--foreground)]">
            매끄롬
          </h1>
          <p className="mt-1 text-[15px] text-[var(--muted)]">
            고객 맞춤 상담 시스템
          </p>
        </div>
        <div className="mt-4 h-px bg-gradient-to-r from-[var(--primary-light)] via-[var(--primary)] to-[var(--primary-light)] opacity-30" />
      </header>

      {/* Program Selection */}
      <main className="flex flex-1 flex-col px-6 py-8">
        <p className="mb-6 text-[16px] font-medium text-[var(--foreground)]">
          상담 프로그램을 선택해주세요
        </p>

        <div className="flex flex-col items-center gap-4">
          {programs.map((program) => (
            <ProgramCard
              key={program.href}
              title={program.title}
              description={program.description}
              icon={program.icon}
              href={program.href}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 pb-8 pt-4 text-center">
        <p className="text-[13px] text-[var(--muted)]">
          매끄롬 에스테틱 상담 시스템 v1.0
        </p>
      </footer>
    </div>
  );
}
