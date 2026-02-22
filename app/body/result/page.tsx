"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import ResultCard from "@/components/ui/ResultCard";
import NavigationBar from "@/components/ui/NavigationBar";
import { bodyCategories, bodyTypes } from "@/lib/data/body-data";
import { classifyBodyType } from "@/lib/scoring";
import { getState } from "@/lib/store";
import { saveToNotion } from "@/lib/notion";
import type { BodyState } from "@/lib/store";

/** Map category IDs to the Korean labels expected by classifyBodyType */
const SCORING_LABELS: Record<string, string> = {
  bodyline: "바디라인/체형",
  slimming: "슬리밍",
  circulation: "부종·순환",
  pain: "통증·뻐근함",
};

export default function BodyResultPage() {
  const router = useRouter();
  const [state, setPageState] = useState<BodyState | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const stored = getState<BodyState>("body");
    if (
      !stored ||
      !stored.selectedCategories ||
      stored.selectedCategories.length === 0 ||
      !stored.checklistAnswers
    ) {
      router.replace("/body");
      return;
    }
    setPageState(stored);
  }, [router]);

  /** Convert category-ID-keyed answers to Korean-label-keyed answers for scoring */
  const result = useMemo(() => {
    if (!state?.checklistAnswers) return null;

    const converted: Record<string, boolean[]> = {};
    for (const [catId, checks] of Object.entries(state.checklistAnswers)) {
      const label = SCORING_LABELS[catId];
      if (label) {
        converted[label] = checks;
      }
    }

    return classifyBodyType(converted);
  }, [state]);

  /** Find the matching body type definition */
  const matchedType = useMemo(() => {
    if (!result) return null;
    return bodyTypes.find((t) => t.name === result.primaryType) ?? null;
  }, [result]);

  const handleComplete = useCallback(async () => {
    if (saving || !result || !matchedType) return;

    setSaving(true);
    try {
      await saveToNotion({
        programType: "바디 밸런스",
        results: {
          primaryType: result.primaryType,
          scores: result.scores,
          allTypes: result.allTypes,
          matchedTypeId: matchedType.id,
        },
        createdAt: new Date().toISOString(),
      });
    } catch {
      // Silently handle error; navigation continues
    }
    router.push("/");
  }, [saving, result, matchedType, router]);

  const handleBack = useCallback(() => {
    router.push("/body/checklist");
  }, [router]);

  if (!state || !result || !matchedType) return null;

  /** Calculate score percentage for a category (max 8 items) */
  const getScorePercent = (score: number) => Math.round((score / 8) * 100);

  return (
    <ConsultationLayout title="유형 분석 결과" subtitle="고객님의 바디 유형">
      <div className="flex flex-col gap-6">
        {/* ── Primary type hero card ── */}
        <div className="flex flex-col items-center gap-3 rounded-3xl border-2 border-[var(--primary)] bg-[var(--primary-light)] p-8 text-center shadow-md">
          <span className="text-6xl leading-none">{matchedType.icon}</span>
          <h2 className="text-[24px] font-bold text-[var(--primary-dark)]">
            {matchedType.name}
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--primary-dark)]/80">
            {matchedType.description}
          </p>
        </div>

        {/* ── Aroma recommendation ── */}
        <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-5 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-xl leading-none">🌿</span>
            <h3 className="text-[16px] font-bold text-[var(--foreground)]">
              추천 아로마
            </h3>
          </div>
          <p className="text-[17px] font-semibold text-amber-800">
            {matchedType.aroma}
          </p>
          <p className="mt-1 text-[14px] leading-relaxed text-amber-700/80">
            {matchedType.aromaDescription}
          </p>
        </div>

        {/* ── Recommended care ── */}
        <ResultCard
          title="추천 관리 프로그램"
          description="고객님의 유형에 맞는 관리 프로그램입니다."
          items={matchedType.recommendedCare}
          icon="✨"
          variant="highlight"
        />

        {/* ── Consultation script ── */}
        <ResultCard
          title="상담 포인트"
          description={matchedType.consultScript}
          icon="💬"
          variant="default"
        />

        {/* ── Score breakdown ── */}
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <span className="text-xl leading-none">📊</span>
            <h3 className="text-[16px] font-bold text-[var(--foreground)]">
              카테고리별 점수
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            {result.allTypes.map((entry) => {
              // Find the matching category for display label and icon
              const catEntry = Object.entries(SCORING_LABELS).find(
                ([, label]) => {
                  const mapped: Record<string, string> = {
                    "바디라인/체형": "바디라인유지형",
                    슬리밍: "셀룰라이트형",
                    "부종·순환": "붓기형",
                    "통증·뻐근함": "통증형",
                  };
                  return mapped[label] === entry.type;
                }
              );
              const catId = catEntry?.[0];
              const category = catId
                ? bodyCategories.find((c) => c.id === catId)
                : null;

              const percent = getScorePercent(entry.score);

              return (
                <div key={entry.type}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[14px] font-medium text-[var(--foreground)]">
                      {category && (
                        <span className="text-base leading-none">
                          {category.icon}
                        </span>
                      )}
                      {entry.type}
                    </span>
                    <span className="text-[13px] font-semibold text-[var(--primary)]">
                      {entry.score}/8
                    </span>
                  </div>

                  {/* Score bar */}
                  <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[var(--primary-light)] to-[var(--primary)] transition-all duration-500 ease-out"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <NavigationBar
        currentStep={3}
        totalSteps={3}
        onBack={handleBack}
        onNext={handleComplete}
        nextLabel={saving ? "저장 중..." : "상담 완료"}
        nextDisabled={saving}
      />
    </ConsultationLayout>
  );
}
