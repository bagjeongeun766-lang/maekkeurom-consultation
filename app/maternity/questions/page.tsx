"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import NavigationBar from "@/components/ui/NavigationBar";
import { maternityStages, stageQuestions } from "@/lib/data/maternity-data";
import { getState, setState } from "@/lib/store";
import type { MaternityState } from "@/lib/store";

export default function MaternityQuestionsPage() {
  const router = useRouter();
  const [stage, setStage] = useState<string>("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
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

  const filteredQuestions = useMemo(() => {
    return stageQuestions.filter((q) => q.stageId === stage);
  }, [stage]);

  const stageLabel = useMemo(() => {
    const found = maternityStages.find((s) => s.id === stage);
    return found ? found.label : "";
  }, [stage]);

  const allAnswered = useMemo(() => {
    return (
      filteredQuestions.length > 0 &&
      filteredQuestions.every((q) => answers[q.id] !== undefined)
    );
  }, [filteredQuestions, answers]);

  const handleSelectOption = useCallback(
    (questionId: string, option: string) => {
      setAnswers((prev) => ({ ...prev, [questionId]: option }));
    },
    []
  );

  const handleNext = useCallback(() => {
    // Merge answers into existing state
    const state = getState<MaternityState>("maternity");
    setState("maternity", {
      ...state,
      stage,
      answers,
    });
    router.push("/maternity/route");
  }, [stage, answers, router]);

  if (!ready) return null;

  return (
    <ConsultationLayout
      title="상담 질문"
      subtitle={`${stageLabel} 상담`}
    >
      <div className="flex flex-col gap-6">
        {filteredQuestions.map((q, qIndex) => (
          <div
            key={q.id}
            className="animate-fade-in rounded-2xl border border-gray-100 bg-[var(--card-bg)] p-5 shadow-sm"
            style={{ animationDelay: `${qIndex * 80}ms` }}
          >
            {/* Question heading */}
            <h3 className="mb-4 text-[16px] font-bold text-[var(--foreground)]">
              <span className="mr-2 text-[var(--primary)]">Q{qIndex + 1}.</span>
              {q.question}
            </h3>

            {/* Options as selectable pills */}
            <div className="flex flex-col gap-2.5">
              {q.options.map((option) => {
                const isSelected = answers[q.id] === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleSelectOption(q.id, option)}
                    className={`
                      w-full rounded-xl border-2 px-4 py-3
                      text-left text-[15px] font-medium
                      transition-all duration-200 ease-in-out
                      cursor-pointer select-none
                      ${
                        isSelected
                          ? "border-[var(--primary)] bg-[var(--primary-light)] text-[var(--primary-dark)]"
                          : "border-gray-200 bg-white text-[var(--foreground)] hover:border-gray-300 hover:shadow-sm"
                      }
                    `}
                  >
                    <span className="flex items-center gap-3">
                      {/* Radio circle */}
                      <span
                        className={`
                          flex h-5 w-5 shrink-0 items-center justify-center
                          rounded-full border-2 transition-all duration-200
                          ${
                            isSelected
                              ? "border-[var(--primary)] bg-[var(--primary)]"
                              : "border-gray-300 bg-white"
                          }
                        `}
                      >
                        {isSelected && (
                          <span className="h-2 w-2 rounded-full bg-white" />
                        )}
                      </span>
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <NavigationBar
        currentStep={3}
        totalSteps={4}
        onBack={() => router.push("/maternity/safety")}
        onNext={handleNext}
        nextDisabled={!allAnswered}
      />
    </ConsultationLayout>
  );
}
