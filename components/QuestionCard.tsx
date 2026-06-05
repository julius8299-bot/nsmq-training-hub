import { Badge } from "./Badge";
import { subjectStyles } from "@/lib/quiz";
import type { TrainingQuestion } from "@/lib/types";

export function QuestionCard({ question }: { question: TrainingQuestion }) {
  return (
    <article className="rounded border border-ink/10 bg-white p-5 shadow-soft">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge className={subjectStyles[question.subject]}>{question.subject.replace("_", " ")}</Badge>
        <Badge className="border-ink/10 bg-ink/5 text-ink">{question.roundType.replaceAll("_", " ")}</Badge>
        <Badge className="border-ink/10 bg-white text-ink/70">{question.difficulty.replaceAll("_", " ")}</Badge>
        <Badge className="border-gold/40 bg-gold/15 text-ink">{question.timeLimitSeconds}s</Badge>
      </div>
      <p className="text-lg font-bold leading-8">{question.questionText}</p>
      <p className="mt-4 text-sm text-ink/60">Pattern: {question.repeatedPattern}</p>
    </article>
  );
}
