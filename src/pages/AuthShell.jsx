import React from "react";
import { Link } from "react-router-dom";

export function AuthShell({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-premium">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-extrabold text-white">
          Task<span className="text-emerald-300">Flow</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-white/70">
            Demo
          </span>
        </Link>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 pb-10 lg:grid-cols-2 lg:items-center">
        <div className="hidden lg:block">
          <div className="glass rounded-3xl p-8">
            <div className="text-sm font-semibold text-white">Premium workflow</div>
            <div className="mt-2 text-3xl font-extrabold tracking-tight text-white">
              Beautiful UI that feels like a real product.
            </div>
            <div className="mt-3 text-sm text-white/70">
              This is a frontend-only demo: authentication and profile edits are simulated locally.
            </div>
            <div className="mt-6 grid gap-3">
              {[
                "Glass UI + gradient background",
                "Responsive sidebar + navbar",
                "Local persistence + toasts",
                "Dark mode toggle",
              ].map((x) => (
                <div key={x} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80">
                  {x}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-lg">
          <div className="glass rounded-3xl p-6">
            <div className="text-xl font-extrabold tracking-tight text-white">{title}</div>
            <div className="mt-1 text-sm text-white/65">{subtitle}</div>
            <div className="mt-5">{children}</div>
          </div>
          <div className="mt-4 text-center text-xs text-white/55">
            By continuing, you agree to this demo not storing anything except local state in your browser.
          </div>
        </div>
      </div>
    </div>
  );
}

