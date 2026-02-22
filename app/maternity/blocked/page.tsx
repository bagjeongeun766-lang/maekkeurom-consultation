"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import ConsultationLayout from "@/components/layouts/ConsultationLayout";

export default function MaternityBlockedPage() {
  const router = useRouter();

  const handleGoHome = useCallback(() => {
    router.push("/");
  }, [router]);

  return (
    <ConsultationLayout title="안전 안내" showBackButton={false}>
      <div className="flex flex-col items-center justify-center px-4 py-12">
        {/* Soft shield icon */}
        <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-rose-50">
          <svg
            className="h-12 w-12 text-[var(--primary)]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="M12 8v4" />
            <circle cx="12" cy="16" r="0.5" fill="currentColor" />
          </svg>
        </div>

        {/* Title */}
        <h2 className="mb-4 text-center text-[20px] font-bold text-[var(--foreground)]">
          현재 관리를 진행하기 어렵습니다
        </h2>

        {/* Message */}
        <p className="mb-4 max-w-sm text-center text-[15px] leading-relaxed text-gray-600">
          고객님의 안전이 가장 중요합니다.
          <br />
          현재 상태에서는 관리를 진행하기 어려우며,
          <br />
          담당 의사 선생님과 먼저 상담하시는 것을
          <br />
          권해드립니다.
        </p>

        <p className="mb-10 max-w-sm text-center text-[14px] leading-relaxed text-gray-500">
          건강한 상태가 확인된 후에 언제든지
          <br />
          다시 방문해주세요. 기다리고 있겠습니다.
        </p>

        {/* Home button */}
        <button
          type="button"
          onClick={handleGoHome}
          className="
            flex h-14 items-center justify-center rounded-full
            bg-[var(--primary)] px-10
            text-[16px] font-semibold text-white
            shadow-sm transition-all duration-150
            hover:bg-[var(--primary-dark)] hover:shadow-md
            active:scale-95
          "
        >
          홈으로 돌아가기
        </button>
      </div>
    </ConsultationLayout>
  );
}
