"use client";

import { useCallback } from "react";

interface ChecklistItemProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  onChange: (id: string, checked: boolean) => void;
}

export default function ChecklistItem({
  id,
  label,
  description,
  checked,
  onChange,
}: ChecklistItemProps) {
  const handleToggle = useCallback(() => {
    onChange(id, !checked);
  }, [id, checked, onChange]);

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={handleToggle}
      className={`
        flex w-full items-center gap-4 rounded-2xl border-2 px-5 py-4
        text-left transition-all duration-200 ease-in-out
        min-h-[56px] cursor-pointer select-none
        ${
          checked
            ? "border-[var(--primary)] bg-[var(--primary-light)]"
            : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
        }
      `}
    >
      {/* Checkbox circle */}
      <span
        className={`
          relative flex h-7 w-7 shrink-0 items-center justify-center
          rounded-full border-2 transition-all duration-200
          ${
            checked
              ? "border-[var(--primary)] bg-[var(--primary)]"
              : "border-gray-300 bg-white"
          }
        `}
      >
        {/* Animated checkmark */}
        <svg
          className={`
            h-4 w-4 text-white transition-all duration-200
            ${checked ? "scale-100 opacity-100" : "scale-0 opacity-0"}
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

      {/* Label and description */}
      <div className="flex flex-col gap-0.5">
        <span
          className={`
            text-[16px] font-medium leading-snug transition-colors duration-200
            ${checked ? "text-[var(--primary-dark)]" : "text-[var(--foreground)]"}
          `}
        >
          {label}
        </span>
        {description && (
          <span className="text-[14px] leading-snug text-gray-500">
            {description}
          </span>
        )}
      </div>
    </button>
  );
}
