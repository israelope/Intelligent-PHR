import Link from "next/link";
import Brand from "@/components/Brand";
import { Icon } from "@/components/Icons";

const highlights = [
  {
    icon: "lock",
    title: "Private by default",
    text: "Your records are scoped to your account at the database level.",
  },
  {
    icon: "sparkles",
    title: "AI that stays grounded",
    text: "Answers come only from information you have stored yourself.",
  },
  {
    icon: "shieldCheck",
    title: "Informational, never diagnostic",
    text: "Clear summaries and tips without clinical judgement.",
  },
];

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[0.85fr_1.15fr]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-brand-950 p-10 text-white lg:flex lg:flex-col lg:min-h-screen xl:p-14">
        <div
          className="pointer-events-none absolute inset-0 opacity-80"
          style={{
            backgroundImage:
              "radial-gradient(55% 45% at 90% 5%, rgba(20,184,134,0.25) 0%, transparent 65%), radial-gradient(50% 50% at 0% 100%, rgba(99,133,242,0.28) 0%, transparent 60%), linear-gradient(160deg, #111a3a, #1b2a5e 60%, #243993)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative">
          <Brand light />
        </div>

        <div className="relative my-auto max-w-md py-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-brand-100 uppercase">
            <Icon name="heart" className="size-3.5 text-accent-300" />
            Personal health records
          </span>
          <h2 className="mt-6 text-3xl leading-tight font-bold tracking-tight xl:text-4xl">
            All your health information, finally in one clear place.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-100/75">
            Store it securely, understand it simply, and ask questions that get answers from your own
            data.
          </p>

          <ul className="mt-9 space-y-4">
            {highlights.map((item) => (
              <li key={item.title} className="flex gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/10 text-accent-300">
                  <Icon name={item.icon} className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-brand-100/65">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-[11px] text-brand-100/50">
          Informational tools only — not a substitute for medical advice.
        </p>
      </aside>

      {/* Form column */}
      <main className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:min-h-0 lg:py-14">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Brand />
            <Link href="/" className="btn-ghost">
              <Icon name="arrowRight" className="size-4 rotate-180" />
              Home
            </Link>
          </div>

          <div className="card p-6 shadow-float sm:p-8">
            <div className="mb-7">
              <h1 className="text-2xl font-bold tracking-tight text-brand-950">{title}</h1>
              <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>
            </div>
            {children}
          </div>

          <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>
        </div>
      </main>
    </div>
  );
}
