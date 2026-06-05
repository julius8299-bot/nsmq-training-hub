import { prisma } from "./prisma";
import type { TrainingQuestion } from "./types";

export async function getQuestions(filters: Record<string, string | undefined> = {}) {
  const where: Record<string, unknown> = {};
  for (const key of ["subject", "topic", "subtopic", "roundType", "difficulty", "sourceType"] as const) {
    if (filters[key]) where[key] = filters[key]!;
  }
  if (filters.repeatedPattern) where.repeatedPattern = { contains: filters.repeatedPattern };

  const questions = await prisma.question.findMany({
    where,
    include: { riddleClues: { orderBy: { clueNumber: "asc" } } },
    orderBy: { createdAt: "desc" },
    take: filters.take ? Number(filters.take) : 80
  });

  return questions.map((q) => ({
    ...q,
    acceptedAnswers: q.acceptedAnswers as string[],
    tags: q.tags as string[]
  })) as TrainingQuestion[];
}

export async function getQuestionBankStats() {
  const [questions, attempts] = await Promise.all([prisma.question.count(), prisma.attempt.count()]);
  return { questions, attempts };
}
