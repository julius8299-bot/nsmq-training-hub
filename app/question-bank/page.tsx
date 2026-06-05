import { Badge } from "@/components/Badge";
import { getQuestions } from "@/lib/data";
import { subjectStyles } from "@/lib/quiz";

export default async function QuestionBankPage({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const questions = await getQuestions(searchParams);
  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <h1 className="text-3xl font-black">Question Bank</h1>
      <form className="grid gap-3 rounded border border-ink/10 bg-white p-4 md:grid-cols-4">
        {["subject", "topic", "subtopic", "roundType", "difficulty", "sourceType", "repeatedPattern"].map((field) => (
          <input key={field} name={field} placeholder={field} className="rounded border border-ink/15 px-3 py-2" />
        ))}
        <button className="rounded bg-ink px-4 py-2 font-bold text-white">Search</button>
      </form>
      <div className="grid gap-4">
        {questions.map((q) => (
          <article key={q.id} className="rounded border border-ink/10 bg-white p-5">
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge className={subjectStyles[q.subject]}>{q.subject}</Badge>
              <Badge className="border-ink/10 bg-ink/5">{q.roundType.replaceAll("_", " ")}</Badge>
              <Badge className="border-gold/40 bg-gold/15">{q.sourceType} / {q.permissionStatus}</Badge>
            </div>
            <h2 className="font-black">{q.questionText}</h2>
            <p className="mt-3 text-sm"><b>Answer:</b> {q.answer}</p>
            <p className="mt-2 text-sm"><b>Shortcut:</b> {q.shortcutSolution}</p>
            <p className="mt-2 text-sm"><b>Full solution:</b> {q.fullSolution}</p>
            <p className="mt-2 text-sm"><b>Tags:</b> {q.tags.join(", ")}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
