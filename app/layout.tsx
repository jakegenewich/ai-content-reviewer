import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boostly — AI Content Reviewer",
  description: "Instant AI feedback on your posts + a personal content strategy.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-100 antialiased">
        <div className="mx-auto max-w-7xl px-4">
          {/* NAVBAR */}
          <nav className="flex items-center justify-between py-5">
            <a href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
              <span className="text-lg font-semibold">Boostly AI</span>
            </a>
            <div className="hidden gap-6 md:flex">
              <a href="/analyze" className="hover:text-white/80">Analyze</a>
              <a href="/strategy" className="hover:text-white/80">Strategy</a>
              <a href="/pricing" className="hover:text-white/80">Pricing</a>
              <a href="/about" className="hover:text-white/80">About</a>
            </div>
            <div className="flex items-center gap-3">
              <a href="/analyze" className="rounded-xl border border-white/15 px-4 py-2 text-sm hover:bg-white/5">
                Try it free
              </a>
              <a href="/pricing" className="rounded-xl bg-white text-neutral-900 px-4 py-2 text-sm font-medium hover:bg-white/90">
                Get Pro
              </a>
            </div>
          </nav>

          {/* MAIN CONTENT */}
          <main>{children}</main>

          {/* FOOTER */}
          <footer className="border-t border-white/10 py-10 mt-16 text-sm text-white/60">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <p>© {new Date().getFullYear()} Boostly AI. Built by a UW–Madison student.</p>
              <div className="flex gap-4">
                <a href="/privacy" className="hover:text-white/80">Privacy</a>
                <a href="/terms" className="hover:text-white/80">Terms</a>
                <a href="https://github.com" className="hover:text-white/80">GitHub</a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

