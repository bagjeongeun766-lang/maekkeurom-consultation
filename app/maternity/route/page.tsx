"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import NavigationBar from "@/components/ui/NavigationBar";
import { maternityStages, careRoutes } from "@/lib/data/maternity-data";
import { getState } from "@/lib/store";
import { saveToNotion } from "@/lib/notion";
import type { MaternityState } from "@/lib/store";

export default function MaternityCareRoutePage() {
  const router = useRouter();
  const [stage, setStage] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const state = getState<MaternityState>("maternity");
    if (!state || !state.stage) {
      router.replace("/maternity");
      return;
    }
    setStage(state.stage);
    setReady(true);
  }, [router]);

  const matchedRoute = useMemo(() => {
    return careRoutes.find((r) => r.stageId === stage);
  }, [stage]);

  const stageLabel = useMemo(() => {
    const found = maternityStages.find((s) => s.id === stage);
    return found ? found.label : "";
  }, [stage]);

  const handleComplete = useCallback(async () => {
    setSaving(true);
    try {
      const state = getState<MaternityState>("maternity");
      await saveToNotion({
        programType: "임산부 프로그램",
        results: {
          stage,
          stageLabel,
          careRoute: matchedRoute?.steps ?? [],
          ...(state ?? {}),
        },
        createdAt: new Date().toISOString(),
      });
      alert("상담이 저장되었습니다");
      router.push("/");
    } catch {
      alert("저장 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setSaving(false);
    }
  }, [stage, stageLabel, matchedRoute, router]);

  if (!ready) return null;

  return (
    <ConsultationLayout title="관리 루트" subtitle="맞춤 케어 경로">
      {/* Stage badge */}
      <div className="mb-6 flex items-center justify-center">
        <span className="rounded-full bg-[var(--primary-light)] px-5 py-2 text-[14px] font-semibold text-[var(--primary-dark)]">
          {stageLabel}
        </span>
      </div>

      {/* Timeline */}
      {matchedRoute && (
        <div className="relative pl-10">
          {/* Vertical line */}
          <div className="absolute left-[18px] top-2 bottom-2 w-0.5 bg-[var(--primary-light)]" />

          <div className="flex flex-col gap-8">
            {matchedRoute.steps.map((step, index) => (
              <div
                key={index}
                className="animate-fade-in relative"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Numbered circle on the timeline */}
                <div
                  className="
                    absolute -left-10 top-0
                    flex h-9 w-9 items-center justify-center
                    rounded-full border-[3px] border-[var(--primary)]
                    bg-white text-[14px] font-bold text-[var(--primary)]
                    shadow-sm
                  "
                >
                  {index + 1}
                </div>

                {/* Phase card */}
                <div className="rounded-2xl border border-gray-100 bg-[var(--card-bg)] p-5 shadow-sm">
                  {/* Phase name + duration badge */}
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="text-[16px] font-bold text-[var(--foreground)]">
                      {step.phase}
                    </h3>
                    <span className="shrink-0 rounded-full bg-[var(--primary-light)] px-3 py-1 text-[12px] font-semibold text-[var(--primary-dark)]">
                      {step.duration}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-[14px] leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <NavigationBar
        currentStep={4}
        totalSteps={4}
        onBack={() => router.push("/maternity/questions")}
        onNext={handleComplete}
        nextLabel={saving ? "저장 중..." : "상담 완료"}
        nextDisabled={saving}
      />
    </ConsultationLayout>
  );
}
