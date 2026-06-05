"use client";

import { useMemo, useState } from "react";
import { AnswerInput } from "./AnswerInput";
import { FeedbackPanel } from "./FeedbackPanel";
import { QuestionCard } from "./QuestionCard";
import { RoundSelector } from "./Filters";
import { Scoreboard } from "./Scoreboard";
import { Timer } from "./Timer";
import { checkAnswer, roundTypes, scoreAttempt } from "@/lib/quiz";
import type { RoundType, TrainingQuestion } from "@/lib/types";

export function ContestClient({ questions }: { questions: TrainingQuestion[] }) {
  const [teamMode, setTeamMode] = useState(false);
  const [round, setRound] = useState<RoundType>("ROUND_ONE");
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const [scores, setScores] = useState({ "Team A": 0, "Team B": 0, "Team C": 0 });
  const [activeTeam, setActiveTeam] = useState("Team A");
  const roundQuestions = useMemo(() => questions.filter((q) => q.roundType === round), [questions, round]);
  const current = roundQuestions[index % Math.max(roundQuestions.length, 1)];

  function adjust(team: string, delta: number) {
    setScores((currentScores) => ({ ...currentScores, [team]: currentScores[team] + delta }));
  }

  async function submit() {
    if (!current || feedback !== null) return;
    const isCorrect = checkAnswer(current, answer);
    const points = scoreAttempt(current.roundType, isCorrect);
    setFeedback(isCorrect);
    if (teamMode) adjust(activeTeam, points);
    await fetch("/api/attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: current.id, userAnswer: answer, isCorrect, pointsAwarded: points, mode: "FULL_CONTEST" })
    });
  }

  function next() {
    setIndex((value) => value + 1);
    setAnswer("");
    setFeedback(null);
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 rounded border border-ink/10 bg-white p-4 md:grid-cols-4">
        <RoundSelector value={round} onChange={(value) => { setRound(value as RoundType); setIndex(0); }} />
        <label className="grid gap-2 text-sm font-bold">
          Mode
          <select className="rounded border border-ink/15 px-3 py-2" value={teamMode ? "TEAM" : "SOLO"} onChange={(event) => setTeamMode(event.target.value === "TEAM")}>
            <option value="SOLO">Solo practice</option>
            <option value="TEAM">Team mode</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold">
          Active team
          <select className="rounded border border-ink/15 px-3 py-2" disabled={!teamMode} value={activeTeam} onChange={(event) => setActiveTeam(event.target.value)}>
            {Object.keys(scores).map((team) => <option key={team}>{team}</option>)}
          </select>
        </label>
        <div className="grid content-end text-sm font-bold text-ink/60">Five rounds: {roundTypes.length}</div>
      </div>
      {teamMode && <Scoreboard scores={scores} onAdjust={adjust} />}
      {current && (
        <div className="space-y-5">
          <Timer key={`${current.id}-${index}`} seconds={current.timeLimitSeconds} running={feedback === null} />
          <QuestionCard question={current} />
          <AnswerInput value={answer} onChange={setAnswer} onSubmit={submit} multiline={current.roundType === "PROBLEM_OF_THE_DAY"} />
          {feedback !== null && (
            <>
              <FeedbackPanel question={current} isCorrect={feedback} />
              <button className="rounded bg-gold px-5 py-3 font-black text-ink" onClick={next}>Next question</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
