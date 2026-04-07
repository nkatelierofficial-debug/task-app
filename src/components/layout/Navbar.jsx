import React, { useMemo, useState } from "react";
import { Button } from "../ui/Button.jsx";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { useTheme } from "../../contexts/ThemeContext.jsx";

export function Navbar({ onOpenMobileNav }) {
  const { session, logout } = useAuth();
  const { mode, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  const initials = useMemo(() => {
    const n = session.user?.name || "User";
    return n
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p.charAt(0).toUpperCase())
      .join("");
  }, [session.user?.name]);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-premium border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 lg:hidden"
              onClick={onOpenMobileNav}
              type="button"
              aria-label="Open navigation"
            >
              ☰
            </button>
            <div className="text-sm font-semibold text-white/80">Workspace</div>
            <div className="hidden rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-semibold text-white/70 sm:inline-flex">
              {session.user?.plan || "Free"}
            </div>
          </div>

          <div className="relative">
            <div className="flex items-center gap-2">
              <Button variant="secondary" onClick={toggle} type="button" className="hidden sm:inline-flex">
                {mode === "dark" ? "Dark" : "Light"} mode
              </Button>
              <button
                className="glass inline-flex items-center gap-3 rounded-2xl px-3 py-2 hover:bg-white/10"
                onClick={() => setOpen((v) => !v)}
                type="button"
                aria-label="User menu"
              >
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-sm font-extrabold text-white">
                  {initials}
                </div>
                <div className="hidden text-left sm:block">
                  <div className="text-sm font-semibold text-white">{session.user?.name || "User"}</div>
                  <div className="text-xs text-white/60">{session.user?.email || ""}</div>
                </div>
                <div className="text-white/60">▾</div>
              </button>
            </div>

            {open ? (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-white/10 bg-slate-950/80 p-2 shadow-2xl backdrop-blur">
                <button
                  className="w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-white/80 hover:bg-white/10 sm:hidden"
                  onClick={() => {
                    toggle();
                    setOpen(false);
                  }}
                  type="button"
                >
                  Toggle {mode === "dark" ? "light" : "dark"} mode
                </button>
                <button
                  className="w-full rounded-xl px-3 py-2 text-left text-sm font-semibold text-rose-200 hover:bg-rose-500/10"
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  type="button"
                >
                  Log out
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}

