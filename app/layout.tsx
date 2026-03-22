import "./globals.css";
import Link from "next/link";
import { Manrope, Sora } from "next/font/google";
import AuthNav from "@/app/components/AuthNav";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata = {
  title: "Play. Win. Give.",
  description: "Golf Charity Subscription Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${sora.variable} ${manrope.variable} bg-slate-950 font-[var(--font-body)] text-white`}
      >
        {/* Navbar */}
        <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-slate-950/80 p-4 backdrop-blur-md">
          <h1 className="font-[var(--font-display)] text-lg font-semibold tracking-wide text-emerald-300">
            Digital Heroes
          </h1>

          <div className="flex items-center gap-4 text-sm text-slate-200">
            <Link className="transition hover:text-emerald-300" href="/">
              Home
            </Link>
            <Link
              className="transition hover:text-emerald-300"
              href="/dashboard"
            >
              Dashboard
            </Link>
            <Link className="transition hover:text-emerald-300" href="/charity">
              Charity
            </Link>
            <Link className="transition hover:text-emerald-300" href="/admin">
              Admin
            </Link>
            <AuthNav />
          </div>
        </nav>

        {/* Main Content */}
        <main>{children}</main>

        {/* Footer */}
        <footer className="mt-10 border-t border-white/10 p-4 text-center text-slate-300">
          <p>© 2026 Digital Heroes • Built by You 🚀</p>
        </footer>
      </body>
    </html>
  );
}
