import { ProgressSummaryCard } from "@/components/ProgressSummaryCard";
import { getQuestions, getQuestionBankStats } from "@/lib/data";
import { subjectStyles } from "@/lib/quiz";

export default async function DashboardPage() {
  const [stats, questions] = await Promise.all([getQuestionBankStats(), getQuestions({ take: "60" })]);
  const potd = questions.find((q) => q.roundType === "PROBLEM_OF_THE_DAY");
  const subjects = ["MATHEMATICS", "PHYSICS", "CHEMISTRY", "BIOLOGY"];
  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-3xl font-black">Dashboard</h1>
        <p className="mt-2 text-ink/65">Track accuracy, streaks, attempts, strongest patterns, and weak areas.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        <ProgressSummaryCard label="Accuracy" value={stats.attempts ? "Review" : "0%"} detail="Updates after attempts are saved." />
        <ProgressSummaryCard label="Streak" value="0" detail="Build this through daily correct answers." />
        <ProgressSummaryCard label="Questions attempted" value={String(stats.attempts)} detail={`${stats.questions} questions in the bank.`} />
        <ProgressSummaryCard label="Weakest topic" value="Pending" detail="Appears after more attempts." />
      </div>
      <section className="grid gap-4 md:grid-cols-4">
        {subjects.map((subject) => (
          <div key={subject} className={`rounded border p-5 ${subjectStyles[subject]}`}>
            <h2 className="font-black">{subject.replace("_", " ")}</h2>
            <p className="mt-3 text-sm">Accuracy: 0%</p>
            <div className="mt-3 h-2 rounded bg-white/70"><div className="h-2 w-1/12 rounded bg-current" /></div>
          </div>
        ))}
      </section>
      {potd && (
        <section className="rounded border border-gold/40 bg-gold/15 p-6">
          <h2 className="text-xl font-black">Problem of the Day</h2>
          <p className="mt-3 max-w-3xl leading-7">{potd.questionText}</p>
        </section>
      )}
    </main>
  );
}
