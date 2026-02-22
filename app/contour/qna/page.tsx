"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";
import NavigationBar from "@/components/ui/NavigationBar";
import {
  effectTable,
  contourQna,
  contourPrograms,
} from "@/lib/data/contour-data";
import { getState } from "@/lib/store";
import { saveToNotion } from "@/lib/notion";
import type { ContourState } from "@/lib/store";

export default function ContourQnaPage() {
  const router = useRouter();
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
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
    return contourPrograms
      .filter(
        (program) =>
          program.relatedConcerns.some((rc) =>
            selectedConcerns.includes(rc)
          ) || program.id === "contour-total"
      )
      .map((p) => p.name);
  }, [selectedConcerns]);

  const toggleAccordion = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  const handleComplete = useCallback(async () => {
    setSaving(true);
    try {
      await saveToNotion({
        programType: "윤곽 밸런스",
        results: {
          selectedConcerns,
          matchedPrograms,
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
  }, [selectedConcerns, matchedPrograms, router]);

  if (!ready) return null;

  return (
    <ConsultationLayout title="상담 Q&A" subtitle="자주 묻는 질문과 회차별 효과">
      {/* Section 1: 회차별 기대 효과 */}
      <section className="mb-8">
        <h2 className="mb-4 text-[16px] font-bold text-[var(--foreground)]">
          회차별 기대 효과
        </h2>
        <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
          <table className="w-full text-left text-[14px]">
            <thead>
              <tr className="bg-rose-50">
                <th className="px-5 py-3 font-semibold text-rose-700">회차</th>
                <th className="px-5 py-3 font-semibold text-rose-700">
                  기대 효과
                </th>
              </tr>
            </thead>
            <tbody>
              {effectTable.map((row, index) => (
                <tr
                  key={index}
                  className={`
                    border-t border-gray-100
                    ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}
                  `}
                >
                  <td className="px-5 py-3 font-medium text-[var(--foreground)]">
                    {row.session}
                  </td>
                  <td className="px-5 py-3 text-gray-600">{row.effect}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: 자주 묻는 질문 */}
      <section className="mb-8">
        <h2 className="mb-4 text-[16px] font-bold text-[var(--foreground)]">
          자주 묻는 질문
        </h2>
        <div className="flex flex-col gap-3">
          {contourQna.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-[var(--card-bg)] shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleAccordion(index)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-[15px] font-semibold text-[var(--foreground)]">
                  {item.question}
                </span>
                <svg
                  className={`
                    h-5 w-5 shrink-0 text-gray-400 transition-transform duration-200
                    ${openIndex === index ? "rotate-180" : ""}
                  `}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div
                className={`
                  overflow-hidden transition-all duration-200 ease-in-out
                  ${openIndex === index ? "max-h-48 opacity-100" : "max-h-0 opacity-0"}
                `}
              >
                <p className="px-5 pb-4 text-[14px] leading-relaxed text-gray-600">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <NavigationBar
        currentStep={3}
        totalSteps={3}
        onBack={() => router.push("/contour/result")}
        onNext={handleComplete}
        nextLabel={saving ? "저장 중..." : "상담 완료"}
        nextDisabled={saving}
      />
    </ConsultationLayout>
  );
}
