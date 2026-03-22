"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Charity() {
  const [charities, setCharities] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");
  const [selectingId, setSelectingId] = useState<string | null>(null);

  useEffect(() => {
    initializePage();
  }, []);

  const initializePage = async () => {
    setLoading(true);
    await Promise.all([fetchCharities(), getUser()]);
    setLoading(false);
  };

  const getUser = async () => {
    const { data } = await supabase.auth.getUser();
    setUser(data.user);
  };

  const fetchCharities = async () => {
    const { data } = await supabase.from("charities").select("*");
    setCharities(data || []);
  };

  const selectCharity = async (charityId: string) => {
    if (!user?.id) {
      setStatusMessage("Please log in to select a charity.");
      return;
    }

    setSelectingId(charityId);
    setStatusMessage("");

    await supabase.from("user_charity").insert({
      user_id: user.id,
      charity_id: charityId,
      percentage: 10,
    });

    setStatusMessage("Charity selected successfully.");
    setSelectingId(null);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-6 py-10 text-white">
      <div className="pointer-events-none absolute -left-24 top-20 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-32 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <header className="rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-md">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">
            Contribution Preferences
          </p>
          <h1 className="mt-2 text-4xl font-semibold md:text-5xl">
            Select Charity
          </h1>
          <p className="mt-3 max-w-3xl text-slate-300">
            Choose where a portion of your platform participation supports
            social impact. Current selection amount is set to 10%.
          </p>

          {statusMessage && (
            <div className="mt-5 inline-flex rounded-xl border border-emerald-300/40 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-100">
              {statusMessage}
            </div>
          )}
        </header>

        {loading ? (
          <div className="mt-8 rounded-2xl border border-white/15 bg-slate-900/70 p-6 text-slate-300">
            Loading charities...
          </div>
        ) : (
          <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {charities.length === 0 && (
              <div className="rounded-2xl border border-white/15 bg-slate-900/70 p-6 text-slate-300 md:col-span-2 lg:col-span-3">
                No charities available yet.
              </div>
            )}

            {charities.map((c) => (
              <article
                key={c.id}
                className="rounded-2xl border border-white/15 bg-slate-900/70 p-6 shadow-xl shadow-black/20"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Verified Partner
                </p>
                <h2 className="mt-2 text-2xl font-semibold">{c.name}</h2>
                <p className="mt-3 min-h-16 text-slate-300">{c.description}</p>

                <div className="mt-5 flex items-center justify-between">
                  <span className="rounded-full border border-sky-300/30 bg-sky-300/10 px-3 py-1 text-xs uppercase tracking-wider text-sky-200">
                    10% Allocation
                  </span>
                  <button
                    onClick={() => selectCharity(c.id)}
                    disabled={selectingId === c.id}
                    className="rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {selectingId === c.id ? "Selecting..." : "Select"}
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
