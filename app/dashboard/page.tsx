"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [scores, setScores] = useState<any[]>([]);
  const [winnings, setWinnings] = useState<any[]>([]);
  const [newScore, setNewScore] = useState("");

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      setUser(data.user);
      fetchScores(data.user.id);
      fetchWinnings(data.user.id);
    }
  };

  const fetchScores = async (userId: string) => {
    const { data } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", userId)
      .order("played_at", { ascending: false });

    setScores(data || []);
  };

  const fetchWinnings = async (userId: string) => {
    const { data } = await supabase
      .from("winners")
      .select("*")
      .eq("user_id", userId);

    setWinnings(data || []);
  };

  const getAmount = (type: string) => {
    if (type === "5-match") return "₹50,000";
    if (type === "4-match") return "₹10,000";
    if (type === "3-match") return "₹2,000";
    return "TBD";
  };

  const addScore = async () => {
    if (!newScore) return;

    const scoreNum = parseInt(newScore);

    const { data: existing } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", user.id)
      .order("played_at", { ascending: true });

    if ((existing || []).length >= 5) {
      await supabase
        .from("scores")
        .delete()
        .eq("id", (existing || [])[0].id);
    }

    await supabase.from("scores").insert({
      user_id: user.id,
      score: scoreNum,
      played_at: new Date(),
    });

    setNewScore("");
    fetchScores(user.id);
  };

  const activateSubscription = async () => {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      alert("User not found!");
      return;
    }

    await supabase
      .from("profiles")
      .update({
        subscription_status: "active",
        plan: "monthly",
      })
      .eq("id", data.user.id);

    alert("Subscription Activated!");
  };
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-6 py-10 text-white">
      <div className="pointer-events-none absolute -left-20 top-16 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-24 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-md">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">
            Performance Center
          </p>
          <h1 className="mt-2 text-4xl font-semibold md:text-5xl">Dashboard</h1>
          <p className="mt-3 text-slate-300">
            Welcome{user?.email ? `, ${user.email}` : ""}. Track your rounds,
            monitor draw eligibility, and review payout status.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-300">
                Scores Logged
              </p>
              <p className="mt-2 text-3xl font-semibold text-emerald-300">
                {scores.length}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-300">
                Winnings
              </p>
              <p className="mt-2 text-3xl font-semibold text-sky-300">
                {winnings.length}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-300">
                Plan Status
              </p>
              <button
                onClick={activateSubscription}
                className="mt-3 rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300"
              >
                Activate Subscription
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl border border-white/15 bg-slate-900/70 p-6">
            <h2 className="text-2xl font-semibold">Add New Score</h2>
            <p className="mt-2 text-sm text-slate-300">
              Enter a score between 1 and 45 to keep your latest five rounds in
              rotation.
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input
                className="flex-1 rounded-xl border border-white/20 bg-slate-950 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-emerald-300"
                placeholder="Enter score (1-45)"
                value={newScore}
                onChange={(e) => setNewScore(e.target.value)}
              />
              <button
                onClick={addScore}
                className="rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-slate-900 transition hover:scale-[1.02] hover:bg-emerald-300"
              >
                Add Score
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-white/15 bg-slate-900/70 p-6">
            <h2 className="text-2xl font-semibold">Your Last 5 Scores</h2>
            <div className="mt-4 space-y-3">
              {scores.length === 0 && (
                <p className="text-slate-300">
                  No scores yet. Add your first round.
                </p>
              )}
              {scores.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3"
                >
                  <p className="text-lg font-semibold text-emerald-300">
                    {s.score}
                  </p>
                  <p className="text-sm text-slate-300">
                    {new Date(s.played_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-white/15 bg-slate-900/70 p-6">
          <h2 className="text-2xl font-semibold">Your Winnings</h2>

          {winnings.length === 0 && (
            <p className="mt-4 text-slate-300">No winnings yet.</p>
          )}

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {winnings.map((w) => (
              <div
                key={w.id}
                className="rounded-xl border border-white/10 bg-slate-950/80 p-4"
              >
                <p className="text-sm uppercase tracking-wider text-slate-400">
                  Match Type
                </p>
                <p className="mt-1 text-lg font-semibold">{w.match_type}</p>

                <p className="mt-4 text-sm uppercase tracking-wider text-slate-400">
                  Status
                </p>
                <p className="mt-1 inline-block rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1 text-sm text-emerald-200">
                  {w.payout_status}
                </p>

                <p className="mt-4 text-sm uppercase tracking-wider text-slate-400">
                  Amount
                </p>
                <p className="mt-1 text-2xl font-semibold text-amber-300">
                  {getAmount(w.match_type)}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
