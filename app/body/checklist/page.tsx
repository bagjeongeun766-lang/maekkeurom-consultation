"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import ChecklistItem from "@/components/ui/ChecklistItem";
import NavigationBar from "@/components/ui/NavigationBar";
import { bodyCategories, bodyChecklists } from "@/lib/data/body-data";
import { getState, setState } from "@/lib/store";
import type { BodyState } from "@/lib/store";

export default function BodyChecklistPage() {
  const router = useRouter();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, boolean[]>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const state = getState<BodyState>("body");
    if (!state || !state.selectedCategories || state.selectedCategories.length === 0) {
      router.replace("/body");
      return;
    }

    const categories = state.selectedCategories;
    setSelectedCategories(categories);

    // Initialize answers: 8 booleans per selected category
    const initialAnswers: Record<string, boolean[]> = {};
    for (const catId of categories) {
      // Restore previously saved answers if they exist
      if (state.checklistAnswers && state.checklistAnswers[catId]) {
        initialAnswers[catId] = state.checklistAnswers[catId];
      } else {
        const items = bodyChecklists[catId];
        initialAnswers[catId] = items ? items.map(() => false) : [];
      }
    }
    setAnswers(initialAnswers);
    setReady(true);
  }, [router]);

  const handleChange = useCallback((categoryId: string, index: number, checked: boolean) => {
    setAnswers((prev) => {
      const updated = { ...prev };
      updated[categoryId] = [...(prev[categoryId] || [])];
      updated[categoryId][index] = checked;
      return updated;
    });
  }, []);

  const handleNext = useCallback(() => {
    setState("body", {
      selectedCategories,
      checklistAnswers: answers,
    });
    router.push("/body/result");
  }, [selectedCategories, answers, router]);

  const handleBack = useCallback(() => {
    router.push("/body");
  }, [router]);

  if (!ready) return null;

  return (
    <ConsultationLayout
      title="상세 체크리스트"
      subtitle="해당하는 항목을 체크해주세요"
    >
      <div className="flex flex-col gap-8">
        {selectedCategories.map((catId) => {
          const category = bodyCategories.find((c) => c.id === catId);
          const items = bodyChecklists[catId];

          if (!category || !items) return null;

          return (
            <section key={catId}>
              {/* Category heading */}
              <div className="mb-4 flex items-center gap-2">
                <span className="text-2xl leading-none">{category.icon}</span>
                <h2 className="text-[17px] font-bold text-[var(--foreground)]">
                  {category.label}
                </h2>
              </div>

              {/* Checklist items */}
              <div className="flex flex-col gap-3">
                {items.map((item, index) => (
                  <ChecklistItem
                    key={item.id}
                    id={item.id}
                    label={item.text}
                    description={item.meaning}
                    checked={answers[catId]?.[index] ?? false}
                    onChange={() =>
                      handleChange(catId, index, !(answers[catId]?.[index] ?? false))
                    }
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <NavigationBar
        currentStep={2}
        totalSteps={3}
        onBack={handleBack}
        onNext={handleNext}
      />
    </ConsultationLayout>
  );
}
