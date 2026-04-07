import React from "react";
import { cn, formatDateISO } from "../../lib/utils.js";
import { Button } from "../ui/Button.jsx";

const STATUS_STYLES = {
  Todo: "border-white/10 bg-white/5 text-white/75",
  "In Progress": "border-indigo-400/25 bg-indigo-500/10 text-indigo-100",
  Done: "border-emerald-400/25 bg-emerald-500/10 text-emerald-100",
};

export function TaskCard({ task, onEdit, onDelete, onStatus }) {
  return (
    <div className="glass group rounded-2xl p-4 transition hover:bg-white/10">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <div className="truncate text-sm font-semibold text-white">{task.title}</div>
            <span
              className={cn(
                "shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-semibold",
                STATUS_STYLES[task.status] || STATUS_STYLES.Todo,
              )}
            >
              {task.status}
            </span>
          </div>
          <div className="mt-1 line-clamp-2 text-sm text-white/65">{task.description || "—"}</div>
        </div>

        <div className="flex shrink-0 items-center gap-2 opacity-100 transition group-hover:opacity-100 lg:opacity-0">
          <Button variant="ghost" onClick={() => onEdit(task)} type="button" className="px-3 py-2">
            Edit
          </Button>
          <Button variant="danger" onClick={() => onDelete(task)} type="button" className="px-3 py-2">
            Delete
          </Button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-semibold text-white/60">
          Due <span className="text-white/85">{formatDateISO(task.dueDate)}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {["Todo", "In Progress", "Done"].map((s) => (
            <button
              key={s}
              className={cn(
                "rounded-xl border px-3 py-1.5 text-xs font-semibold transition",
                "hover:bg-white/10",
                task.status === s ? "border-white/20 bg-white/10 text-white" : "border-white/10 text-white/70",
              )}
              onClick={() => onStatus(task, s)}
              type="button"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

