"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Brand from "@/components/Brand";
import { Icon } from "@/components/Icons";

const sections = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#privacy", label: "Privacy" },
  { href: "/#faq", label: "FAQ" },
];

export default function LandingNav({ isAuthenticated }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const dashboardHref = "/dashboard";

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-brand-950/85 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Brand href="/" light />

        <div className="hidden items-center gap-7 md:flex">
          {sections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="text-sm font-medium text-brand-100/75 transition-colors hover:text-white"
            >
              {section.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href={isAuthenticated ? dashboardHref : "/login"}
            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            {isAuthenticated ? "Dashboard" : "Sign in"}
          </Link>
          <Link
            href={isAuthenticated ? dashboardHref : "/register"}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-brand-800 shadow-sm transition-all hover:-translate-y-px hover:bg-brand-50 hover:shadow-md"
          >
            {isAuthenticated ? "Open dashboard" : "Get started"}
            <Icon name="arrowRight" className="size-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-xl text-white transition-colors hover:bg-white/10 md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} className="size-5" />
        </button>
      </nav>

      {open && (
        <div className="animate-fade-in border-t border-white/10 bg-brand-950 px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {sections.map((section) => (
              <a
                key={section.href}
                href={section.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-brand-100/80 hover:bg-white/10 hover:text-white"
              >
                {section.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-4">
              <Link
                href={isAuthenticated ? dashboardHref : "/login"}
                onClick={() => setOpen(false)}
                className="btn-ghost justify-center border border-white/20 text-white hover:bg-white/10 hover:text-white"
              >
                {isAuthenticated ? "Dashboard" : "Sign in"}
              </Link>
              <Link
                href={isAuthenticated ? dashboardHref : "/register"}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-brand-800"
              >
                {isAuthenticated ? "Open dashboard" : "Get started"}
                <Icon name="arrowRight" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
