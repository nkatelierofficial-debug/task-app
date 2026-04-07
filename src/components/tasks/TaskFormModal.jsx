import React, { useEffect, useMemo, useState } from "react";
import { Modal } from "../ui/Modal.jsx";
import { Input } from "../ui/Input.jsx";
import { Button } from "../ui/Button.jsx";

const STATUSES = ["Todo", "In Progress", "Done"];

export function TaskFormModal({ open, initialTask, onClose, onSave }) {
  const isEdit = Boolean(initialTask?.id);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Todo");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setError("");
    setTitle(initialTask?.title || "");
    setDescription(initialTask?.description || "");
    setStatus(initialTask?.status || "Todo");
    setDueDate(initialTask?.dueDate ? initialTask.dueDate.slice(0, 10) : "");
  }, [open, initialTask]);

  const canSave = useMemo(() => title.trim().length >= 2, [title]);

  function submit(e) {
    e.preventDefault();
    setError("");

    if (title.trim().length < 2) {
      setError("Title must be at least 2 characters.");
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      status,
      dueDate: dueDate ? new Date(`${dueDate}T12:00:00`).toISOString() : "",
    });
  }

  return (
    <Modal open={open} title={isEdit ? "Edit task" : "New task"} onClose={onClose}>
      <form className="grid gap-3" onSubmit={submit}>
        <div className="grid gap-1.5">
          <div className="text-xs font-semibold text-white/70">Title</div>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ship a premium UI…" />
        </div>

        <div className="grid gap-1.5">
          <div className="text-xs font-semibold text-white/70">Description</div>
          <textarea
            className="min-h-24 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3.5 py-3 text-sm text-white/90 placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a bit more context…"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <div className="text-xs font-semibold text-white/70">Status</div>
            <select
              className="h-11 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 text-sm text-white/90 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-1.5">
            <div className="text-xs font-semibold text-white/70">Due date</div>
            <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
        </div>

        {error ? (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-sm text-rose-100">
            {error}
          </div>
        ) : null}

        <div className="mt-1 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose} type="button">
            Cancel
          </Button>
          <Button type="submit" disabled={!canSave}>
            {isEdit ? "Save changes" : "Create task"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

