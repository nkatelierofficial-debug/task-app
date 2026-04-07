import React, { createContext, useContext, useMemo, useState } from "react";
import { cn, uuid } from "../lib/utils.js";

const ToastContext = createContext(null);

function ToastViewport({ toasts, remove }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-5">
      <div className="flex w-full max-w-md flex-col gap-2">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "pointer-events-auto glass flex items-start gap-3 rounded-2xl px-4 py-3",
              "transition-all duration-200",
              t.variant === "danger" && "border-rose-500/30 bg-rose-500/10",
              t.variant === "success" && "border-emerald-500/30 bg-emerald-500/10",
            )}
            role="status"
            aria-live="polite"
          >
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-white">{t.title}</div>
              {t.message ? <div className="mt-0.5 text-sm text-white/70">{t.message}</div> : null}
            </div>
            <button
              className="rounded-lg px-2 py-1 text-xs font-semibold text-white/70 hover:text-white"
              onClick={() => remove(t.id)}
              type="button"
            >
              Close
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const api = useMemo(() => {
    function remove(id) {
      setToasts((ts) => ts.filter((t) => t.id !== id));
    }

    function push({ title, message, variant = "default", ttlMs = 2600 }) {
      const id = uuid();
      const toast = { id, title, message, variant };
      setToasts((ts) => [toast, ...ts].slice(0, 4));
      window.setTimeout(() => remove(id), ttlMs);
    }

    return { push, remove };
  }, []);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <ToastViewport toasts={toasts} remove={api.remove} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

