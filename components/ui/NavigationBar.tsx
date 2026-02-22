"use client";

import { useCallback } from "react";

interface NavigationBarProps {
  currentStep: number;
  totalSteps: number;
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  backLabel?: string;
  nextDisabled?: boolean;
  showProgress?: boolean;
}

export default function NavigationBar({
  currentStep,
  totalSteps,
  onBack,
  onNext,
  nextLabel = "다음",
  backLabel = "이전",
  nextDisabled = false,
  showProgress = true,
}: NavigationBarProps) {
  const handleBack = useCallback(() => {
    onBack?.();
  }, [onBack]);

  const handleNext = useCallback(() => {
    if (!nextDisabled) {
      onNext?.();
    }
  }, [onNext, nextDisabled]);

  return (
    <nav
      className="
        fixed bottom-0 left-0 right-0 z-50
        border-t border-gray-100 bg-white/95 backdrop-blur-md
        pb-[env(safe-area-inset-bottom)]
      "
    >
      <div className="mx-auto flex max-w-lg items-center justify-between px-5 py-3">
        {/* Back button */}
        {onBack ? (
          <button
            type="button"
            onClick={handleBack}
            className="
              flex h-12 items-center gap-1.5 rounded-full border-2 border-gray-200
              px-5 text-[15px] font-medium text-gray-600
              transition-all duration-150
              hover:border-gray-300 hover:bg-gray-50
              active:scale-95
            "
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {backLabel}
          </button>
        ) : (
          <div className="w-20" />
        )}

        {/* Progress dots */}
        {showProgress && totalSteps > 1 && (
          <div className="flex items-center gap-2">
            {Array.from({ length: totalSteps }, (_, i) => {
              const stepIndex = i + 1;
              const isCompleted = stepIndex < currentStep;
              const isCurrent = stepIndex === currentStep;

              return (
                <span
                  key={i}
                  className={`
                    rounded-full transition-all duration-300
                    ${
                      isCurrent
                        ? "h-2.5 w-2.5 bg-[var(--primary)]"
                        : isCompleted
                          ? "h-2 w-2 bg-[var(--primary-light)]"
                          : "h-2 w-2 border-2 border-gray-300 bg-transparent"
                    }
                  `}
                />
              );
            })}
          </div>
        )}

        {/* Next button */}
        {onNext ? (
          <button
            type="button"
            onClick={handleNext}
            disabled={nextDisabled}
            className={`
              flex h-12 items-center gap-1.5 rounded-full px-6
              text-[15px] font-semibold text-white
              transition-all duration-150
              active:scale-95
              ${
                nextDisabled
                  ? "cursor-not-allowed bg-[var(--primary)] opacity-40"
                  : "bg-[var(--primary)] shadow-sm hover:bg-[var(--primary-dark)] hover:shadow-md"
              }
            `}
          >
            {nextLabel}
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        ) : (
          <div className="w-20" />
        )}
      </div>
    </nav>
  );
}
