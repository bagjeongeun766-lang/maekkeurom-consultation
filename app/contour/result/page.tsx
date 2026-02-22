"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import ResultCard from "@/components/ui/ResultCard";
import NavigationBar from "@/components/ui/NavigationBar";
import {
  contourConcerns,
  contourPrograms,
} from "@/lib/data/contour-data";
import { getState } from "@/lib/store";
import type { ContourState } from "@/lib/store";

export default function ContourResultPage() {
  const router = useRouter();
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const state = getState<ContourState>("contour");
    if (!state || state.selectedConcerns.length === 0) {
      router.replace("/contour");
      return;
    }
    setSelectedConcerns(state.selectedConcerns);
    setReady(true);
  }, [router]);

  const matchedPrograms = useMemo(() => {
    // Filter programs that have overlap with selected concerns
    const filtered = contourPrograms.filter(
      (program) =>
        program.relatedConcerns.some((rc) => selectedConcerns.includes(rc)) &&
        program.id !== "contour-total"
    );

    // Always include "윤곽 밸런스 토탈"
    const totalProgram = contourPrograms.find((p) => p.id === "contour-total");

    // Deduplicate: if total was already matched, it won't appear twice
    const result = [...filtered];
    if (totalProgram && !filtered.some((p) => p.id === "contour-total")) {
      result.push(totalProgram);
    }

    return result;
  }, [selectedConcerns]);

  /** Find the icon of the first matching concern for a program */
  const getIconForProgram = (relatedConcerns: string[]): string | undefined => {
    for (const concernId of relatedConcerns) {
      if (selectedConcerns.includes(concernId)) {
        const concern = contourConcerns.find((c) => c.id === concernId);
        if (concern) return concern.icon;
      }
    }
    // Fallback: first related concern's icon
    const first = contourConcerns.find((c) => c.id === relatedConcerns[0]);
    return first?.icon;
  };

  if (!ready) return null;

  return (
    <ConsultationLayout
      title="맞춤 관리 안내"
      subtitle="고민에 맞는 프로그램을 추천합니다"
    >
      <div className="flex flex-col gap-4">
        {matchedPrograms.map((program) => (
          <ResultCard
            key={program.id}
            title={program.name}
            description={program.description}
            items={[`${program.sessions} / ${program.frequency}`]}
            icon={getIconForProgram(program.relatedConcerns)}
            variant="highlight"
          />
        ))}
      </div>

      <NavigationBar
        currentStep={2}
        totalSteps={3}
        onBack={() => router.push("/contour")}
        onNext={() => router.push("/contour/qna")}
      />
    </ConsultationLayout>
  );
}
