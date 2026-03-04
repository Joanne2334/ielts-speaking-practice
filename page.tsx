import Link from "next/link";

const modes = [
  {
    id: "part1",
    title: "Part 1 · Warm‑up",
    description: "Short question & answer about familiar topics. Great for daily quick practice.",
  },
  {
    id: "part2",
    title: "Part 2 · Long Turn",
    description:
      "Cue card with 1 minute to prepare and 1–2 minutes to speak. Practise structured long answers.",
  },
  {
    id: "part3",
    title: "Part 3 · Discussion",
    description:
      "In‑depth discussion questions exploring ideas, reasons and implications. Train your logical development.",
  },
  {
    id: "exam",
    title: "Full Exam Simulation",
    description: "Run through Parts 1–3 in one go with an examiner-style flow.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="card p-5 md:p-6">
        <h2 className="text-xl font-semibold tracking-tight md:text-2xl">Choose how you want to practise</h2>
        <p className="mt-2 text-sm text-slate-300 md:text-base">
          Start with a single part for focused training, or run a full mock test. The examiner-style flow will guide
          you through each step just like the real IELTS speaking test.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/practice/exam" className="btn-primary">
            Start full mock test
          </Link>
          <Link href="/history" className="btn-secondary">
            View practice history
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {modes.map((mode) => (
          <Link
            key={mode.id}
            href={mode.id === "exam" ? "/practice/exam" : `/practice/${mode.id}`}
            className="card group flex flex-col justify-between p-5 transition hover:border-primary-500 hover:shadow-primary-900/40"
          >
            <div>
              <h3 className="text-lg font-semibold tracking-tight md:text-xl">{mode.title}</h3>
              <p className="mt-2 text-sm text-slate-300 md:text-base">{mode.description}</p>
            </div>
            <span className="mt-3 inline-flex items-center text-sm font-medium text-primary-300">
              Start practice
              <span className="ml-1 transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}

