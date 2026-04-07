import React, { createContext, useContext, useMemo } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState.js";

const AuthContext = createContext(null);

const DUMMY_USER = {
  id: "user_1",
  name: "Marhaba User",
  email: "marhaba@example.com",
  avatarUrl: "",
  plan: "Pro",
};

export function AuthProvider({ children }) {
  const [session, setSession] = useLocalStorageState("taskflow.session", {
    user: null,
  });

  const api = useMemo(() => {
    function login({ email, password }) {
      if (!email || !password) {
        return { ok: false, message: "Email and password are required." };
      }
      if (password.length < 6) {
        return { ok: false, message: "Password must be at least 6 characters." };
      }
      setSession({ user: { ...DUMMY_USER, email } });
      return { ok: true };
    }

    function signup({ name, email, password }) {
      if (!name || name.trim().length < 2) {
        return { ok: false, message: "Please enter your name." };
      }
      if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        return { ok: false, message: "Please enter a valid email." };
      }
      if (!password || password.length < 6) {
        return { ok: false, message: "Password must be at least 6 characters." };
      }
      setSession({ user: { ...DUMMY_USER, name: name.trim(), email } });
      return { ok: true };
    }

    function logout() {
      setSession({ user: null });
    }

    function updateProfile(patch) {
      setSession((s) => ({ ...s, user: s.user ? { ...s.user, ...patch } : s.user }));
    }

    return { session, login, signup, logout, updateProfile };
  }, [session, setSession]);

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

