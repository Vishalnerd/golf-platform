"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type SessionState = {
  email: string;
} | null;

export default function AuthNav() {
  const [sessionState, setSessionState] = useState<SessionState>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setSessionState(
        session?.user?.email ? { email: session.user.email } : null,
      );
      setLoading(false);
    };

    loadSession();

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSessionState(
          session?.user?.email ? { email: session.user.email } : null,
        );
      },
    );

    return () => {
      subscription.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    await supabase.auth.signOut();
    setLoggingOut(false);
    router.push("/login");
    router.refresh();
  };

  if (loading) {
    return <p className="text-xs text-slate-400">Checking session...</p>;
  }

  if (!sessionState) {
    return (
      <div className="flex gap-3">
        <Link
          href="/login"
          className="rounded-lg border border-white/20 px-3 py-1.5 text-sm transition hover:border-white/40"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="rounded-lg bg-emerald-400 px-3 py-1.5 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300"
        >
          Sign Up
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <p className="hidden text-xs text-slate-400 md:block">
        {sessionState.email}
      </p>
      <Link
        href="/profile"
        className="rounded-lg border border-white/20 px-3 py-1.5 text-sm transition hover:border-white/40"
      >
        Profile
      </Link>
      <button
        onClick={handleLogout}
        disabled={loggingOut}
        className="rounded-lg bg-rose-400 px-3 py-1.5 text-sm font-semibold text-slate-900 transition hover:bg-rose-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loggingOut ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
}
