"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import DatePicker from "@/components/ui/DatePicker";
import NavigationBar from "@/components/ui/NavigationBar";
import { setState } from "@/lib/store";

export default function WeddingIntroPage() {
  const router = useRouter();
  const [weddingDate, setWeddingDate] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleNext = useCallback(() => {
    setState("wedding", { weddingDate, selectedConcerns: [] });
    router.push("/wedding/concerns");
  }, [weddingDate, router]);

  return (
    <ConsultationLayout title="웨딩 프로그램" subtitle="특별한 날을 위한 맞춤 케어">
      {/* Intro Visual */}
      <div className="flex flex-col items-center gap-6">
        {/* Wedding Icon */}
        <div className="animate-fade-in flex flex-col items-center gap-4 pt-4">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[var(--primary-light)] to-white shadow-lg">
            <span className="text-5xl">💒</span>
          </div>
          <div className="text-center">
            <h2 className="text-[22px] font-bold text-[var(--foreground)]">
              웨딩 프로그램
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-gray-500">
              예식일까지 남은 기간에 맞춰
              <br />
              최적의 관리 플랜을 설계해 드립니다
            </p>
          </div>
        </div>

        {/* Decorative divider */}
        <div className="flex w-full items-center gap-3 px-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--primary-light)]" />
          <span className="text-[var(--primary)]">✦</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--primary-light)]" />
        </div>

        {/* Date Picker Section */}
        <div
          className="animate-slide-up w-full rounded-2xl bg-white p-6 shadow-sm"
          style={{ animationDelay: "0.15s" }}
        >
          <DatePicker
            value={weddingDate}
            onChange={setWeddingDate}
            label="예식 날짜"
            min={today}
          />

          {weddingDate && (
            <div className="mt-4 rounded-xl bg-[var(--primary-light)] bg-opacity-40 px-4 py-3 text-center">
              <p className="text-[14px] text-[var(--primary-dark)]">
                소중한 날을 위한 맞춤 케어를 준비하겠습니다
              </p>
            </div>
          )}
        </div>

        {/* Info cards */}
        <div
          className="animate-slide-up grid w-full grid-cols-3 gap-3"
          style={{ animationDelay: "0.3s" }}
        >
          {[
            { icon: "📅", label: "맞춤 타임라인" },
            { icon: "💎", label: "고민별 설계" },
            { icon: "✨", label: "전문 케어" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-2 rounded-xl bg-white p-4 shadow-sm"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-[13px] font-medium text-gray-600">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <NavigationBar
        currentStep={1}
        totalSteps={5}
        onNext={handleNext}
        nextDisabled={!weddingDate}
      />
    </ConsultationLayout>
  );
}
