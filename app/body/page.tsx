"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import NavigationBar from "@/components/ui/NavigationBar";
import { bodyCategories } from "@/lib/data/body-data";
import { setState } from "@/lib/store";

export default function BodyCategoryPage() {
  const router = useRouter();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleToggle = useCallback((categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  }, []);

  const handleNext = useCallback(() => {
    setState("body", { selectedCategories });
    router.push("/body/checklist");
  }, [selectedCategories, router]);

  return (
    <ConsultationLayout
      title="바디 밸런스"
      subtitle="고민 분류를 선택해주세요 (복수 선택)"
    >
      <div className="grid grid-cols-2 gap-4">
        {bodyCategories.map((category) => {
          const isSelected = selectedCategories.includes(category.id);

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => handleToggle(category.id)}
              className={`
                flex flex-col items-center gap-3 rounded-2xl border-2 p-6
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
              <span className="text-4xl leading-none">{category.icon}</span>

              {/* Label */}
              <span
                className={`
                  text-[16px] font-bold leading-snug transition-colors duration-200
                  ${isSelected ? "text-[var(--primary-dark)]" : "text-[var(--foreground)]"}
                `}
              >
                {category.label}
              </span>

              {/* Description */}
              <span
                className={`
                  text-[13px] leading-snug transition-colors duration-200
                  ${isSelected ? "text-[var(--primary-dark)]/70" : "text-gray-500"}
                `}
              >
                {category.description}
              </span>

              {/* Selection indicator */}
              <span
                className={`
                  flex h-6 w-6 items-center justify-center rounded-full border-2
                  transition-all duration-200
                  ${
                    isSelected
                      ? "border-[var(--primary)] bg-[var(--primary)]"
                      : "border-gray-300 bg-white"
                  }
                `}
              >
                <svg
                  className={`
                    h-3.5 w-3.5 text-white transition-all duration-200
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
        currentStep={1}
        totalSteps={3}
        onNext={handleNext}
        nextDisabled={selectedCategories.length === 0}
      />
    </ConsultationLayout>
  );
}
