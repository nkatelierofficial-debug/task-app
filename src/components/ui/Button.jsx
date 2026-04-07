import React from "react";
import { cn } from "../../lib/utils.js";

export function Button({ variant = "primary", className, ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 focus-visible:ring-offset-2 " +
    "focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60";

  const styles = {
    primary:
      "bg-gradient-to-br from-indigo-500 to-emerald-400 text-slate-950 shadow-[0_10px_30px_rgba(99,102,241,0.25)] hover:brightness-110",
    secondary:
      "glass text-white/90 hover:bg-white/10 border-white/10 shadow-none focus-visible:ring-offset-slate-950",
    ghost: "text-white/80 hover:bg-white/10",
    danger:
      "bg-rose-500/90 text-white hover:bg-rose-400 shadow-[0_10px_30px_rgba(244,63,94,0.18)]",
  };

  return <button className={cn(base, styles[variant], className)} {...props} />;
}

