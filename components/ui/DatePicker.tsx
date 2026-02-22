"use client";

import { useCallback, useMemo } from "react";

interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  label?: string;
  min?: string;
}

export default function DatePicker({
  value,
  onChange,
  label,
  min,
}: DatePickerProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
    },
    [onChange],
  );

  const formattedDate = useMemo(() => {
    if (!value) return null;

    try {
      const date = new Date(value + "T00:00:00");
      if (isNaN(date.getTime())) return null;

      const formatter = new Intl.DateTimeFormat("ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "short",
      });

      return formatter.format(date);
    } catch {
      return null;
    }
  }, [value]);

  return (
    <div className="flex flex-col gap-2">
      {/* Label */}
      {label && (
        <label className="text-[15px] font-medium text-[var(--foreground)]">
          {label}
        </label>
      )}

      {/* Native date input */}
      <input
        type="date"
        value={value}
        onChange={handleChange}
        min={min}
        className="
          h-14 w-full rounded-xl border-2 border-gray-200
          bg-white px-4 text-[16px] text-[var(--foreground)]
          outline-none transition-all duration-200
          focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary-light)]
          [color-scheme:light]
        "
      />

      {/* Korean formatted date display */}
      {formattedDate && (
        <p className="text-[14px] text-[var(--primary-dark)]">
          {formattedDate}
        </p>
      )}
    </div>
  );
}
