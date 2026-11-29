"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";

export default function InsightsPanel({ initialInsights }) {
  const [insights, setInsights] = useState(initialInsights || []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function handleGenerate() {
    setLoading(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/ai/insights", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate insights");
      setInsights(data.insights);
      if (data.cached) {
        setNotice("Insights were generated recently, so these are the latest available.");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative overflow-hidden rounded-2xl border border-accent-200/80 bg-gradient-to-br from-accent-50 via-white to-accent-50/60 p-5 shadow-card sm:p-6">
      <div
        className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-accent-200/30 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-accent-600 text-white shadow-sm">
            <Icon name="lightbulb" className="size-5" />
          </span>
          <div>
            <h2 className="font-semibold text-brand-950">AI health insights</h2>
            <p className="text-xs text-slate-500">General wellbeing observations</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          disabled={loading}
          className="btn-secondary py-2! text-xs"
        >
          {loading ? (
            <>
              <span className="size-3.5 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
              Thinking...
            </>
          ) : (
            <>
              <Icon name="refresh" className="size-3.5" />
              Refresh insights
            </>
          )}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="relative mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
        >
          <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {notice && (
        <p className="relative mt-4 flex items-start gap-2 text-xs text-accent-800">
          <Icon name="info" className="mt-0.5 size-3.5 shrink-0" />
          {notice}
        </p>
      )}

      {insights.length === 0 ? (
        <div className="relative mt-6 rounded-xl border border-dashed border-accent-200 bg-white/60 px-4 py-8 text-center">
          <span className="mx-auto grid size-11 place-items-center rounded-xl bg-accent-100 text-accent-700">
            <Icon name="sparkles" className="size-5" />
          </span>
          <p className="mt-3 text-sm font-semibold text-brand-950">No insights yet</p>
          <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
            Add some records or documents, then click &ldquo;Refresh insights&rdquo;.
          </p>
        </div>
      ) : (
        <ul className="relative mt-5 space-y-2.5">
          {insights.map((insight, index) => (
            <li
              key={insight.insight_id || `${index}-${insight}`}
              className="flex items-start gap-3 rounded-xl border border-white bg-white/80 px-3.5 py-3 text-sm text-slate-700 shadow-xs"
            >
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-100 text-accent-700">
                <Icon name="check" className="size-3" />
              </span>
              <span className="leading-relaxed">{insight.insight_text || insight}</span>
            </li>
          ))}
        </ul>
      )}

      <p className="relative mt-5 flex items-start gap-2 border-t border-accent-200/70 pt-4 text-[11px] leading-relaxed text-accent-800">
        <Icon name="info" className="mt-0.5 size-3.5 shrink-0" />
        These are general, non-diagnostic observations — not medical advice.
      </p>
    </section>
  );
}
