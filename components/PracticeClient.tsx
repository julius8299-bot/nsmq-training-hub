"use client";

import { useMemo, useState } from "react";
import { AnswerInput } from "./AnswerInput";
import { DifficultyFilter, RoundSelector, SubjectFilter, TopicFilter } from "./Filters";
import { FeedbackPanel } from "./FeedbackPanel";
import { QuestionCard } from "./QuestionCard";
import { Timer } from "./Timer";
import { checkAnswer, scoreAttempt } from "@/lib/quiz";
import type { RoundType, TrainingQuestion } from "@/lib/types";

export function PracticeClient({
  questions,
  mode = "SELF_PRACTICE",
  fixedRound
}: {
  questions: TrainingQuestion[];
  mode?: string;
  fixedRound?: RoundType;
}) {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [roundType, setRoundType] = useState(fixedRound ?? "");
  const [difficulty, setDifficulty] = useState("");
  const [count, setCount] = useState(10);
  const [timeMode, setTimeMode] = useState(0);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const [startedAt, setStartedAt] = useState(Date.now());

  const filtered = useMemo(
    () =>
      questions
        .filter((q) => !subject || q.subject === subject)
        .filter((q) => !topic || q.topic.toLowerCase().includes(topic.toLowerCase()))
        .filter((q) => !roundType || q.roundType === roundType)
        .filter((q) => !difficulty || q.difficulty === difficulty)
        .slice(0, count),
    [questions, subject, topic, roundType, difficulty, count]
  );

  const current = filtered[index % Math.max(filtered.length, 1)];

  async function submit() {
    if (!current || feedback !== null) return;
    const seconds = Math.round((Date.now() - startedAt) / 1000);
    const isCorrect = checkAnswer(current, answer);
    setFeedback(isCorrect);
    await fetch("/api/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: current.id,
        userAnswer: answer,
        isCorrect,
        timeTakenSeconds: seconds,
        pointsAwarded: scoreAttempt(current.roundType, isCorrect, seconds),
        mode
      })
    });
  }

  function next() {
    setIndex((value) => value + 1);
    setAnswer("");
    setFeedback(null);
    setStartedAt(Date.now());
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="h-fit rounded border border-ink/10 bg-white p-4 shadow-soft">
        <div className="grid gap-4">
          <SubjectFilter value={subject} onChange={setSubject} />
          <TopicFilter value={topic} onChange={setTopic} />
          {!fixedRound && <RoundSelector value={roundType} onChange={setRoundType} />}
          <DifficultyFilter value={difficulty} onChange={setDifficulty} />
          <label className="grid gap-2 text-sm font-bold">
            Number of questions
            <input className="rounded border border-ink/15 px-3 py-2" type="number" min={1} max={50} value={count} onChange={(event) => setCount(Number(event.target.value))} />
          </label>
          <label className="grid gap-2 text-sm font-bold">
            Time mode
            <select className="rounded border border-ink/15 px-3 py-2" value={timeMode} onChange={(event) => setTimeMode(Number(event.target.value))}>
              <option value={0}>Untimed</option>
              <option value={10}>10 sec</option>
              <option value={30}>30 sec</option>
              <option value={60}>60 sec</option>
            </select>
          </label>
        </div>
      </aside>
      <main className="space-y-5">
        {current ? (
          <>
            {timeMode > 0 && feedback === null && <Timer key={`${current.id}-${index}`} seconds={timeMode} onExpire={submit} />}
            <QuestionCard question={current} />
            <AnswerInput value={answer} onChange={setAnswer} onSubmit={submit} multiline={current.roundType === "PROBLEM_OF_THE_DAY"} />
            {feedback !== null && (
              <>
                <FeedbackPanel question={current} isCorrect={feedback} />
                <button className="rounded bg-gold px-5 py-3 font-black text-ink" onClick={next}>
                  Next question
                </button>
              </>
            )}
          </>
        ) : (
          <div className="rounded border border-ink/10 bg-white p-8 text-center font-bold">No questions match those filters yet.</div>
        )}
      </main>
    </div>
  );
}
