import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import LandingNav from "@/components/LandingNav";
import Brand from "@/components/Brand";
import { Icon } from "@/components/Icons";

export const metadata = {
  title: "Intelligent PHR | Your health records, made clear",
  description:
    "Keep health records and medical documents in one private place. Ask questions and get plain-language insights drawn only from your own data.",
};

const features = [
  {
    icon: "folder",
    title: "Structured health records",
    description:
      "Store medications, allergies, medical history and lab results in one organised place, with full create, edit and delete controls.",
    image: "/images/feature-records.jpg",
    alt: "Medicines and a notebook on a wooden desk",
    tone: "from-brand-500 to-brand-700",
  },
  {
    icon: "upload",
    title: "Document upload",
    description:
      "Upload PDFs, images or text files. The app reads them and adds a plain-language summary and category automatically.",
    image: "/images/feature-upload.jpg",
    alt: "Doctor writing notes on a medical document",
    tone: "from-accent-500 to-accent-700",
  },
  {
    icon: "chat",
    title: "Ask your own data",
    description:
      "Ask questions in everyday language and get answers grounded only in the records and documents you have stored.",
    image: "/images/feature-ask-ai.jpg",
    alt: "Laptop and documents on a desk",
    tone: "from-violet-500 to-violet-700",
  },
  {
    icon: "sparkles",
    title: "Helpful insights",
    description:
      "See brief, non-diagnostic wellbeing tips generated from your data, so you can spot what needs your attention.",
    image: "/images/feature-insights.jpg",
    alt: "Stethoscope and notebook on a desk",
    tone: "from-amber-500 to-orange-600",
  },
];

const steps = [
  {
    icon: "user",
    title: "Create your account",
    description: "Register in a minute. Your account is protected by Supabase authentication.",
  },
  {
    icon: "filePlus",
    title: "Add your information",
    description: "Record health details or upload a medical document to your private storage.",
  },
  {
    icon: "sparkles",
    title: "Get clear answers",
    description: "Ask a question or refresh insights and read a summary you can actually use.",
  },
];

const privacyPoints = [
  {
    icon: "lock",
    title: "Row-level security",
    text: "Every database query is scoped to your account, so your records never leave your user scope.",
  },
  {
    icon: "shieldCheck",
    title: "Private file storage",
    text: "Uploads live in a private bucket organised by user ID, with short-lived download links.",
  },
  {
    icon: "checkCircle",
    title: "Grounded AI answers",
    text: "The assistant uses only information you stored, and says so plainly when it does not know.",
  },
];

const faqs = [
  {
    question: "Is my health data private?",
    answer:
      "Yes. Row-level security means every database query is scoped to your account, and uploaded files live in a private storage bucket organised by user ID.",
  },
  {
    question: "Can the app diagnose conditions?",
    answer:
      "No. Every AI feature is designed to summarise and inform, not diagnose. It is not a substitute for advice from a healthcare professional.",
  },
  {
    question: "What kinds of files can I upload?",
    answer: "PDF documents, PNG, JPEG and WebP images, and plain text files, up to 10 MB each.",
  },
  {
    question: "Do I need to bring data from another system?",
    answer:
      "No. You can start from an empty account and add records and documents whenever you are ready.",
  },
];

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const primaryHref = user ? "/dashboard" : "/register";
  const primaryLabel = user ? "Go to dashboard" : "Create free account";
  const secondaryHref = user ? "/dashboard/query" : "/login";
  const secondaryLabel = user ? "Ask AI" : "Sign in";

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <LandingNav isAuthenticated={!!user} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-brand-950 text-white">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(60% 60% at 85% 10%, rgba(20,184,134,0.22) 0%, transparent 60%), radial-gradient(50% 50% at 10% 90%, rgba(99,133,242,0.25) 0%, transparent 65%), linear-gradient(135deg, #111a3a 0%, #1b2a5e 55%, #243993 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-28">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-brand-100 uppercase backdrop-blur-sm">
              <Icon name="shieldCheck" className="size-3.5 text-accent-300" />
              Private by design
            </span>

            <h1 className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your health records,{" "}
              <span className="bg-gradient-to-r from-accent-300 to-accent-400 bg-clip-text text-transparent">
                organised and easy to understand.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-100/80 sm:text-lg">
              Keep medical documents and structured health details together in one secure place.
              Ask questions in plain language and get answers drawn only from your own information.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={primaryHref}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-800 shadow-lg shadow-brand-950/20 transition-all hover:-translate-y-0.5 hover:bg-brand-50 hover:shadow-xl"
              >
                {primaryLabel}
                <Icon name="arrowRight" className="size-4" />
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
              >
                {secondaryLabel}
                <Icon name="arrowUpRight" className="size-4" />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-brand-100/60">
              {[
                { icon: "lock", label: "Encrypted sessions" },
                { icon: "shield", label: "Row-level security" },
                { icon: "info", label: "Informational only" },
              ].map((item) => (
                <span key={item.label} className="inline-flex items-center gap-1.5">
                  <Icon name={item.icon} className="size-3.5 text-accent-300" />
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:mx-0">
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent-400/20 to-brand-400/20 blur-2xl" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/20 shadow-glow sm:aspect-[5/4]">
              <Image
                src="/images/hero-health-records.jpg"
                alt="A laptop, notebook and medication planner on a desk"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 left-3 hidden animate-float items-center gap-3 rounded-2xl border border-white/20 bg-white/95 p-3.5 text-brand-900 shadow-float backdrop-blur sm:flex sm:left-6">
              <span className="grid size-10 place-items-center rounded-xl bg-accent-50 text-accent-600">
                <Icon name="heart" className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Your data, your rules</p>
                <p className="text-xs text-slate-500">Only you can see your records</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] text-brand-600 uppercase">Features</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
            Everything you need in one place
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
            Built around the everyday tasks of managing a personal health record.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <article key={feature.title} className="card-hover group flex flex-col overflow-hidden">
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/35 to-transparent" />
                <span className="absolute top-3 right-3 rounded-lg bg-white/90 px-2 py-1 text-[10px] font-bold text-brand-800 backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span
                  className={`mb-4 grid size-10 place-items-center rounded-xl bg-gradient-to-br ${feature.tone} text-white shadow-sm`}
                >
                  <Icon name={feature.icon} className="size-5" />
                </span>
                <h3 className="font-semibold text-brand-950">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-y border-brand-100/60 bg-brand-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-brand-600 uppercase">How it works</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
              From records to answers in three steps
            </h2>
          </div>

          <div className="relative mt-10 grid gap-5 md:grid-cols-3">
            <div className="absolute top-10 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent md:block" />
            {steps.map((step, index) => (
              <div key={step.title} className="card relative p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-brand-600 text-white shadow-sm">
                    <Icon name={step.icon} className="size-5" />
                  </span>
                  <span className="text-xs font-bold text-brand-300">STEP {index + 1}</span>
                </div>
                <h3 className="mt-5 font-semibold text-brand-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section id="privacy" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-brand-600 uppercase">Privacy</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
              Your data stays yours
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
              Privacy is built into the data layer, not bolted on afterwards.
            </p>
            <ul className="mt-8 space-y-3">
              {privacyPoints.map((point) => (
                <li
                  key={point.title}
                  className="flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-600">
                    <Icon name={point.icon} className="size-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-950">{point.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">{point.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="relative aspect-[5/4] overflow-hidden rounded-3xl border border-slate-200 shadow-float">
              <Image
                src="/images/privacy-security.jpg"
                alt="A phone secured with a lock and chain"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -right-3 -bottom-4 hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-float sm:flex">
              <Icon name="lock" className="size-4 text-accent-600" />
              <span className="text-xs font-semibold text-brand-950">Scoped to your account</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-slate-200/80 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.18em] text-brand-600 uppercase">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200/80 bg-white px-5 shadow-card">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-brand-950 sm:text-base">
                  {faq.question}
                  <Icon
                    name="chevronDown"
                    className="size-4 shrink-0 text-brand-400 transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-brand-950 px-6 py-12 text-center text-white shadow-float sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "radial-gradient(50% 120% at 50% 0%, rgba(20,184,134,0.3) 0%, transparent 70%)",
            }}
          />
          <div className="relative">
            <Icon name="sparkles" className="mx-auto size-8 text-accent-300" />
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to make sense of your health records?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-brand-100/75 sm:text-base">
              Start with an empty account. Add what you know, and let the app help you understand it.
            </p>
            <Link
              href={primaryHref}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-800 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-50"
            >
              {primaryLabel}
              <Icon name="arrowRight" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="border-t border-amber-200 bg-amber-50 px-4 py-6 text-center">
        <p className="mx-auto flex max-w-3xl items-start gap-2 text-xs leading-relaxed text-amber-900">
          <Icon name="info" className="mt-0.5 size-4 shrink-0" />
          Intelligent PHR provides informational tools only. It does not diagnose, treat or replace
          professional medical advice. Always speak with a qualified healthcare provider about
          medical decisions.
        </p>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <Brand />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-400">
              A personal health record that turns your own information into clear, useful answers.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
            <a href="#features" className="hover:text-brand-600">
              Features
            </a>
            <a href="#privacy" className="hover:text-brand-600">
              Privacy
            </a>
            <a href="#faq" className="hover:text-brand-600">
              FAQ
            </a>
            <Link href={user ? "/dashboard" : "/login"} className="hover:text-brand-600">
              {user ? "Dashboard" : "Sign in"}
            </Link>
          </div>
        </div>
        <div className="border-t border-slate-100 py-4 text-center text-[11px] text-slate-400">
          Built with Next.js, Supabase, Tailwind CSS and Claude. Informational use only.
        </div>
      </footer>
    </div>
  );
}
