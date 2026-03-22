"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    setErrorMsg("");
    setLoading(true);

    if (!email || !password) {
      setErrorMsg("Please enter both email and password.");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
      return;
    }

    setLoading(false);
    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-6 py-12 text-white">
      <div className="pointer-events-none absolute -left-24 top-24 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-32 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />

      <div className="relative w-full max-w-md rounded-3xl border border-white/15 bg-slate-900/70 p-8 shadow-2xl shadow-black/40 backdrop-blur-md">
        <p className="text-sm uppercase tracking-[0.2em] text-sky-300">
          Welcome Back
        </p>
        <h2 className="mt-2 text-3xl font-semibold">Log In</h2>
        <p className="mt-2 text-sm text-slate-300">
          Continue to your dashboard and track your monthly progress.
        </p>

        {errorMsg && (
          <div className="mt-4 rounded-xl border border-rose-300/40 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
            {errorMsg}
          </div>
        )}

        <input
          className="mt-5 w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-sky-300"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="mt-3 w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-sky-300"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          disabled={loading}
          className="mt-5 w-full rounded-xl bg-sky-400 px-4 py-3 font-semibold text-slate-900 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
          onClick={handleLogin}
        >
          {loading ? "Logging in..." : "Log In"}
        </button>

        <p className="mt-4 text-center text-sm text-slate-300">
          New here?{" "}
          <Link className="text-sky-300 hover:text-sky-200" href="/signup">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
