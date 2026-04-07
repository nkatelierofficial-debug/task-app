import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "./AuthShell.jsx";
import { Input } from "../components/ui/Input.jsx";
import { Button } from "../components/ui/Button.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import { useToast } from "../contexts/ToastContext.jsx";
import { Spinner } from "../components/ui/Spinner.jsx";

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const nav = useNavigate();

  const [email, setEmail] = useState("marhaba@example.com");
  const [password, setPassword] = useState("password");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canSubmit = useMemo(() => /^\S+@\S+\.\S+$/.test(email) && password.length >= 6 && !loading, [
    email,
    password,
    loading,
  ]);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    await new Promise((r) => window.setTimeout(r, 650));
    const res = login({ email: email.trim(), password });
    setLoading(false);

    if (!res.ok) {
      setError(res.message);
      return;
    }

    toast.push({ title: "Welcome back", message: "You’re signed in.", variant: "success" });
    nav("/app");
  }

  return (
    <AuthShell title="Login" subtitle="Sign in to your workspace to manage tasks.">
      <form className="grid gap-3" onSubmit={onSubmit}>
        <div className="grid gap-1.5">
          <div className="text-xs font-semibold text-white/70">Email</div>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
        </div>

        <div className="grid gap-1.5">
          <div className="text-xs font-semibold text-white/70">Password</div>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
          />
        </div>

        {error ? (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-sm text-rose-100">
            {error}
          </div>
        ) : null}

        <Button type="submit" disabled={!canSubmit} className="mt-1">
          {loading ? (
            <>
              <Spinner className="h-4 w-4 border-slate-950/20 border-t-slate-950/80" />
              Logging in…
            </>
          ) : (
            "Login"
          )}
        </Button>

        <div className="mt-2 text-sm text-white/65">
          Don’t have an account?{" "}
          <Link to="/signup" className="font-semibold text-white hover:underline">
            Sign up
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}

