import React, { useEffect } from "react";
import { cn } from "../../lib/utils.js";

export function Modal({ open, title, children, onClose }) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose?.();
    }
    if (open) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
        aria-label="Close modal"
        onClick={onClose}
        type="button"
      />
      <div className="relative mx-auto flex min-h-full max-w-xl items-center justify-center px-4 py-8">
        <div className={cn("glass w-full rounded-2xl p-5")}>
          {title ? <div className="mb-3 text-base font-semibold text-white">{title}</div> : null}
          {children}
        </div>
      </div>
    </div>
  );
}

