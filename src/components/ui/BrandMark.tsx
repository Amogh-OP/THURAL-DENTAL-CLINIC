import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  tone?: "dark" | "light";
}

/**
 * Original minimalist architectural dental-arch monogram.
 * Clean geometric curves inspired by smile symmetry — zero cartoon tooth icons.
 */
export function BrandMark({ className, tone = "dark" }: BrandMarkProps) {
  const isLight = tone === "light";

  return (
    <span
      className={cn(
        "relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors",
        isLight
          ? "border-champagne/45 bg-white/5 text-ivory"
          : "border-navy/15 bg-navy text-ivory",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="h-6 w-6"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7.5 24.5C10.5 14 15 9.5 20 9.5C25 9.5 29.5 14 32.5 24.5"
          stroke="#C6B089"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M12.5 27C14.8 20.8 17.3 18.2 20 18.2C22.7 18.2 25.2 20.8 27.5 27"
          stroke="#FAF7F2"
          strokeOpacity="0.82"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <circle cx="20" cy="29.2" r="1.8" fill="#2B676B" />
      </svg>
    </span>
  );
}
