import { CommonTrapBox, EncouragementBox, FullSolutionBox, ShortcutSolutionBox } from "./SolutionBoxes";
import type { TrainingQuestion } from "@/lib/types";

export function FeedbackPanel({ question, isCorrect }: { question: TrainingQuestion; isCorrect: boolean }) {
  return (
    <div className="space-y-3">
      <div className={`rounded border p-4 font-black ${isCorrect ? "border-palm/30 bg-palm/10 text-palm" : "border-clay/30 bg-clay/10 text-clay"}`}>
        {isCorrect ? "Correct - sharp work." : "Not bad - this is a common trap."}
        {!isCorrect && <span className="block pt-2 text-sm text-ink">Correct answer: {question.answer}</span>}
      </div>
      <ShortcutSolutionBox text={question.shortcutSolution} />
      <FullSolutionBox text={question.fullSolution} />
      <CommonTrapBox text={question.commonTrap} />
      <EncouragementBox text={question.encouragement} />
    </div>
  );
}
