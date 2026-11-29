import Link from "next/link";
import { BrandMark } from "@/components/Icons";

export default function Brand({
  href = "/",
  light = false,
  compact = false,
  className = "",
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 ${className}`}
      aria-label="Intelligent PHR home"
    >
      <BrandMark className={light ? "size-9 ring-white/25" : "size-9"} />
      {!compact && (
        <span
          className={`text-[15px] font-bold tracking-tight whitespace-nowrap ${
            light ? "text-white" : "text-brand-900"
          }`}
        >
          Intelligent<span className={light ? "text-brand-100" : "text-brand-600"}>PHR</span>
        </span>
      )}
    </Link>
  );
}
