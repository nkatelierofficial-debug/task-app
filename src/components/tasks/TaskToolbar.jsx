import React from "react";
import { Input } from "../ui/Input.jsx";
import { Button } from "../ui/Button.jsx";

export function TaskToolbar({ search, setSearch, filter, setFilter, onNew }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks…"
              aria-label="Search tasks"
            />
          </div>

          <div className="flex gap-2">
            {[
              { id: "all", label: "All" },
              { id: "pending", label: "Pending" },
              { id: "completed", label: "Completed" },
            ].map((f) => (
              <button
                key={f.id}
                className={
                  "rounded-xl border px-3 py-2 text-xs font-semibold transition hover:bg-white/10 " +
                  (filter === f.id
                    ? "border-white/20 bg-white/10 text-white"
                    : "border-white/10 text-white/70")
                }
                onClick={() => setFilter(f.id)}
                type="button"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="sm:pl-3">
          <Button onClick={onNew} type="button">
            + New task
          </Button>
        </div>
      </div>
    </div>
  );
}

