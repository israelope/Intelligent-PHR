"use client";

import Link from "next/link";
import { Icon } from "@/components/Icons";

export default function Error({ error, reset }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="card w-full max-w-md p-8 text-center shadow-float">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-rose-50 text-rose-600">
          <Icon name="alert" className="size-7" />
        </span>
        <h1 className="mt-5 text-xl font-bold text-brand-950">Something went wrong</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          We couldn&apos;t load this page. Check your connection and try again.
        </p>
        {error?.message && (
          <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-400 break-words">
            {error.message}
          </p>
        )}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button type="button" onClick={reset} className="btn-primary">
            <Icon name="refresh" className="size-4" />
            Try again
          </button>
          <Link href="/" className="btn-secondary">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
