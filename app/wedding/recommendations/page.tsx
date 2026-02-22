"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import ResultCard from "@/components/ui/ResultCard";
import NavigationBar from "@/components/ui/NavigationBar";
import {
  weddingConcerns,
  recommendationCards,
} from "@/lib/data/wedding-data";
import { calculateTimeline } from "@/lib/date-calc";
import { getState } from "@/lib/store";
import type { WeddingState } from "@/lib/store";

export default function WeddingRecommendationsPage() {
  const router = useRouter();
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [weddingDate, setWeddingDate] = useState("");
  const [ready, setReady] = useState(false);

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

  /** Get icon for a concern ID */
  const getIconForConcern = (concernId: string): string | undefined => {
    const concern = weddingConcerns.find((c) => c.id === concernId);
    return concern?.icon;
  };

  if (!ready || !timeline) return null;

  return (
    <ConsultationLayout title="맞춤 추천" subtitle="선택하신 고민에 맞는 관리 플랜">
      <div className="flex flex-col gap-4">
        {/* Summary badge */}
        <div className="animate-fade-in flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-light)]">
            <span className="text-lg">💒</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[14px] font-semibold text-[var(--foreground)]">
              Tier {timeline.tier} · {timeline.tierLabel}
            </span>
            <span className="text-[13px] text-gray-500">
              {selectedConcerns.length}개 고민 · {matchedCards.length}개 추천 플랜
            </span>
          </div>
        </div>

        {/* Recommendation Cards */}
        {matchedCards.map((card, index) => (
          <div
            key={`${card.concernId}-${card.tierId}`}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <ResultCard
              title={card.title}
              description={card.description}
              items={[
                ...card.keyPoints,
                `회차: ${card.sessions}`,
                `주기: ${card.frequency}`,
              ]}
              icon={getIconForConcern(card.concernId)}
              variant="highlight"
            />
          </div>
        ))}

        {matchedCards.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-12 text-center">
            <span className="text-4xl">🔍</span>
            <p className="text-[15px] text-gray-500">
              선택하신 조건에 맞는 추천 플랜이 없습니다.
              <br />
              고민 항목을 다시 확인해주세요.
            </p>
          </div>
        )}
      </div>

      <NavigationBar
        currentStep={4}
        totalSteps={5}
        onBack={() => router.push("/wedding/timeline")}
        onNext={() => router.push("/wedding/summary")}
      />
    </ConsultationLayout>
  );
}
