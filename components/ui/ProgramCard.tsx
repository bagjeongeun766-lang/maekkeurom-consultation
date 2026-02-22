"use client";

import Link from "next/link";

interface ProgramCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  color?: string;
}

export default function ProgramCard({
  title,
  description,
  icon,
  href,
  color,
}: ProgramCardProps) {
  return (
    <Link
      href={href}
      className={`
        group flex w-full max-w-sm items-center gap-4 rounded-2xl
        bg-[var(--card-bg)] px-5 py-5 shadow-sm
        transition-all duration-200 ease-in-out
        hover:shadow-md hover:scale-[1.02]
        active:scale-[0.98] active:shadow-sm
        ${color ?? ""}
      `}
    >
      {/* Icon */}
      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl
          bg-[var(--primary-light)] text-2xl"
      >
        {icon}
      </span>

      {/* Title and description */}
      <div className="flex flex-1 flex-col gap-0.5">
        <span className="text-[16px] font-semibold text-[var(--foreground)]">
          {title}
        </span>
        <span className="text-[14px] leading-snug text-gray-500">
          {description}
        </span>
      </div>

      {/* Right arrow indicator */}
      <svg
        className="h-5 w-5 shrink-0 text-gray-400 transition-transform duration-200
          group-hover:translate-x-0.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </Link>
  );
}
