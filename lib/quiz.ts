import type { RoundType, TrainingQuestion } from "./types";

const TRUE_VALUES = new Set(["true", "t"]);
const FALSE_VALUES = new Set(["false", "f"]);

export function normalizeAnswer(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function parseNumber(value: string) {
  const cleaned = value.replace(/,/g, "").match(/-?\d+(\.\d+)?/);
  return cleaned ? Number(cleaned[0]) : Number.NaN;
}

export function checkAnswer(question: Pick<TrainingQuestion, "answer" | "acceptedAnswers" | "roundType">, userAnswer: string) {
  const normalized = normalizeAnswer(userAnswer);
  const accepted = [question.answer, ...(question.acceptedAnswers ?? [])].map(normalizeAnswer);

  if (question.roundType === "TRUE_FALSE") {
    const official = normalizeAnswer(question.answer);
    if (TRUE_VALUES.has(official)) return TRUE_VALUES.has(normalized);
    if (FALSE_VALUES.has(official)) return FALSE_VALUES.has(normalized);
  }

  if (accepted.includes(normalized)) return true;

  const userNumber = parseNumber(normalized);
  const answerNumber = parseNumber(question.answer);
  if (!Number.isNaN(userNumber) && !Number.isNaN(answerNumber)) {
    const tolerance = Math.max(0.01, Math.abs(answerNumber) * 0.005);
    return Math.abs(userNumber - answerNumber) <= tolerance;
  }

  return false;
}

export function scoreAttempt(roundType: RoundType, isCorrect: boolean, seconds = 0, clueNumber = 1) {
  if (roundType === "ROUND_ONE") return isCorrect ? 3 : 0;
  if (roundType === "SPEED_RACE") {
    if (!isCorrect) return -1;
    const speedBonus = seconds <= 10 ? 2 : seconds <= 20 ? 1 : 0;
    return 3 + speedBonus;
  }
  if (roundType === "TRUE_FALSE") return isCorrect ? 2 : -1;
  if (roundType === "RIDDLE") return isCorrect ? Math.max(2, 6 - clueNumber) : 0;
  return 0;
}

export const subjects = ["MATHEMATICS", "PHYSICS", "CHEMISTRY", "BIOLOGY"] as const;
export const roundTypes = ["ROUND_ONE", "SPEED_RACE", "PROBLEM_OF_THE_DAY", "TRUE_FALSE", "RIDDLE"] as const;
export const difficulties = ["EASY", "MEDIUM", "HARD", "NSMQ_FINAL_LEVEL"] as const;

export const subjectStyles: Record<string, string> = {
  MATHEMATICS: "border-volta/30 bg-volta/10 text-volta",
  PHYSICS: "border-ink/20 bg-ink/10 text-ink",
  CHEMISTRY: "border-clay/30 bg-clay/10 text-clay",
  BIOLOGY: "border-palm/30 bg-palm/10 text-palm"
};
