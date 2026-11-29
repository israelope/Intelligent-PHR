import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import InsightsPanel from "@/components/InsightsPanel";
import { Icon, RECORD_STYLES } from "@/components/Icons";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const quickActions = [
  {
    href: "/dashboard/records",
    icon: "filePlus",
    label: "Add a record",
    hint: "Medication, allergy, history",
    tone: "bg-brand-50 text-brand-700 ring-brand-100",
  },
  {
    href: "/dashboard/upload",
    icon: "upload",
    label: "Upload document",
    hint: "PDF, image or text file",
    tone: "bg-accent-50 text-accent-700 ring-accent-100",
  },
  {
    href: "/dashboard/query",
    icon: "chat",
    label: "Ask AI",
    hint: "Question your own data",
    tone: "bg-violet-50 text-violet-700 ring-violet-100",
  },
];

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("user_id", user.id)
    .single();

  const [{ count: recordCount }, { data: documents, count: documentCount }, { data: insights }] =
    await Promise.all([
      supabase.from("health_records").select("*", { count: "exact", head: true }),
      supabase
        .from("documents")
        .select("*", { count: "exact" })
        .order("upload_date", { ascending: false })
        .limit(4),
      supabase.from("health_insights").select("*").order("generated_at", { ascending: false }).limit(4),
    ]);

  const firstName = (profile?.full_name || user.email || "there").split(" ")[0];
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-brand-600 uppercase">
            <Icon name="calendar" className="size-3.5" />
            {today}
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl">
            {greeting()}, {firstName}
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Here&apos;s a quick look at your health information.
          </p>
        </div>
        <Link href="/dashboard/query" className="btn-primary self-start sm:self-auto">
          <Icon name="sparkles" className="size-4" />
          Ask about your health
        </Link>
      </div>

      {/* Quick actions */}
      <div className="grid gap-3 sm:grid-cols-3">
        {quickActions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className="card-hover group flex items-center gap-3.5 p-4"
          >
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-xl ring-1 ${action.tone}`}
            >
              <Icon name={action.icon} className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-brand-950">{action.label}</span>
              <span className="block truncate text-xs text-slate-400">{action.hint}</span>
            </span>
            <Icon
              name="chevronRight"
              className="size-4 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-brand-500"
            />
          </Link>
        ))}
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Health records</p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-brand-950">
                {recordCount || 0}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Icon name="folder" className="size-5" />
            </span>
          </div>
          <Link
            href="/dashboard/records"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline"
          >
            View records
            <Icon name="arrowRight" className="size-3.5" />
          </Link>
        </div>

        <div className="card p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Documents uploaded</p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-brand-950">
                {documentCount || 0}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-xl bg-accent-50 text-accent-600">
              <Icon name="file" className="size-5" />
            </span>
          </div>
          <Link
            href="/dashboard/upload"
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline"
          >
            Upload a document
            <Icon name="arrowRight" className="size-3.5" />
          </Link>
        </div>

        <div className="card relative overflow-hidden bg-gradient-to-br from-brand-700 to-brand-950 p-5 text-white sm:col-span-2 lg:col-span-1">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "radial-gradient(70% 80% at 100% 0%, rgba(20,184,134,0.35) 0%, transparent 70%)",
            }}
          />
          <div className="relative">
            <span className="grid size-10 place-items-center rounded-xl bg-white/15 text-accent-200 ring-1 ring-white/20">
              <Icon name="sparkles" className="size-5" />
            </span>
            <p className="mt-3 text-sm font-medium text-brand-100/80">Ai insights generated</p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-white">{insights?.length || 0}</p>
            <Link
              href="/dashboard#insights"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-200 hover:underline"
            >
              See your insights
              <Icon name="arrowRight" className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg bg-brand-50 text-brand-600">
                <Icon name="clock" className="size-4" />
              </span>
              <h2 className="font-semibold text-brand-950">Recent documents</h2>
            </div>
            <Link href="/dashboard/upload" className="text-xs font-semibold text-brand-600 hover:underline">
              View all
            </Link>
          </div>

          {!documents || documents.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-12 text-center">
              <span className="grid size-12 place-items-center rounded-2xl bg-slate-100 text-slate-400">
                <Icon name="file" className="size-6" />
              </span>
              <p className="mt-4 text-sm font-semibold text-brand-950">No documents yet</p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
                Upload a medical document and its summary will appear here.
              </p>
              <Link href="/dashboard/upload" className="btn-secondary mt-5">
                <Icon name="upload" className="size-4" />
                Upload a document
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {documents.map((doc) => {
                const type = (doc.category || "other").toLowerCase();
                const icon = type.includes("lab")
                  ? "flask"
                  : type.includes("prescription")
                    ? "pill"
                    : type.includes("imaging")
                      ? "image"
                      : "file";
                const style =
                  type.includes("lab")
                    ? RECORD_STYLES["lab result"]
                    : type.includes("prescription")
                      ? RECORD_STYLES.medication
                      : "bg-slate-100 text-slate-600 ring-slate-200";
                return (
                  <li key={doc.document_id} className="flex items-start gap-3 px-5 py-4">
                    <span className={`grid size-9 shrink-0 place-items-center rounded-lg ring-1 ${style}`}>
                      <Icon name={icon} className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-brand-950">{doc.file_name}</p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {doc.category || "Uncategorised"}
                        {doc.ai_summary ? ` · ${doc.ai_summary.slice(0, 80)}...` : " · Summarising..."}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <div id="insights" className="scroll-mt-24">
          <InsightsPanel initialInsights={insights || []} />
        </div>
      </div>
    </div>
  );
}
