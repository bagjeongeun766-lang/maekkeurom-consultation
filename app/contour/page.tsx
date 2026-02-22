"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import ChecklistItem from "@/components/ui/ChecklistItem";
import NavigationBar from "@/components/ui/NavigationBar";
import { contourConcerns } from "@/lib/data/contour-data";
import { setState } from "@/lib/store";

export default function ContourConcernPage() {
  const router = useRouter();
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);

  const handleChange = useCallback((id: string, checked: boolean) => {
    setSelectedConcerns((prev) =>
      checked ? [...prev, id] : prev.filter((c) => c !== id)
    );
  }, []);

  const handleNext = useCallback(() => {
    setState("contour", { selectedConcerns });
    router.push("/contour/result");
  }, [selectedConcerns, router]);

  return (
    <ConsultationLayout title="윤곽 밸런스" subtitle="고민 부위를 선택해주세요">
      <div className="flex flex-col gap-3">
        {contourConcerns.map((concern) => (
          <ChecklistItem
            key={concern.id}
            id={concern.id}
            label={`${concern.icon} ${concern.label}`}
            description={concern.description}
            checked={selectedConcerns.includes(concern.id)}
            onChange={handleChange}
          />
        ))}
      </div>

      <NavigationBar
        currentStep={1}
        totalSteps={3}
        onNext={handleNext}
        nextDisabled={selectedConcerns.length === 0}
      />
    </ConsultationLayout>
  );
}
