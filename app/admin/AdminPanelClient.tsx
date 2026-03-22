"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function AdminPanelClient() {
  const [isDrawing, setIsDrawing] = useState(false);
  const [isAddingCharity, setIsAddingCharity] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [lastDrawNumbers, setLastDrawNumbers] = useState<number[]>([]);
  const [statusMessage, setStatusMessage] = useState("Ready");
  const router = useRouter();

  const runDraw = async () => {
    setIsDrawing(true);
    setStatusMessage("Running monthly draw...");

    const numbers = Array.from(
      { length: 5 },
      () => Math.floor(Math.random() * 45) + 1,
    );

    const { data: drawData } = await supabase
      .from("draws")
      .insert({
        numbers,
        month: new Date().toLocaleString("default", { month: "long" }),
      })
      .select()
      .single();

    if (!drawData) {
      setStatusMessage("Draw failed. Please retry.");
      setIsDrawing(false);
      return;
    }

    const drawId = drawData.id;
    const { data: users } = await supabase.from("profiles").select("id");

    if (!users) {
      setStatusMessage("No users found.");
      setIsDrawing(false);
      return;
    }

    let winnersCount = 0;

    for (const user of users) {
      const { data: scores } = await supabase
        .from("scores")
        .select("score")
        .eq("user_id", user.id);

      if (!scores) continue;

      const userScores = scores.map((s) => s.score);
      const matches = userScores.filter((s) => numbers.includes(s)).length;

      let matchType = null;
      if (matches === 5) matchType = "5-match";
      else if (matches === 4) matchType = "4-match";
      else if (matches === 3) matchType = "3-match";

      if (matchType) {
        await supabase.from("winners").insert({
          user_id: user.id,
          draw_id: drawId,
          match_type: matchType,
        });
        winnersCount += 1;
      }
    }

    setLastDrawNumbers(numbers.sort((a, b) => a - b));
    setStatusMessage(`Draw completed. Winners identified: ${winnersCount}.`);
    setIsDrawing(false);
  };

  const addCharity = async () => {
    setIsAddingCharity(true);

    await supabase.from("charities").insert({
      name: "Sample Charity",
      description: "Helping people in need",
    });

    setStatusMessage("Sample charity added successfully.");
    setIsAddingCharity(false);
  };

  const logoutAdmin = async () => {
    setIsLoggingOut(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-6 py-10 text-white">
      <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <header className="rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">
                Admin Operations
              </p>
              <h1 className="mt-2 text-4xl font-semibold md:text-5xl">
                Admin Panel
              </h1>
              <p className="mt-3 max-w-3xl text-slate-300">
                Trigger monthly draw logic, insert charities, and monitor action
                status from one premium control surface.
              </p>
            </div>

            <button
              onClick={logoutAdmin}
              disabled={isLoggingOut}
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoggingOut ? "Logging out..." : "Log out"}
            </button>
          </div>

          <div className="mt-6 inline-flex rounded-xl border border-emerald-300/40 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-100">
            Status: {statusMessage}
          </div>
        </header>

        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-white/15 bg-slate-900/70 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Draw Engine
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Run Monthly Draw</h2>
            <p className="mt-3 text-slate-300">
              Generate five random winning numbers, create a draw record, and
              compute winners by match type.
            </p>

            <button
              onClick={runDraw}
              disabled={isDrawing}
              className="mt-6 rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-slate-900 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isDrawing ? "Running Draw..." : "Run Draw"}
            </button>
          </article>

          <article className="rounded-2xl border border-white/15 bg-slate-900/70 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Charity Pipeline
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Add Charity</h2>
            <p className="mt-3 text-slate-300">
              Insert a sample charity quickly for testing contribution and donor
              visibility flows.
            </p>

            <button
              onClick={addCharity}
              disabled={isAddingCharity}
              className="mt-6 rounded-xl bg-sky-400 px-5 py-3 font-semibold text-slate-900 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isAddingCharity ? "Adding Charity..." : "Add Charity"}
            </button>
          </article>
        </section>

        <section className="mt-8 rounded-2xl border border-white/15 bg-slate-900/70 p-6">
          <h2 className="text-2xl font-semibold">Latest Draw Snapshot</h2>
          {lastDrawNumbers.length === 0 ? (
            <p className="mt-4 text-slate-300">
              No draw executed in this session.
            </p>
          ) : (
            <div className="mt-4 flex flex-wrap gap-3">
              {lastDrawNumbers.map((value) => (
                <div
                  key={value}
                  className="rounded-lg border border-amber-300/40 bg-amber-300/10 px-4 py-2 text-lg font-semibold text-amber-200"
                >
                  {value}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
