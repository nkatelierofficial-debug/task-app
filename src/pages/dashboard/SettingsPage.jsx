import React from "react";
import { useTheme } from "../../contexts/ThemeContext.jsx";
import { Button } from "../../components/ui/Button.jsx";

export default function SettingsPage() {
  const { mode, toggle } = useTheme();

  return (
    <div className="grid gap-4">
      <div className="glass rounded-3xl p-6">
        <div className="text-sm font-semibold text-white/70">Settings</div>
        <div className="mt-1 text-2xl font-extrabold tracking-tight text-white">Preferences</div>
        <div className="mt-2 text-sm text-white/65">These settings are stored locally in your browser.</div>
      </div>

      <div className="glass rounded-3xl p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-white">Theme</div>
            <div className="mt-1 text-sm text-white/65">
              Current: <span className="font-semibold text-white">{mode}</span>
            </div>
          </div>
          <Button variant="secondary" onClick={toggle} type="button">
            Toggle {mode === "dark" ? "light" : "dark"}
          </Button>
        </div>
      </div>
    </div>
  );
}

