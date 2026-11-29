"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED = [
  { type: "application/pdf", label: "PDF", icon: "file", tone: "bg-rose-50 text-rose-600" },
  { type: "image/", label: "Image", icon: "image", tone: "bg-violet-50 text-violet-600" },
  { type: "text/plain", label: "Text", icon: "file", tone: "bg-slate-100 text-slate-600" },
];

function formatSize(bytes) {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileIcon(type) {
  if (type === "application/pdf") return ALLOWED[0];
  if ((type || "").startsWith("image/")) return ALLOWED[1];
  return ALLOWED[2];
}

function typeFromName(name = "") {
  const ext = name.split(".").pop()?.toLowerCase();
  if (ext === "pdf") return "application/pdf";
  if (["png", "jpg", "jpeg", "webp"].includes(ext)) return "image/";
  return "text/plain";
}

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [documents, setDocuments] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(true);
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);

  async function loadDocuments() {
    const res = await fetch("/api/documents");
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Could not load documents.");
    setDocuments(data.documents);
  }

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        await loadDocuments();
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoadingDocs(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  function pickFile(selected) {
    if (!selected) return;
    setError("");
    setSuccess("");
    const valid = ALLOWED.some((item) =>
      item.type.endsWith("/") ? selected.type.startsWith(item.type) : selected.type === item.type
    );
    if (!valid) {
      setError("Unsupported file type. Use a PDF, PNG, JPEG, WEBP or TXT file.");
      return;
    }
    if (selected.size > MAX_BYTES) {
      setError("That file is larger than the 10 MB limit.");
      return;
    }
    setFile(selected);
  }

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setError("");
    setSuccess("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/documents/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not upload the document.");
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
      setSuccess("Document uploaded. The summary will appear in your list shortly.");
      await loadDocuments();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  const filtered = documents.filter((doc) =>
    (doc.file_name || "").toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-xs font-semibold tracking-wide text-brand-600 uppercase">Documents</p>
        <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl">
          Upload a document
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          PDFs, images and text files are read, summarised and categorised automatically.
        </p>
      </div>

      {success && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-accent-200 bg-accent-50 px-4 py-3 text-sm text-accent-800"
        >
          <span className="flex items-center gap-2">
            <Icon name="checkCircle" className="size-4" />
            {success}
          </span>
          <button type="button" onClick={() => setSuccess("")} aria-label="Dismiss message">
            <Icon name="close" className="size-4" />
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
        >
          <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Upload card */}
      <section className="card p-5 sm:p-6">
        <form onSubmit={handleUpload} className="space-y-4">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setDragging(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              pickFile(e.dataTransfer.files?.[0]);
            }}
            className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all sm:py-12 ${
              dragging
                ? "border-brand-500 bg-brand-50"
                : "border-slate-200 bg-slate-50/60 hover:border-brand-300 hover:bg-brand-50/40"
            }`}
          >
            <input
              ref={inputRef}
              id="document-file"
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,.webp,.txt"
              className="sr-only"
              onChange={(e) => pickFile(e.target.files?.[0])}
            />

            {file ? (
              <>
                <span className="grid size-14 place-items-center rounded-2xl bg-white text-brand-600 shadow-sm ring-1 ring-brand-100">
                  <Icon name={fileIcon(file.type).icon} className="size-7" />
                </span>
                <p className="mt-4 max-w-full truncate text-sm font-semibold text-brand-950">
                  {file.name}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {formatSize(file.size)} · Ready to upload
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="btn-secondary py-2! text-xs"
                  >
                    Choose another
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      if (inputRef.current) inputRef.current.value = "";
                    }}
                    className="btn-ghost py-2! text-xs text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                  >
                    <Icon name="close" className="size-3.5" />
                    Remove
                  </button>
                </div>
              </>
            ) : (
              <>
                <span
                  className={`grid size-14 place-items-center rounded-2xl transition-colors ${
                    dragging ? "bg-brand-600 text-white" : "bg-white text-brand-500 shadow-sm ring-1 ring-brand-100"
                  }`}
                >
                  <Icon name="upload" className="size-7" />
                </span>
                <p className="mt-4 text-sm font-semibold text-brand-950">
                  {dragging ? "Drop your file here" : "Drag and drop your document here"}
                </p>
                <p className="mt-1 text-xs text-slate-500">or choose a file from your device</p>
                <button
                  type="button"
                  onClick={() => inputRef.current?.click()}
                  className="btn-secondary mt-5"
                >
                  <Icon name="filePlus" className="size-4" />
                  Browse files
                </button>
                <p className="mt-4 text-[11px] text-slate-400">
                  PDF, PNG, JPEG, WEBP or TXT · Maximum 10 MB
                </p>
              </>
            )}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-400">
              <Icon name="lock" className="mt-0.5 size-3.5 shrink-0" />
              Files are stored privately under your account.
            </p>
            <button type="submit" disabled={!file || uploading} className="btn-primary sm:min-w-44">
              {uploading ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Uploading &amp; summarising...
                </>
              ) : (
                <>
                  <Icon name="upload" className="size-4" />
                  Upload document
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Document list */}
      <section className="card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-brand-50 text-brand-600">
              <Icon name="file" className="size-4" />
            </span>
            <h2 className="font-semibold text-brand-950">Your documents</h2>
          </div>
          <div className="relative sm:w-64">
            <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
              <Icon name="search" className="size-4" />
            </span>
            <input
              type="search"
              className="input pl-10"
              placeholder="Search documents..."
              aria-label="Search documents"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loadingDocs ? (
          <div className="space-y-4 p-5" aria-label="Loading documents">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex items-center gap-3">
                <div className="skeleton size-10 shrink-0 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-3 w-1/3" />
                  <div className="skeleton h-3 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : documents.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-slate-100 text-slate-400">
              <Icon name="file" className="size-7" />
            </span>
            <p className="mt-4 font-semibold text-brand-950">No documents yet</p>
            <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">
              Upload a medical document above and its AI summary will appear here.
            </p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-semibold text-brand-950">No matching documents</p>
            <p className="mt-1 text-sm text-slate-500">Try a different search term.</p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="btn-secondary mt-5"
            >
              Clear search
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {filtered.map((doc) => {
              const meta = fileIcon(typeFromName(doc.file_name));
              return (
                <li key={doc.document_id} className="flex items-start gap-3.5 px-4 py-4 sm:px-5">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl ring-1 ${meta.tone}`}>
                    <Icon name={meta.icon} className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-semibold text-brand-950">{doc.file_name}</p>
                      {doc.category && (
                        <span className="badge bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                          {doc.category}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                      {doc.ai_summary || "Summary unavailable — check your ANTHROPIC_API_KEY."}
                    </p>
                  </div>
                  {doc.signed_url && (
                    <a
                      href={doc.signed_url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-icon shrink-0 self-center"
                      title="Open document"
                      aria-label={`Open ${doc.file_name}`}
                    >
                      <Icon name="external" className="size-4" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <p className="flex items-start gap-2 px-1 text-[11px] leading-relaxed text-slate-400">
        <Icon name="info" className="mt-0.5 size-3.5 shrink-0" />
        AI-generated summaries and categories are informational only and do not constitute medical
        advice or diagnosis.
      </p>
    </div>
  );
}
