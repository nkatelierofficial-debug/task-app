import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar.jsx";
import { Navbar } from "./Navbar.jsx";

export function DashboardLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-premium">
      <Navbar onOpenMobileNav={() => setMobileNavOpen(true)} />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 py-4 lg:grid-cols-[288px_1fr]">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        <main className="min-w-0">
          <Outlet />
        </main>
      </div>

      {mobileNavOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation"
            type="button"
          />
          <div className="relative h-full w-[86%] max-w-sm bg-slate-950/80 p-4 shadow-2xl backdrop-blur">
            <Sidebar compact onNavigate={() => setMobileNavOpen(false)} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

