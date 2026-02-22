"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";

interface ConsultationLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  onBack?: () => void;
}

export default function ConsultationLayout({
  children,
  title,
  subtitle,
  showBackButton = true,
  onBack,
}: ConsultationLayoutProps) {
  const router = useRouter();

  const handleBack = useCallback(() => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  }, [onBack, router]);

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--background)]">
      {/* Sticky header */}
      <header
        className="
          sticky top-0 z-40
          border-b border-gray-100 bg-white/95 backdrop-blur-md
          pt-[env(safe-area-inset-top)]
        "
      >
        <div className="relative flex min-h-[56px] items-center justify-center px-5 py-3">
          {/* Back button */}
          {showBackButton && (
            <button
              type="button"
              onClick={handleBack}
              className="
                absolute left-3 top-1/2 -translate-y-1/2
                flex items-center gap-1 rounded-lg px-2 py-2
                text-[14px] font-medium text-[var(--primary-dark)]
                transition-colors duration-150
                hover:bg-[var(--primary-light)]
                active:bg-[var(--primary-light)]
              "
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
              <span className="hidden sm:inline">돌아가기</span>
            </button>
          )}

          {/* Title and subtitle */}
          <div className="flex flex-col items-center">
            <h1 className="text-[17px] font-bold text-[var(--foreground)]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 text-[13px] text-gray-500">{subtitle}</p>
            )}
          </div>
        </div>
      </header>

      {/* Scrollable content area */}
      <main className="flex-1 overflow-y-auto px-5 py-6 pb-32">
        {children}
      </main>
    </div>
  );
}
