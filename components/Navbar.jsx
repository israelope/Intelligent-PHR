"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Brand from "@/components/Brand";
import { Icon } from "@/components/Icons";

const links = [
  { href: "/dashboard", label: "Overview", icon: "grid", hint: "Your health at a glance" },
  { href: "/dashboard/records", label: "Health records", icon: "folder", hint: "Medications & history" },
  { href: "/dashboard/upload", label: "Documents", icon: "upload", hint: "Summarised uploads" },
  { href: "/dashboard/query", label: "Ask AI", icon: "chat", hint: "Query your own data" },
];

function isActive(pathname, href) {
  return href === "/dashboard" ? pathname === href : pathname.startsWith(href);
}

export default function Navbar({ fullName, email }) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();
  const [openPath, setOpenPath] = useState(null);
  const [signingOut, setSigningOut] = useState(false);
  const open = openPath === pathname;

  function toggleOpen() {
    setOpenPath(open ? null : pathname);
  }

  function closeOpen() {
    setOpenPath(null);
  }

  const displayName = fullName || email || "Patient";
  const initials = displayName
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const current = links.find((link) => isActive(pathname, link.href)) || links[0];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [open]);

  async function handleSignOut() {
    setSigningOut(true);
    const { error } = await supabase.auth.signOut();
    setSigningOut(false);
    if (error) {
      console.error("Sign out failed:", error.message);
      return;
    }
    router.refresh();
    router.push("/");
  }

  function renderLinks(mobile = false) {
    return links.map((link) => {
      const active = isActive(pathname, link.href);
      return (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => mobile && closeOpen()}
          aria-current={active ? "page" : undefined}
          className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
            active
              ? "bg-brand-50 font-semibold text-brand-700 ring-1 ring-brand-100"
              : "font-medium text-slate-500 hover:bg-slate-50 hover:text-brand-700"
          }`}
        >
          <span
            className={`grid size-8 shrink-0 place-items-center rounded-lg transition-colors ${
              active ? "bg-brand-600 text-white shadow-sm" : "bg-slate-100 text-slate-500 group-hover:bg-brand-100 group-hover:text-brand-700"
            }`}
          >
            <Icon name={link.icon} className="size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate">{link.label}</span>
            {!mobile && (
              <span className="block truncate text-[11px] font-normal text-slate-400">
                {link.hint}
              </span>
            )}
          </span>
          {active && !mobile && <span className="size-1.5 rounded-full bg-brand-600" />}
        </Link>
      );
    });
  }

  return (
    <>
      {/* Mobile / tablet top bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:hidden">
        <button
          type="button"
          onClick={toggleOpen}
          className="btn-icon -ml-1"
          aria-label="Open navigation menu"
        >
          <Icon name="menu" className="size-5" />
        </button>

        <div className="flex min-w-0 items-center gap-2">
          <Icon name={current.icon} className="size-4 text-brand-600" />
          <span className="truncate text-sm font-semibold text-brand-900">{current.label}</span>
        </div>

        <span
          className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white ring-2 ring-white shadow-sm"
          title={displayName}
        >
          {initials}
        </span>
      </header>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-200/80 bg-white lg:flex">
        <div className="flex h-20 items-center px-6">
          <Brand />
        </div>

        <div className="px-4">
          <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.16em] text-slate-400 uppercase">
            Workspace
          </p>
          <nav className="space-y-1" aria-label="Dashboard navigation">
            {renderLinks()}
          </nav>
        </div>

        <div className="mt-auto p-4">
          <Link
            href="/#faq"
            className="mb-3 flex items-center gap-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-500 transition-colors hover:bg-brand-50 hover:text-brand-700"
          >
            <Icon name="info" className="size-4 shrink-0" />
            <span>Need help? Read the FAQ</span>
            <Icon name="arrowUpRight" className="ml-auto size-3.5" />
          </Link>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white">
              {initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-800">{displayName}</p>
              <p className="truncate text-[11px] text-slate-400">{email || "Patient account"}</p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="btn-icon size-8"
              title="Sign out"
              aria-label="Sign out"
            >
              <Icon name="logout" className="size-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 animate-fade-in bg-brand-950/50 backdrop-blur-sm"
            onClick={closeOpen}
            aria-label="Close navigation menu"
          />
          <aside className="relative flex h-full w-[min(19rem,85vw)] flex-col border-r border-slate-200 bg-white shadow-float">
            <div className="flex h-16 items-center justify-between border-b border-slate-100 px-4">
              <Brand />
              <button
                type="button"
                onClick={closeOpen}
                className="btn-icon"
                aria-label="Close navigation menu"
              >
                <Icon name="close" className="size-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto p-4" aria-label="Mobile dashboard navigation">
              <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.16em] text-slate-400 uppercase">
                Workspace
              </p>
              {renderLinks(true)}
            </nav>

            <div className="border-t border-slate-100 p-4">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white">
                  {initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-slate-800">{displayName}</p>
                  <p className="truncate text-[11px] text-slate-400">{email || "Patient account"}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="btn-secondary w-full justify-start"
              >
                <Icon name="logout" className="size-4" />
                {signingOut ? "Signing out..." : "Sign out"}
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
