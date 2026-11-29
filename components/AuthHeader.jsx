import Link from "next/link";
import Brand from "@/components/Brand";
import { Icon } from "@/components/Icons";

export default function AuthHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Authentication navigation"
      >
        <Brand />

        <div className="flex items-center gap-1 sm:gap-3">
          <Link
            href="/"
            className="btn-ghost hidden sm:inline-flex"
          >
            <Icon name="arrowRight" className="size-4 rotate-180" />
            Back to home
          </Link>
          <Link href="/dashboard" className="btn-secondary py-2!">
            Dashboard
            <Icon name="arrowUpRight" className="size-4" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
