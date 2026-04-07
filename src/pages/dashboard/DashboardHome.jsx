import React from "react";
import { useTasks } from "../../contexts/TasksContext.jsx";
import { formatDateISO } from "../../lib/utils.js";

function Stat({ label, value }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="text-xs font-semibold text-white/60">{label}</div>
      <div className="mt-1 text-2xl font-extrabold tracking-tight text-white">{value}</div>
    </div>
  );
}

export default function DashboardHome() {
  const { tasks } = useTasks();
  const done = tasks.filter((t) => t.status === "Done").length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;
  const todo = tasks.filter((t) => t.status === "Todo").length;

  const nextDue = tasks
    .filter((t) => t.dueDate)
    .slice()
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0];

  return (
    <div className="grid gap-4">
      <div className="glass rounded-3xl p-6">
        <div className="text-sm font-semibold text-white/70">Dashboard</div>
        <div className="mt-1 text-2xl font-extrabold tracking-tight text-white">
          Your workspace overview
        </div>
        <div className="mt-2 text-sm text-white/65">
          Everything here is frontend-only (dummy user) and persisted locally.
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Stat label="Todo" value={todo} />
        <Stat label="In Progress" value={inProgress} />
        <Stat label="Done" value={done} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <div className="text-sm font-semibold text-white">Next due</div>
          <div className="mt-1 text-sm text-white/65">Stay ahead of deadlines.</div>
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            {nextDue ? (
              <>
                <div className="text-sm font-semibold text-white">{nextDue.title}</div>
                <div className="mt-1 text-sm text-white/65">{nextDue.description || "—"}</div>
                <div className="mt-3 text-xs font-semibold text-white/60">
                  Due <span className="text-white/85">{formatDateISO(nextDue.dueDate)}</span>
                </div>
              </>
            ) : (
              <div className="text-sm text-white/65">No due dates yet. Add one from the Tasks page.</div>
            )}
          </div>
        </div>

        <div className="glass rounded-3xl p-6">
          <div className="text-sm font-semibold text-white">Quick tips</div>
          <div className="mt-1 text-sm text-white/65">Try these to explore the UI.</div>
          <ul className="mt-4 grid gap-2 text-sm text-white/75">
            <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              Create a new task and set a due date.
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              Use search + filters to narrow the list.
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              Toggle dark/light mode from the profile menu.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

