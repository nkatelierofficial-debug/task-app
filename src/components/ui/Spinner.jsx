import React from "react";
import { cn } from "../../lib/utils.js";

export function Spinner({ className }) {
  return (
    <span
      className={cn(
        "inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white/80",
        className,
      )}
      aria-hidden="true"
    />
  );
}

