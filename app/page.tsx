import Link from "next/link";
import { ArrowRight, Flame, Gauge, Trophy, type LucideIcon } from "lucide-react";

const featureCards: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: Trophy, title: "Contest discipline", text: "Five-round simulations with scoreboard and timers." },
  { Icon: Gauge, title: "Speed and accuracy", text: "Fast-answer drills reward calm pattern recognition." },
  { Icon: Flame, title: "Confidence reps", text: "Every attempt ends with shortcuts, traps, and coach notes." }
];

export default function LandingPage() {
  return (
    <main className="academic-grid">
      <section className="mx-auto grid min-h-[calc(100vh-65px)] max-w-7xl content-center gap-10 px-4 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 inline-flex rounded bg-gold px-3 py-1 text-sm font-black">Original NSMQ-style MVP</p>
          <h1 className="max-w-4xl text-5xl font-black leading-tight md:text-7xl">Train like an NSMQ finalist.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/75">
            Full contest practice, self-practice, speed race, riddles, shortcut solutions, and disciplined feedback for future champions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/practice" className="inline-flex items-center gap-2 rounded bg-ink px-5 py-3 font-bold text-white">Start Practice <ArrowRight size={18} /></Link>
            <Link href="/contest" className="rounded border border-ink/15 bg-white px-5 py-3 font-bold">Full Contest</Link>
            <Link href="/admin" className="rounded border border-ink/15 bg-white px-5 py-3 font-bold">Admin Upload</Link>
          </div>
        </div>
        <div className="grid content-end gap-4">
          {featureCards.map(({ Icon, title, text }) => (
            <div key={title} className="rounded border border-ink/10 bg-white p-5 shadow-soft">
              <Icon className="mb-4 text-clay" />
              <h2 className="font-black">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/65">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
