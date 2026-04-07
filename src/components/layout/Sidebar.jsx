import React from "react";
import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils.js";

const links = [
  { to: "/app", label: "Dashboard" },
  { to: "/app/tasks", label: "Tasks" },
  { to: "/app/profile", label: "Profile" },
  { to: "/app/settings", label: "Settings" },
];

export function Sidebar({ compact = false, onNavigate }) {
  return (
    <aside
      className={cn(
        "glass h-full w-72 rounded-3xl p-4",
        compact && "w-full rounded-none border-0 bg-transparent shadow-none backdrop-blur-0",
      )}
    >
      <div className="flex items-center justify-between px-2 py-1">
        <div className="text-sm font-extrabold tracking-tight text-white">
          Task<span className="text-emerald-300">Flow</span>
        </div>
        <div className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-semibold text-white/70">
          SaaS UI
        </div>
      </div>

      <nav className="mt-4 grid gap-1">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "rounded-2xl px-3 py-2.5 text-sm font-semibold transition",
                "hover:bg-white/10",
                isActive ? "bg-white/10 text-white" : "text-white/70",
              )
            }
            end={l.to === "/app"}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/15 to-emerald-400/10 p-4">
        <div className="text-sm font-semibold text-white">Pro workspace</div>
        <div className="mt-1 text-xs text-white/65">
          Lightning-fast UI, local persistence, dark mode.
        </div>
      </div>
    </aside>
  );
}

