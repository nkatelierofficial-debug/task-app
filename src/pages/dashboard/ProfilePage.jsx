import React, { useMemo, useState } from "react";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { useToast } from "../../contexts/ToastContext.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Input } from "../../components/ui/Input.jsx";

export default function ProfilePage() {
  const { session, updateProfile } = useAuth();
  const toast = useToast();

  const [name, setName] = useState(session.user?.name || "");
  const [email, setEmail] = useState(session.user?.email || "");
  const [avatarUrl, setAvatarUrl] = useState(session.user?.avatarUrl || "");
  const [error, setError] = useState("");

  const initials = useMemo(() => {
    const n = name || "User";
    return n
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p.charAt(0).toUpperCase())
      .join("");
  }, [name]);

  function onSave() {
    setError("");
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email.");
      return;
    }
    updateProfile({ name: name.trim(), email: email.trim(), avatarUrl: avatarUrl.trim() });
    toast.push({ title: "Profile updated", message: "Changes saved locally.", variant: "success" });
  }

  return (
    <div className="grid gap-4">
      <div className="glass rounded-3xl p-6">
        <div className="text-sm font-semibold text-white/70">Profile</div>
        <div className="mt-1 text-2xl font-extrabold tracking-tight text-white">Your account</div>
        <div className="mt-2 text-sm text-white/65">Frontend-only editable profile UI.</div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="glass rounded-3xl p-6">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-xl font-extrabold text-white">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="truncate text-base font-semibold text-white">{session.user?.name}</div>
              <div className="truncate text-sm text-white/60">{session.user?.email}</div>
              <div className="mt-2 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">
                Plan: {session.user?.plan}
              </div>
            </div>
          </div>
        </div>

        <div className="glass rounded-3xl p-6">
          <div className="text-sm font-semibold text-white">Edit profile</div>
          <div className="mt-4 grid gap-3">
            <div className="grid gap-1.5">
              <div className="text-xs font-semibold text-white/70">Name</div>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <div className="text-xs font-semibold text-white/70">Email</div>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <div className="text-xs font-semibold text-white/70">Avatar URL (optional)</div>
              <Input value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} placeholder="https://…" />
            </div>

            {error ? (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-sm text-rose-100">
                {error}
              </div>
            ) : null}

            <div className="mt-1 flex justify-end">
              <Button onClick={onSave} type="button">
                Save changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

