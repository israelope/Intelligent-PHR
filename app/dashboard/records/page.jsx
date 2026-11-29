"use client";

import { useEffect, useState } from "react";
import { Icon, RECORD_ICONS, RECORD_STYLES } from "@/components/Icons";

const RECORD_TYPES = ["medication", "allergy", "medical history", "lab result", "other"];
const EMPTY_FORM = { record_type: RECORD_TYPES[0], title: "", description: "" };

function Field({ label, htmlFor, children }) {
  return (
    <div>
      <label className="label" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
    </div>
  );
}

export default function RecordsPage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY_FORM);
  const [editSaving, setEditSaving] = useState(false);

  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const modalOpen = showAdd || !!editing || !!deleteId;

  useEffect(() => {
    let active = true;

    async function loadRecords() {
      try {
        const res = await fetch("/api/records");
        const data = await res.json();
        if (!active) return;
        if (res.ok) setRecords(data.records);
        else setError(data.error || "Could not load records.");
      } catch {
        if (active) setError("Could not load records. Check your connection and refresh.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadRecords();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setShowAdd(false);
      setEditing(null);
      setDeleteId(null);
    };
    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [modalOpen]);

  function showMessage(text) {
    setError("");
    setSuccess(text);
  }

  function openAdd() {
    setForm(EMPTY_FORM);
    setSuccess("");
    setError("");
    setShowAdd(true);
  }

  function openEdit(record) {
    setEditing(record);
    setEditForm({
      record_type: record.record_type,
      title: record.title,
      description: record.description || "",
    });
    setSuccess("");
    setError("");
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not add the record.");
      setRecords((prev) => [data.record, ...prev]);
      setShowAdd(false);
      showMessage("Record added successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveEdit(e) {
    e.preventDefault();
    if (!editing || !editForm.title.trim()) return;
    setEditSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/records/${editing.record_id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save changes.");
      setRecords((prev) => prev.map((r) => (r.record_id === editing.record_id ? data.record : r)));
      setEditing(null);
      showMessage("Record updated successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setEditSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteId) return;
    setDeleting(true);
    setError("");
    try {
      const res = await fetch(`/api/records/${deleteId}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Could not delete the record.");
      }
      setRecords((prev) => prev.filter((r) => r.record_id !== deleteId));
      setDeleteId(null);
      showMessage("Record deleted.");
    } catch (err) {
      setError(err.message);
      setDeleteId(null);
    } finally {
      setDeleting(false);
    }
  }

  const filtered = records.filter((record) => {
    const matchesType = typeFilter === "all" || record.record_type === typeFilter;
    const query = search.trim().toLowerCase();
    const matchesQuery =
      !query ||
      record.title.toLowerCase().includes(query) ||
      (record.description || "").toLowerCase().includes(query) ||
      record.record_type.toLowerCase().includes(query);
    return matchesType && matchesQuery;
  });

  const typeSelect = (value, onChange, id) => (
    <select id={id} className="input" value={value} onChange={onChange}>
      {RECORD_TYPES.map((type) => (
        <option key={type} value={type}>
          {type.charAt(0).toUpperCase() + type.slice(1)}
        </option>
      ))}
    </select>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-brand-600 uppercase">Your library</p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl">
            Health records
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Medications, allergies, history and results — all in one place.
          </p>
        </div>
        <button type="button" onClick={openAdd} className="btn-primary self-start sm:self-auto">
          <Icon name="plus" className="size-4" />
          Add record
        </button>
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

      {error && !modalOpen && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
        >
          <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Toolbar + list */}
      <section className="card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-xs">
            <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400">
              <Icon name="search" className="size-4" />
            </span>
            <input
              type="search"
              className="input pl-10"
              placeholder="Search records..."
              aria-label="Search records"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="type-filter">
              Filter by type
            </label>
            <div className="relative flex-1 sm:flex-none">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400">
                <Icon name="filter" className="size-3.5" />
              </span>
              <select
                id="type-filter"
                className="input w-full appearance-none py-2.5 pl-9 pr-8 sm:w-44"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="all">All types</option>
                {RECORD_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <span className="hidden rounded-lg bg-slate-100 px-2.5 py-2 text-xs font-semibold text-slate-500 sm:inline">
              {filtered.length} {filtered.length === 1 ? "record" : "records"}
            </span>
          </div>
        </div>

        {loading ? (
          <div className="space-y-3 p-5" aria-label="Loading records">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="flex items-center gap-3">
                <div className="skeleton size-10 shrink-0 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="skeleton h-3 w-1/3" />
                  <div className="skeleton h-3 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : records.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-500">
              <Icon name="folder" className="size-7" />
            </span>
            <p className="mt-4 font-semibold text-brand-950">No records yet</p>
            <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-500">
              Start by adding a medication, an allergy or a piece of medical history.
            </p>
            <button type="button" onClick={openAdd} className="btn-primary mt-6">
              <Icon name="plus" className="size-4" />
              Add your first record
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="grid size-12 place-items-center rounded-2xl bg-slate-100 text-slate-400">
              <Icon name="search" className="size-6" />
            </span>
            <p className="mt-4 font-semibold text-brand-950">No matching records</p>
            <p className="mt-1 text-sm text-slate-500">Try a different search or filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setTypeFilter("all");
              }}
              className="btn-secondary mt-5"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {filtered.map((record) => {
              const type = record.record_type;
              return (
                <li
                  key={record.record_id}
                  className="group flex flex-col gap-3 px-4 py-4 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5"
                >
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-xl ring-1 ${RECORD_STYLES[type] || RECORD_STYLES.other}`}
                    >
                      <Icon name={RECORD_ICONS[type] || "file"} className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-brand-950">{record.title}</p>
                      {record.description && (
                        <p className="mt-1 text-sm leading-relaxed text-slate-500">
                          {record.description}
                        </p>
                      )}
                      <span
                        className={`badge mt-2 ${RECORD_STYLES[type] || RECORD_STYLES.other}`}
                      >
                        {type}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 gap-1 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => openEdit(record)}
                      className="btn-icon"
                      title="Edit record"
                      aria-label={`Edit ${record.title}`}
                    >
                      <Icon name="pencil" className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setDeleteId(record.record_id);
                      }}
                      className="btn-icon hover:bg-rose-50 hover:text-rose-600"
                      title="Delete record"
                      aria-label={`Delete ${record.title}`}
                    >
                      <Icon name="trash" className="size-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Add / edit modal */}
      {(showAdd || editing) && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
          <button
            type="button"
            className="absolute inset-0 animate-fade-in bg-brand-950/55 backdrop-blur-sm"
            onClick={() => {
              setShowAdd(false);
              setEditing(null);
            }}
            aria-label="Close dialog"
          />
          <div className="relative max-h-[92vh] w-full animate-fade-up overflow-y-auto rounded-t-3xl border border-slate-200 bg-white shadow-float sm:max-w-lg sm:rounded-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
              <div>
                <h2 className="font-semibold text-brand-950">
                  {showAdd ? "Add a health record" : "Edit health record"}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {showAdd ? "Keep it clear and specific." : "Update the details below."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowAdd(false);
                  setEditing(null);
                }}
                className="btn-icon"
                aria-label="Close dialog"
              >
                <Icon name="close" className="size-5" />
              </button>
            </div>

            <form
              onSubmit={showAdd ? handleAdd : handleSaveEdit}
              className="space-y-4 px-5 py-5 sm:px-6"
            >
              <Field label="Record type" htmlFor={showAdd ? "record-type" : "edit-record-type"}>
                {typeSelect(
                  showAdd ? form.record_type : editForm.record_type,
                  (e) =>
                    showAdd
                      ? setForm({ ...form, record_type: e.target.value })
                      : setEditForm({ ...editForm, record_type: e.target.value }),
                  showAdd ? "record-type" : "edit-record-type"
                )}
              </Field>

              <Field label="Title" htmlFor={showAdd ? "record-title" : "edit-record-title"}>
                <input
                  id={showAdd ? "record-title" : "edit-record-title"}
                  className="input"
                  placeholder="e.g. Amoxicillin 500mg"
                  required
                  value={showAdd ? form.title : editForm.title}
                  onChange={(e) =>
                    showAdd
                      ? setForm({ ...form, title: e.target.value })
                      : setEditForm({ ...editForm, title: e.target.value })
                  }
                />
              </Field>

              <Field
                label="Description (optional)"
                htmlFor={showAdd ? "record-description" : "edit-record-description"}
              >
                <textarea
                  id={showAdd ? "record-description" : "edit-record-description"}
                  className="input min-h-24 resize-y"
                  rows={3}
                  placeholder="Dosage, frequency, notes..."
                  value={showAdd ? form.description : editForm.description}
                  onChange={(e) =>
                    showAdd
                      ? setForm({ ...form, description: e.target.value })
                      : setEditForm({ ...editForm, description: e.target.value })
                  }
                />
              </Field>

              {error && modalOpen && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700"
                >
                  <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowAdd(false);
                    setEditing(null);
                    setError("");
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" disabled={showAdd ? saving : editSaving} className="btn-primary">
                  {(showAdd ? saving : editSaving) ? (
                    <>
                      <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Saving...
                    </>
                  ) : showAdd ? (
                    "Add record"
                  ) : (
                    "Save changes"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 animate-fade-in bg-brand-950/55 backdrop-blur-sm"
            onClick={() => setDeleteId(null)}
            aria-label="Cancel deletion"
          />
          <div className="relative w-full max-w-sm animate-fade-up rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-float">
            <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-rose-50 text-rose-600">
              <Icon name="trash" className="size-6" />
            </span>
            <h2 className="mt-4 font-semibold text-brand-950">Delete this record?</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
              This cannot be undone. The record will be permanently removed.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setDeleteId(null)} className="btn-secondary">
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
