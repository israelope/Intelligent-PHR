"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";

const suggestions = [
  "What medications am I currently taking?",
  "Summarise my recent lab results",
  "What allergies are recorded for me?",
];

export default function QueryPage() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function ask(text) {
    const q = (text ?? question).trim();
    if (!q || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: q }]);
    setQuestion("");
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/ai/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setMessages((prev) => [...prev, { role: "assistant", text: data.answer }]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    ask();
  }

  return (
    <div className="flex h-[calc(100vh-8.5rem)] min-h-[32rem] flex-col gap-4 sm:h-[calc(100vh-10rem)]">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-brand-600 uppercase">Ask AI</p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl">
            Ask about your health data
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Answers come only from the records and documents you have stored.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-3 py-1.5 text-xs font-medium text-accent-800">
          <span className="size-1.5 animate-pulse rounded-full bg-accent-500" />
          Grounded in your data
        </span>
      </div>

      {/* Chat card */}
      <section className="card flex min-h-0 flex-1 flex-col overflow-hidden">
        <div className="flex items-center gap-3 border-b border-slate-100 bg-white px-4 py-3 sm:px-5">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-sm">
            <Icon name="sparkles" className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-brand-950">Health record assistant</p>
            <p className="text-[11px] text-slate-400">Informational only · not a doctor</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setError("");
            }}
            disabled={messages.length === 0}
            className="btn-ghost ml-auto text-xs"
          >
            <Icon name="refresh" className="size-3.5" />
            New chat
          </button>
        </div>

        {/* Messages */}
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto bg-slate-50/60 px-4 py-6 sm:px-6">
          {messages.length === 0 && (
            <div className="mx-auto flex max-w-xl flex-col items-center py-8 text-center sm:py-12">
              <span className="grid size-16 place-items-center rounded-3xl bg-brand-50 text-brand-500 ring-1 ring-brand-100">
                <Icon name="chat" className="size-8" />
              </span>
              <h2 className="mt-5 text-lg font-semibold text-brand-950">
                What would you like to know?
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
                Ask a question in plain language. The assistant reads only your own records and
                document summaries.
              </p>
              <div className="mt-7 grid w-full gap-2 sm:grid-cols-3">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => ask(suggestion)}
                    className="rounded-xl border border-slate-200 bg-white p-3 text-left text-xs leading-relaxed text-slate-600 shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-700 hover:shadow-card"
                  >
                    <Icon name="sparkles" className="mb-2 size-3.5 text-brand-400" />
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex animate-fade-up items-start gap-2.5 ${
                message.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-lg text-white ${
                  message.role === "user"
                    ? "bg-slate-300 text-slate-700"
                    : "bg-gradient-to-br from-brand-500 to-brand-700"
                }`}
              >
                <Icon name={message.role === "user" ? "user" : "sparkles"} className="size-4" />
              </span>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs sm:max-w-[75%] ${
                  message.role === "user"
                    ? "rounded-tr-sm bg-brand-600 text-white"
                    : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
                }`}
              >
                <p className="whitespace-pre-wrap">{message.text}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex animate-fade-in items-start gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                <Icon name="sparkles" className="size-4" />
              </span>
              <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-4 shadow-xs">
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    className="size-1.5 animate-blink rounded-full bg-brand-400"
                    style={{ animationDelay: `${dot * 0.18}s` }}
                  />
                ))}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Composer */}
        <div className="border-t border-slate-100 bg-white px-4 py-4 sm:px-5">
          {error && (
            <div
              role="alert"
              className="mb-3 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
            >
              <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex items-end gap-2">
            <label className="sr-only" htmlFor="health-question">
              Your question
            </label>
            <div className="relative flex-1">
              <input
                id="health-question"
                className="input pr-16"
                placeholder="Type a question about your records..."
                maxLength={1000}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
              <span className="absolute top-1/2 right-3 -translate-y-1/2 text-[10px] text-slate-300">
                {question.length}/1000
              </span>
            </div>
            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="btn-primary size-11 shrink-0 rounded-xl p-0"
              aria-label="Send question"
            >
              {loading ? (
                <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              ) : (
                <Icon name="send" className="size-4" />
              )}
            </button>
          </form>
          <p className="mt-2.5 text-center text-[11px] text-slate-400 sm:text-left">
            This is not a substitute for professional medical advice.
          </p>
        </div>
      </section>
    </div>
  );
}
