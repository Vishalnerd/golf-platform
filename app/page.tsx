import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-32 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-xl -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />

      <section className="relative mx-auto max-w-6xl px-6 pb-20 pt-20">
        <div className="animate-[fadeIn_0.8s_ease-out] rounded-full border border-white/20 bg-white/5 px-4 py-1 text-sm tracking-[0.22em] text-emerald-200 w-fit">
          GOLF IMPACT PLATFORM
        </div>

        <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-tight md:text-7xl">
          Play Better.
          <span className="block text-emerald-300">Win Bigger.</span>
          <span className="block">Fund Real Change.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 md:text-xl">
          A premium golf competition experience where every round can unlock
          rewards while powering transparent charity impact.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/signup"
            className="rounded-xl bg-emerald-400 px-7 py-3 font-semibold text-slate-950 transition hover:scale-105 hover:bg-emerald-300"
          >
            Start Your Journey
          </Link>
          <Link
            href="/dashboard"
            className="rounded-xl border border-white/30 bg-white/5 px-7 py-3 font-semibold transition hover:border-white/50 hover:bg-white/10"
          >
            View Dashboard
          </Link>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
            <p className="text-3xl font-semibold text-emerald-300">5</p>
            <p className="mt-1 text-sm uppercase tracking-widest text-slate-300">
              Scores Tracked
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
            <p className="text-3xl font-semibold text-sky-300">Monthly</p>
            <p className="mt-1 text-sm uppercase tracking-widest text-slate-300">
              Draw Cycle
            </p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
            <p className="text-3xl font-semibold text-amber-300">40%</p>
            <p className="mt-1 text-sm uppercase tracking-widest text-slate-300">
              Top Prize Share
            </p>
          </div>
        </div>
      </section>

      <section className="relative mx-auto grid max-w-6xl gap-6 px-6 pb-12 md:grid-cols-3">
        <article className="rounded-2xl border border-white/15 bg-slate-900/70 p-6 shadow-2xl shadow-black/30">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">
            Step 1
          </p>
          <h2 className="mt-3 text-2xl font-semibold">Subscribe</h2>
          <p className="mt-3 text-slate-300">
            Activate your membership to unlock score tracking, monthly contests,
            and charity-linked gameplay.
          </p>
        </article>

        <article className="rounded-2xl border border-white/15 bg-slate-900/70 p-6 shadow-2xl shadow-black/30">
          <p className="text-sm uppercase tracking-[0.2em] text-sky-300">
            Step 2
          </p>
          <h2 className="mt-3 text-2xl font-semibold">Enter Scores</h2>
          <p className="mt-3 text-slate-300">
            Log your latest rounds, keep your profile competitive, and qualify
            for the winner pool automatically.
          </p>
        </article>

        <article className="rounded-2xl border border-white/15 bg-slate-900/70 p-6 shadow-2xl shadow-black/30">
          <p className="text-sm uppercase tracking-[0.2em] text-amber-300">
            Step 3
          </p>
          <h2 className="mt-3 text-2xl font-semibold">Win and Give</h2>
          <p className="mt-3 text-slate-300">
            Earn payouts from draw performance while your participation helps
            fund verified social initiatives.
          </p>
        </article>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-8 text-center">
        <div className="rounded-3xl border border-white/15 bg-linear-to-r from-emerald-500/20 via-sky-500/20 to-amber-500/20 p-10 backdrop-blur-sm">
          <h2 className="text-3xl font-semibold md:text-4xl">
            Build your game. Build your impact.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-200">
            Join players and sponsors who want a high-performance competition
            platform with measurable charitable outcomes.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/signup"
              className="rounded-xl bg-white px-8 py-3 font-semibold text-slate-900 transition hover:scale-105"
            >
              Join Now
            </Link>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-6 rounded-3xl border border-white/10 bg-slate-900/60 p-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <p className="text-sm uppercase tracking-[0.22em] text-slate-400">
              Why Recruiters Notice This Build
            </p>
            <h3 className="mt-3 text-3xl font-semibold leading-tight">
              Real full-stack flow with measurable outcome loops.
            </h3>
            <p className="mt-4 max-w-2xl text-slate-300">
              Authentication, data capture, draw computation, winners
              persistence, and payout visibility are connected into one coherent
              product journey.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
              Delivery Stack
            </p>
            <ul className="mt-4 space-y-2 text-slate-200">
              <li>Next.js App Router</li>
              <li>Supabase Auth + DB</li>
              <li>Tailwind v4 UI system</li>
              <li>Data-driven dashboard</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
