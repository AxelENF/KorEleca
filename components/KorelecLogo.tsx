import { useId } from "react";

export function KorelecLogo({
  className = "",
  size = "md",
  variant = "onBlue",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "dark" | "light" | "onBlue";
}) {
  const gradId = useId();
  const iconDims =
    size === "lg" ? "h-8 w-auto" : size === "sm" ? "h-5 w-auto" : "h-7 w-auto";
  const textClass =
    size === "lg"
      ? "text-[26px]"
      : size === "sm"
      ? "text-base"
      : "text-[21px]";

  const ink = variant === "light" ? "#0A1024" : "#FFFFFF";
  const gradStart = variant === "onBlue" ? "#BAE6FD" : variant === "light" ? "#38BDF8" : "#38BDF8";
  const gradMid = variant === "onBlue" ? "#7DD3FC" : variant === "light" ? "#0057FF" : "#1D6CF5";
  const gradEnd = variant === "onBlue" ? "#38BDF8" : variant === "light" ? "#2823BC" : "#0E4FD6";

  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg
        viewBox="0 0 250 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconDims}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="120"
            y1="18"
            x2="230"
            y2="144"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={gradStart} />
            <stop offset="55%" stopColor={gradMid} />
            <stop offset="100%" stopColor={gradEnd} />
          </linearGradient>
        </defs>
        <g fill={ink}>
          <polygon points="34,18 66,18 42,144 10,144" />
          <polygon points="118,18 156,18 85,81 122,144 86,144 54,88 59,72" />
        </g>
        <g fill={`url(#${gradId})`}>
          <polygon points="172,18 246,18 239,44 148,44" />
          <polygon points="112,68 222,68 215,94 104,94" />
          <polygon points="138,118 228,118 221,144 146,144" />
        </g>
      </svg>
      <span
        className={`font-[family-name:var(--font-jakarta)] font-extrabold italic tracking-[-0.04em] ${textClass}`}
        style={{ color: ink }}
      >
        KorElec.
      </span>
    </span>
  );
}
