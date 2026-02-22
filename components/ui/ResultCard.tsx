"use client";

interface ResultCardProps {
  title: string;
  description: string;
  items?: string[];
  icon?: string;
  variant?: "default" | "highlight" | "warning";
}

const borderColors: Record<string, string> = {
  default: "border-l-gray-300",
  highlight: "border-l-[var(--primary)]",
  warning: "border-l-amber-400",
};

export default function ResultCard({
  title,
  description,
  items,
  icon,
  variant = "default",
}: ResultCardProps) {
  return (
    <div
      className={`
        rounded-2xl border-l-4 bg-[var(--card-bg)] p-5 shadow-sm
        ${borderColors[variant]}
      `}
    >
      {/* Header: icon + title */}
      <div className="flex items-start gap-3">
        {icon && (
          <span className="mt-0.5 text-2xl leading-none">{icon}</span>
        )}
        <div className="flex flex-1 flex-col gap-1.5">
          <h3 className="text-[16px] font-bold text-[var(--foreground)]">
            {title}
          </h3>
          <p className="text-[15px] leading-relaxed text-gray-600">
            {description}
          </p>
        </div>
      </div>

      {/* Bullet list */}
      {items && items.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2 pl-1">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <span
                className={`
                  mt-2 h-1.5 w-1.5 shrink-0 rounded-full
                  ${variant === "highlight" ? "bg-[var(--primary)]" : ""}
                  ${variant === "warning" ? "bg-amber-400" : ""}
                  ${variant === "default" ? "bg-gray-400" : ""}
                `}
              />
              <span className="text-[14px] leading-relaxed text-gray-700">
                {item}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
