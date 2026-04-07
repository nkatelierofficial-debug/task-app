import React from "react";
import { cn } from "../../lib/utils.js";

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-white/10 bg-white/5 px-3.5 text-sm text-white/90",
        "placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400/50",
        className,
      )}
      {...props}
    />
  );
}

