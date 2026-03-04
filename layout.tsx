import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "IELTS Speaking Studio",
  description: "Practice IELTS Speaking Parts 1–3 with simulated exams and AI feedback.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50">
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-6 md:py-10">
          <header className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                IELTS Speaking Studio
              </h1>
              <p className="text-sm text-slate-400 md:text-base">
                Simulated IELTS speaking practice with structured feedback.
              </p>
            </div>
          </header>
          <main className="flex-1 pb-8">{children}</main>
          <footer className="mt-4 border-t border-slate-800 pt-4 text-xs text-slate-500">
            <p>
              This tool is for practice only and is not affiliated with or endorsed by IELTS. Scores are
              approximate and for self-study.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
