"use client";

import { useState } from "react";
import { AnswerInput } from "./AnswerInput";
import { FeedbackPanel } from "./FeedbackPanel";
import { QuestionCard } from "./QuestionCard";
import { RiddleClueBox } from "./RiddleClueBox";
import { checkAnswer, scoreAttempt } from "@/lib/quiz";
import type { TrainingQuestion } from "@/lib/types";

export function RiddlesClient({ questions }: { questions: TrainingQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [clue, setClue] = useState(1);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const current = questions[index % Math.max(questions.length, 1)];

  async function submit() {
    if (!current || feedback !== null) return;
    const isCorrect = checkAnswer(current, answer);
    setFeedback(isCorrect);
    await fetch("/api/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: current.id, userAnswer: answer, isCorrect, pointsAwarded: scoreAttempt("RIDDLE", isCorrect, 0, clue), mode: "RIDDLE" })
    });
  }

  function next() {
    setIndex((value) => value + 1);
    setClue(1);
    setAnswer("");
    setFeedback(null);
  }

  if (!current) return <div className="rounded border border-ink/10 bg-white p-8">No riddles seeded yet.</div>;

  return (
    <div className="space-y-5">
      <QuestionCard question={current} />
      <div className="grid gap-3 md:grid-cols-2">
        {(current.riddleClues ?? []).map((item) => <RiddleClueBox key={item.clueNumber} clue={item} revealed={item.clueNumber <= clue} />)}
      </div>
      {clue < 4 && feedback === null && <button className="rounded border border-ink/15 bg-white px-4 py-2 font-bold" onClick={() => setClue((value) => value + 1)}>Reveal next clue</button>}
      <AnswerInput value={answer} onChange={setAnswer} onSubmit={submit} />
      {feedback !== null && (
        <>
          <FeedbackPanel question={current} isCorrect={feedback} />
          <button className="rounded bg-gold px-5 py-3 font-black text-ink" onClick={next}>Next riddle</button>
        </>
      )}
    </div>
  );
}
