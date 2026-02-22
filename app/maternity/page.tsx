"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import NavigationBar from "@/components/ui/NavigationBar";
import { maternityStages } from "@/lib/data/maternity-data";
import { setState } from "@/lib/store";

export default function MaternityStageSelectPage() {
  const router = useRouter();
  const [selectedStage, setSelectedStage] = useState<string | null>(null);

  const handleSelect = useCallback((stageId: string) => {
    setSelectedStage(stageId);
  }, []);

  const handleNext = useCallback(() => {
    if (!selectedStage) return;
    setState("maternity", { stage: selectedStage, safetyAnswers: [] });
    router.push("/maternity/safety");
  }, [selectedStage, router]);

  return (
    <ConsultationLayout
      title="임산부 프로그램"
      subtitle="현재 단계를 선택해주세요"
    >
      <div className="flex flex-col gap-4">
        {maternityStages.map((stage) => {
          const isSelected = selectedStage === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => handleSelect(stage.id)}
              className={`
                flex flex-col items-center gap-3 rounded-2xl border-2 px-6 py-7
                text-center transition-all duration-200 ease-in-out
                cursor-pointer select-none
                ${
                  isSelected
                    ? "border-[var(--primary)] bg-[var(--primary-light)] shadow-md"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                }
              `}
            >
              {/* Icon */}
              <span className="text-5xl leading-none">{stage.icon}</span>

              {/* Label */}
              <h2
                className={`
                  text-[18px] font-bold transition-colors duration-200
                  ${isSelected ? "text-[var(--primary-dark)]" : "text-[var(--foreground)]"}
                `}
              >
                {stage.label}
              </h2>

              {/* Description */}
              <p
                className={`
                  text-[14px] leading-relaxed transition-colors duration-200
                  ${isSelected ? "text-[var(--primary-dark)]/80" : "text-gray-500"}
                `}
              >
                {stage.description}
              </p>
            </button>
          );
        })}
      </div>

      <NavigationBar
        currentStep={1}
        totalSteps={4}
        onNext={handleNext}
        nextDisabled={selectedStage === null}
      />
    </ConsultationLayout>
  );
}
