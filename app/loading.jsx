import { BrandMark } from "@/components/Icons";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-slate-50 px-6 text-center">
      <BrandMark className="size-12 animate-float" />
      <div>
        <p className="text-sm font-semibold text-brand-950">Intelligent PHR</p>
        <p className="mt-1 text-xs text-slate-400">Loading your health record...</p>
      </div>
      <div className="h-1 w-40 overflow-hidden rounded-full bg-brand-100">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-brand-600" />
      </div>
    </div>
  );
}
