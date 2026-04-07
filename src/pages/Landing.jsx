import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button.jsx";

function Feature({ title, desc }) {
  return (
    <div className="glass rounded-2xl p-5 transition hover:bg-white/10">
      <div className="text-sm font-semibold text-white">{title}</div>
      <div className="mt-1 text-sm text-white/65">{desc}</div>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="min-h-screen bg-premium">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="text-sm font-extrabold tracking-tight text-white">
            Task<span className="text-emerald-300">Flow</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="secondary" type="button">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button type="button">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">
              Premium SaaS UI · Local-first · Dark mode
            </div>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              The cleanest way to plan, track, and ship your work.
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/70">
              TaskFlow is a high-end task management frontend inspired by Notion, Trello, and ClickUp —
              with smooth interactions, modern cards, and delightful micro-UX.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link to="/signup" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto" type="button">
                  Get Started
                </Button>
              </Link>
              <Link to="/login" className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full sm:w-auto" type="button">
                  Login
                </Button>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-white/60">
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Task cards</div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                Search + filters
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                Toast notifications
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                localStorage persistence
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-5">
            <div className="text-sm font-semibold text-white">Today</div>
            <div className="mt-3 grid gap-3">
              {[
                { t: "Review tasks", s: "In Progress" },
                { t: "Update profile", s: "Todo" },
                { t: "Ship UI polish", s: "Done" },
              ].map((x) => (
                <div key={x.t} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="truncate text-sm font-semibold text-white">{x.t}</div>
                    <div className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] font-semibold text-white/70">
                      {x.s}
                    </div>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="text-sm font-semibold text-white">Features</div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Feature title="Premium dashboard" desc="Sidebar + navbar layout with responsive navigation." />
            <Feature title="Modern task cards" desc="Status badges, due dates, and smooth hover states." />
            <Feature title="Search + filtering" desc="Find tasks instantly and focus on what matters." />
            <Feature title="Local persistence" desc="Tasks stay saved after refresh via localStorage." />
            <Feature title="Dark mode" desc="One-click theme toggle with preference memory." />
            <Feature title="Toasts + empty states" desc="Action feedback, loading polish, and friendly empties." />
          </div>
        </section>

        <section className="mt-10 glass rounded-3xl p-6">
          <div className="text-sm font-semibold text-white">Ready to try it?</div>
          <div className="mt-1 text-sm text-white/65">
            Frontend-only demo with dummy auth — no backend required.
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link to="/signup" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto" type="button">
                Create account
              </Button>
            </Link>
            <Link to="/login" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto" type="button">
                Login
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 text-xs text-white/55">
          <div>© {new Date().getFullYear()} TaskFlow</div>
          <div>Frontend demo — no backend</div>
        </div>
      </footer>
    </div>
  );
}

