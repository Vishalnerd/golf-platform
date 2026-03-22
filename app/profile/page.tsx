"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type SessionDetails = {
  email: string;
  userId: string;
  expiresAt: number | null;
  createdAt: string | null;
  lastSignInAt: string | null;
};

export default function ProfilePage() {
  const [sessionDetails, setSessionDetails] = useState<SessionDetails | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const loadProfileSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session?.user) {
        router.push("/login");
        return;
      }

      setSessionDetails({
        email: session.user.email || "N/A",
        userId: session.user.id,
        expiresAt: session.expires_at || null,
        createdAt: session.user.created_at || null,
        lastSignInAt: session.user.last_sign_in_at || null,
      });
      setLoading(false);
    };

    loadProfileSession();
  }, [router]);

  const formatDate = (value: string | null) => {
    if (!value) return "N/A";
    return new Date(value).toLocaleString();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-6 py-10 text-white">
      <div className="pointer-events-none absolute -left-20 top-16 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-24 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-3xl rounded-3xl border border-white/15 bg-slate-900/70 p-8 backdrop-blur-md">
        <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">
          Account
        </p>
        <h1 className="mt-2 text-4xl font-semibold">Profile Session</h1>
        <p className="mt-3 text-slate-300">
          View your current authenticated session and account metadata.
        </p>

        {loading ? (
          <p className="mt-6 text-slate-300">Loading session details...</p>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-400">
                Email
              </p>
              <p className="mt-1 text-lg font-semibold">
                {sessionDetails?.email}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-400">
                User ID
              </p>
              <p className="mt-1 break-all text-sm text-slate-200">
                {sessionDetails?.userId}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  Account Created
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {formatDate(sessionDetails?.createdAt || null)}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-xs uppercase tracking-widest text-slate-400">
                  Last Sign In
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  {formatDate(sessionDetails?.lastSignInAt || null)}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-300/30 bg-emerald-300/10 p-4">
              <p className="text-xs uppercase tracking-widest text-emerald-200">
                Session Expires
              </p>
              <p className="mt-1 text-sm text-emerald-100">
                {sessionDetails?.expiresAt
                  ? new Date(sessionDetails.expiresAt * 1000).toLocaleString()
                  : "N/A"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
