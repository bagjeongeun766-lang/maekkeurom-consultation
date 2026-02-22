"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import ChecklistItem from "@/components/ui/ChecklistItem";
import NavigationBar from "@/components/ui/NavigationBar";
import { safetyItems } from "@/lib/data/maternity-data";
import { getState } from "@/lib/store";
import type { MaternityState } from "@/lib/store";

export default function MaternritySafetyPage() {
  const router = useRouter();
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const state = getState<MaternityState>("maternity");
    if (!state || !state.stage) {
      router.replace("/maternity");
      return;
    }
    setReady(true);
  }, [router]);

  const handleChange = useCallback((id: string, checked: boolean) => {
    setCheckedItems((prev) => ({ ...prev, [id]: checked }));
  }, []);

  const hasAnyChecked = Object.values(checkedItems).some(Boolean);

  const handleNext = useCallback(() => {
    if (hasAnyChecked) {
      router.push("/maternity/blocked");
    } else {
      router.push("/maternity/questions");
    }
  }, [hasAnyChecked, router]);

  if (!ready) return null;

  return (
    <ConsultationLayout title="안전 확인" subtitle="아래 항목을 확인해주세요">
      {/* Safety warning header */}
      <div className="mb-6 flex flex-col items-center gap-3 rounded-2xl bg-amber-50 px-5 py-6 text-center">
        <span className="text-4xl">🛡️</span>
        <h2 className="text-[17px] font-bold text-amber-800">안전 확인</h2>
        <p className="text-[14px] leading-relaxed text-amber-700">
          아래 항목 중 하나라도 해당되는 경우,
          <br />
          안전을 위해 관리를 진행하지 않습니다.
        </p>
      </div>

      {/* Safety checklist */}
      <div className="flex flex-col gap-3">
        {safetyItems.map((item) => (
          <ChecklistItem
            key={item.id}
            id={item.id}
            label={item.text}
            checked={checkedItems[item.id] || false}
            onChange={handleChange}
          />
        ))}
      </div>

      {/* Warning banner when any item is checked */}
      {hasAnyChecked && (
        <div className="mt-6 flex items-center gap-3 rounded-2xl border-2 border-red-200 bg-red-50 px-5 py-4">
          <span className="text-2xl">⚠️</span>
          <p className="text-[14px] font-medium leading-snug text-red-700">
            해당 사항이 있는 경우 관리를 진행할 수 없습니다
          </p>
        </div>
      )}

      <NavigationBar
        currentStep={2}
        totalSteps={4}
        onBack={() => router.push("/maternity")}
        onNext={handleNext}
      />
    </ConsultationLayout>
  );
}
