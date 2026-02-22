"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import NavigationBar from "@/components/ui/NavigationBar";
import { weddingConcerns } from "@/lib/data/wedding-data";
import { getState, setState } from "@/lib/store";
import type { WeddingState } from "@/lib/store";

export default function WeddingConcernsPage() {
  const router = useRouter();
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [weddingDate, setWeddingDate] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const state = getState<WeddingState>("wedding");
    if (!state || !state.weddingDate) {
      router.replace("/wedding");
      return;
    }
    setWeddingDate(state.weddingDate);
    if (state.selectedConcerns?.length > 0) {
      setSelectedConcerns(state.selectedConcerns);
    }
    setReady(true);
  }, [router]);

  const handleToggle = useCallback((id: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }, []);

  const handleNext = useCallback(() => {
    setState("wedding", { weddingDate, selectedConcerns });
    router.push("/wedding/timeline");
  }, [weddingDate, selectedConcerns, router]);

  if (!ready) return null;

  return (
    <ConsultationLayout title="고민 선택" subtitle="해당하는 항목을 모두 선택해주세요">
      <div className="flex flex-col gap-3">
        {weddingConcerns.map((concern, index) => {
          const isSelected = selectedConcerns.includes(concern.id);

          return (
            <button
              key={concern.id}
              type="button"
              onClick={() => handleToggle(concern.id)}
              className={`
                animate-fade-in flex w-full items-center gap-4 rounded-2xl border-2
                px-5 py-4 text-left transition-all duration-200 ease-in-out
                min-h-[72px] cursor-pointer select-none
                ${
                  isSelected
                    ? "border-[var(--primary)] bg-[var(--primary-light)] shadow-sm"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                }
              `}
              style={{ animationDelay: `${index * 0.06}s` }}
            >
              {/* Icon */}
              <div
                className={`
                  flex h-12 w-12 shrink-0 items-center justify-center rounded-full
                  transition-all duration-200
                  ${
                    isSelected
                      ? "bg-white shadow-sm"
                      : "bg-gray-50"
                  }
                `}
              >
                <span className="text-2xl">{concern.icon}</span>
              </div>

              {/* Text */}
              <div className="flex flex-1 flex-col gap-0.5">
                <span
                  className={`
                    text-[16px] font-semibold leading-snug transition-colors duration-200
                    ${isSelected ? "text-[var(--primary-dark)]" : "text-[var(--foreground)]"}
                  `}
                >
                  {concern.label}
                </span>
                <span className="text-[14px] leading-snug text-gray-500">
                  {concern.description}
                </span>
              </div>

              {/* Check indicator */}
              <span
                className={`
                  flex h-7 w-7 shrink-0 items-center justify-center rounded-full
                  border-2 transition-all duration-200
                  ${
                    isSelected
                      ? "border-[var(--primary)] bg-[var(--primary)]"
                      : "border-gray-300 bg-white"
                  }
                `}
              >
                <svg
                  className={`
                    h-4 w-4 text-white transition-all duration-200
                    ${isSelected ? "scale-100 opacity-100" : "scale-0 opacity-0"}
                  `}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
            </button>
          );
        })}
      </div>

      <NavigationBar
        currentStep={2}
        totalSteps={5}
        onBack={() => router.push("/wedding")}
        onNext={handleNext}
        nextDisabled={selectedConcerns.length === 0}
      />
    </ConsultationLayout>
  );
}
