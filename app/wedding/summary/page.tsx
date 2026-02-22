"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import NavigationBar from "@/components/ui/NavigationBar";
import {
  weddingConcerns,
  timelineTiers,
  recommendationCards,
} from "@/lib/data/wedding-data";
import { calculateTimeline } from "@/lib/date-calc";
import { getState } from "@/lib/store";
import { saveToNotion } from "@/lib/notion";
import type { WeddingState } from "@/lib/store";

const tierBadgeColors: Record<string, string> = {
  A: "bg-emerald-100 text-emerald-700 border-emerald-200",
  B: "bg-amber-100 text-amber-700 border-amber-200",
  C: "bg-rose-100 text-rose-700 border-rose-200",
};

export default function WeddingSummaryPage() {
  const router = useRouter();
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [weddingDate, setWeddingDate] = useState("");
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const state = getState<WeddingState>("wedding");
    if (!state || !state.weddingDate || !state.selectedConcerns?.length) {
      router.replace("/wedding");
      return;
    }
    setWeddingDate(state.weddingDate);
    setSelectedConcerns(state.selectedConcerns);
    setReady(true);
  }, [router]);

  const timeline = useMemo(() => {
    if (!weddingDate) return null;
    return calculateTimeline(weddingDate);
  }, [weddingDate]);

  const matchedCards = useMemo(() => {
    if (!timeline) return [];
    return recommendationCards.filter(
      (card) =>
        selectedConcerns.includes(card.concernId) &&
        card.tierId === timeline.tier
    );
  }, [selectedConcerns, timeline]);

  const currentTier = useMemo(() => {
    if (!timeline) return null;
    return timelineTiers.find((t) => t.id === timeline.tier) ?? null;
  }, [timeline]);

  const concernLabels = useMemo(() => {
    return selectedConcerns
      .map((id) => {
        const concern = weddingConcerns.find((c) => c.id === id);
        return concern ? `${concern.icon} ${concern.label}` : id;
      });
  }, [selectedConcerns]);

  /** Format date to Korean */
  const formattedDate = useMemo(() => {
    if (!weddingDate) return "";
    try {
      const date = new Date(weddingDate + "T00:00:00");
      return new Intl.DateTimeFormat("ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "short",
      }).format(date);
    } catch {
      return weddingDate;
    }
  }, [weddingDate]);

  const handleComplete = useCallback(async () => {
    if (saving || saved) return;
    setSaving(true);

    await saveToNotion({
      programType: "wedding",
      results: {
        weddingDate,
        selectedConcerns,
        tier: timeline?.tier,
        tierLabel: timeline?.tierLabel,
        monthsRemaining: timeline?.monthsRemaining,
        weeksRemaining: timeline?.weeksRemaining,
        recommendations: matchedCards.map((c) => c.title),
      },
      createdAt: new Date().toISOString(),
    });

    setSaved(true);
    setSaving(false);

    setTimeout(() => {
      router.push("/");
    }, 1800);
  }, [saving, saved, weddingDate, selectedConcerns, timeline, matchedCards, router]);

  if (!ready || !timeline || !currentTier) return null;

  const dDay = timeline.weeksRemaining * 7;

  return (
    <ConsultationLayout title="결과 요약" subtitle="웨딩 케어 플랜 요약">
      {/* Success overlay */}
      {saved && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="animate-slide-up flex flex-col items-center gap-4 rounded-3xl bg-white px-10 py-8 shadow-xl">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <svg
                className="h-8 w-8 text-emerald-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <p className="text-[17px] font-bold text-[var(--foreground)]">
              상담이 완료되었습니다
            </p>
            <p className="text-[14px] text-gray-500">
              홈 화면으로 이동합니다
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-5">
        {/* Report Header */}
        <div className="animate-fade-in rounded-2xl bg-white p-6 shadow-sm">
          {/* Title bar */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-light)]">
                <span className="text-xl">💒</span>
              </div>
              <div>
                <h2 className="text-[17px] font-bold text-[var(--foreground)]">
                  웨딩 케어 플랜
                </h2>
                <p className="text-[12px] text-gray-400">
                  매끄롬 맞춤 상담 리포트
                </p>
              </div>
            </div>
            <span
              className={`
                rounded-full border px-3 py-1 text-[12px] font-bold
                ${tierBadgeColors[timeline.tier]}
              `}
            >
              Tier {timeline.tier}
            </span>
          </div>

          {/* Wedding date + countdown */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-[13px] font-medium text-gray-400">
                예식일
              </span>
              <span className="text-[15px] font-semibold text-[var(--foreground)]">
                {formattedDate}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[13px] font-medium text-gray-400">
                남은 기간
              </span>
              <span className="text-[20px] font-extrabold text-[var(--primary)]">
                D-{dDay}
              </span>
            </div>
          </div>

          {/* Time detail */}
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-2.5">
            <div className="flex flex-1 flex-col items-center">
              <span className="text-[20px] font-bold text-[var(--foreground)]">
                {timeline.monthsRemaining}
              </span>
              <span className="text-[12px] text-gray-400">개월</span>
            </div>
            <div className="h-6 w-px bg-gray-200" />
            <div className="flex flex-1 flex-col items-center">
              <span className="text-[20px] font-bold text-[var(--foreground)]">
                {timeline.weeksRemaining}
              </span>
              <span className="text-[12px] text-gray-400">주</span>
            </div>
            <div className="h-6 w-px bg-gray-200" />
            <div className="flex flex-1 flex-col items-center">
              <span className="text-[20px] font-bold text-[var(--foreground)]">
                {dDay}
              </span>
              <span className="text-[12px] text-gray-400">일</span>
            </div>
          </div>
        </div>

        {/* Timeline Tier */}
        <div
          className="animate-slide-up rounded-2xl bg-white p-5 shadow-sm"
          style={{ animationDelay: "0.1s" }}
        >
          <h3 className="mb-3 text-[14px] font-semibold text-gray-400">
            관리 타임라인
          </h3>
          <div className="flex items-center gap-3">
            <span
              className={`
                rounded-full border px-3 py-1 text-[13px] font-bold
                ${tierBadgeColors[timeline.tier]}
              `}
            >
              {currentTier.label}
            </span>
            <span className="text-[14px] text-gray-500">
              {currentTier.monthRange}
            </span>
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-gray-600">
            {currentTier.description}
          </p>
          <div className="mt-3 rounded-lg bg-gray-50 px-3 py-2">
            <span className="text-[13px] text-gray-500">
              <span className="font-medium text-gray-600">접근:</span>{" "}
              {currentTier.approach}
            </span>
          </div>
        </div>

        {/* Selected Concerns */}
        <div
          className="animate-slide-up rounded-2xl bg-white p-5 shadow-sm"
          style={{ animationDelay: "0.15s" }}
        >
          <h3 className="mb-3 text-[14px] font-semibold text-gray-400">
            선택한 고민
          </h3>
          <div className="flex flex-wrap gap-2">
            {concernLabels.map((label) => (
              <span
                key={label}
                className="rounded-full border border-[var(--primary-light)] bg-[var(--primary-light)] bg-opacity-50 px-4 py-1.5 text-[14px] font-medium text-[var(--primary-dark)]"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Recommended Programs */}
        <div
          className="animate-slide-up rounded-2xl bg-white p-5 shadow-sm"
          style={{ animationDelay: "0.2s" }}
        >
          <h3 className="mb-3 text-[14px] font-semibold text-gray-400">
            추천 관리 프로그램
          </h3>
          <div className="flex flex-col gap-3">
            {matchedCards.map((card) => {
              const concern = weddingConcerns.find(
                (c) => c.id === card.concernId
              );
              return (
                <div
                  key={`${card.concernId}-${card.tierId}`}
                  className="rounded-xl border border-gray-100 bg-gray-50 p-4"
                >
                  <div className="flex items-start gap-3">
                    {concern && (
                      <span className="mt-0.5 text-xl">{concern.icon}</span>
                    )}
                    <div className="flex flex-1 flex-col gap-1">
                      <span className="text-[15px] font-semibold text-[var(--foreground)]">
                        {card.title}
                      </span>
                      <span className="text-[13px] leading-relaxed text-gray-500">
                        {card.description}
                      </span>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="rounded-md bg-[var(--primary-light)] px-2 py-0.5 text-[12px] font-medium text-[var(--primary-dark)]">
                          {card.sessions}
                        </span>
                        <span className="rounded-md bg-[var(--primary-light)] px-2 py-0.5 text-[12px] font-medium text-[var(--primary-dark)]">
                          {card.frequency}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Overall approach */}
        <div
          className="animate-slide-up rounded-2xl border-2 border-[var(--primary-light)] bg-[var(--primary-light)] bg-opacity-30 p-5"
          style={{ animationDelay: "0.25s" }}
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">✨</span>
            <h3 className="text-[14px] font-semibold text-[var(--primary-dark)]">
              종합 관리 방향
            </h3>
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-[var(--primary-dark)]">
            예식일까지 {timeline.monthsRemaining}개월(약 {timeline.weeksRemaining}주) 남은
            기간 동안, {currentTier.label} 방식으로{" "}
            {concernLabels.map((l) => l.replace(/^[^\s]+ /, "")).join(", ")}{" "}
            관리를 진행합니다. {currentTier.approach} 단계로 최적의 결과를
            만들어 드리겠습니다.
          </p>
        </div>
      </div>

      <NavigationBar
        currentStep={5}
        totalSteps={5}
        onBack={() => router.push("/wedding/recommendations")}
        onNext={handleComplete}
        nextLabel={saving ? "저장 중..." : "상담 완료"}
        nextDisabled={saving || saved}
      />
    </ConsultationLayout>
  );
}
