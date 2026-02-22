"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import NavigationBar from "@/components/ui/NavigationBar";
import { timelineTiers } from "@/lib/data/wedding-data";
import { calculateTimeline } from "@/lib/date-calc";
import { getState } from "@/lib/store";
import type { WeddingState } from "@/lib/store";

const tierColors: Record<string, { bg: string; border: string; text: string; badge: string; accent: string }> = {
  A: {
    bg: "bg-emerald-50",
    border: "border-emerald-300",
    text: "text-emerald-700",
    badge: "bg-emerald-500",
    accent: "text-emerald-600",
  },
  B: {
    bg: "bg-amber-50",
    border: "border-amber-300",
    text: "text-amber-700",
    badge: "bg-amber-500",
    accent: "text-amber-600",
  },
  C: {
    bg: "bg-rose-50",
    border: "border-rose-300",
    text: "text-rose-700",
    badge: "bg-rose-500",
    accent: "text-rose-600",
  },
};

export default function WeddingTimelinePage() {
  const router = useRouter();
  const [weddingDate, setWeddingDate] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const state = getState<WeddingState>("wedding");
    if (!state || !state.weddingDate) {
      router.replace("/wedding");
      return;
    }
    setWeddingDate(state.weddingDate);
    setReady(true);
  }, [router]);

  const timeline = useMemo(() => {
    if (!weddingDate) return null;
    return calculateTimeline(weddingDate);
  }, [weddingDate]);

  if (!ready || !timeline) return null;

  const dDay = timeline.weeksRemaining * 7;
  const currentTierColor = tierColors[timeline.tier];

  return (
    <ConsultationLayout title="관리 타임라인" subtitle="남은 기간에 맞는 관리 설계">
      <div className="flex flex-col gap-6">
        {/* D-Day Countdown */}
        <div className="animate-fade-in flex flex-col items-center gap-4 rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-[14px] font-medium text-gray-400">예식일까지</p>
          <div className="flex items-baseline gap-1">
            <span className="text-[48px] font-extrabold tracking-tight text-[var(--primary)]">
              D-{dDay}
            </span>
          </div>
          <div className="flex items-center gap-4 text-[14px] text-gray-500">
            <span>약 {timeline.monthsRemaining}개월</span>
            <span className="h-3 w-px bg-gray-300" />
            <span>{timeline.weeksRemaining}주</span>
          </div>

          {/* Tier Badge */}
          <div
            className={`
              mt-2 inline-flex items-center gap-2 rounded-full px-5 py-2
              ${currentTierColor.bg} ${currentTierColor.border} border
            `}
          >
            <span className={`text-[15px] font-bold ${currentTierColor.text}`}>
              Tier {timeline.tier}
            </span>
            <span className="h-3 w-px bg-gray-300" />
            <span className={`text-[14px] font-medium ${currentTierColor.accent}`}>
              {timeline.tierLabel}
            </span>
          </div>
        </div>

        {/* Current Tier Detail */}
        {(() => {
          const currentTier = timelineTiers.find((t) => t.id === timeline.tier);
          if (!currentTier) return null;

          return (
            <div
              className={`
                animate-slide-up rounded-2xl border-2 p-5
                ${currentTierColor.bg} ${currentTierColor.border}
              `}
              style={{ animationDelay: "0.1s" }}
            >
              <p className={`text-[15px] leading-relaxed ${currentTierColor.text}`}>
                {currentTier.description}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className={`text-[13px] font-semibold ${currentTierColor.accent}`}>
                  접근 방식
                </span>
                <span className={`text-[14px] ${currentTierColor.text}`}>
                  {currentTier.approach}
                </span>
              </div>
            </div>
          );
        })()}

        {/* All Tiers Visual */}
        <div className="flex flex-col gap-3">
          <h3 className="text-[15px] font-semibold text-[var(--foreground)]">
            타임라인 구간
          </h3>

          {timelineTiers.map((tier, index) => {
            const isCurrentTier = tier.id === timeline.tier;
            const colors = tierColors[tier.id];

            return (
              <div
                key={tier.id}
                className={`
                  animate-fade-in rounded-2xl border-2 p-4 transition-all duration-300
                  ${
                    isCurrentTier
                      ? `${colors.bg} ${colors.border} shadow-md`
                      : "border-gray-200 bg-white opacity-60"
                  }
                `}
                style={{ animationDelay: `${0.2 + index * 0.08}s` }}
              >
                <div className="flex items-center gap-3">
                  {/* Tier badge */}
                  <div
                    className={`
                      flex h-10 w-10 shrink-0 items-center justify-center rounded-full
                      text-[14px] font-bold text-white
                      ${isCurrentTier ? colors.badge : "bg-gray-300"}
                    `}
                  >
                    {tier.id}
                  </div>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center gap-2">
                      <span
                        className={`
                          text-[15px] font-semibold
                          ${isCurrentTier ? colors.text : "text-gray-500"}
                        `}
                      >
                        {tier.label}
                      </span>
                      {isCurrentTier && (
                        <span
                          className={`
                            rounded-full px-2 py-0.5 text-[11px] font-bold text-white
                            ${colors.badge}
                          `}
                        >
                          현재
                        </span>
                      )}
                    </div>
                    <span
                      className={`
                        text-[13px]
                        ${isCurrentTier ? colors.accent : "text-gray-400"}
                      `}
                    >
                      {tier.monthRange}
                    </span>
                  </div>
                </div>

                {isCurrentTier && (
                  <p className={`mt-2 text-[13px] leading-relaxed ${colors.text}`}>
                    {tier.approach}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <NavigationBar
        currentStep={3}
        totalSteps={5}
        onBack={() => router.push("/wedding/concerns")}
        onNext={() => router.push("/wedding/recommendations")}
      />
    </ConsultationLayout>
  );
}
