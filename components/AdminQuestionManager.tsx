"use client";

import { Edit, Trash2 } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";
import type { TrainingQuestion } from "@/lib/types";

export function AdminQuestionManager({ initialQuestions }: { initialQuestions: TrainingQuestion[] }) {
  const [questions, setQuestions] = useState(initialQuestions);
  const [editingId, setEditingId] = useState<string | null>(null);

  async function remove(id: string) {
    const res = await fetch(`/api/questions/${id}`, { method: "DELETE" });
    if (res.ok) setQuestions((current) => current.filter((q) => q.id !== id));
  }

  async function save(event: FormEvent<HTMLFormElement>, question: TrainingQuestion) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      questionText: String(form.get("questionText")),
      answer: String(form.get("answer")),
      acceptedAnswers: String(form.get("acceptedAnswers")).split("|").map((item) => item.trim()).filter(Boolean),
      shortcutSolution: String(form.get("shortcutSolution")),
      fullSolution: String(form.get("fullSolution")),
      commonTrap: String(form.get("commonTrap")),
      encouragement: String(form.get("encouragement")),
      repeatedPattern: String(form.get("repeatedPattern")),
      patternFamily: question.patternFamily,
      sourceType: question.sourceType,
      sourceName: question.sourceName,
      sourceUrl: question.sourceUrl,
      sourceYear: question.sourceYear,
      contestStage: question.contestStage,
      videoTimestamp: question.videoTimestamp,
      permissionStatus: question.permissionStatus,
      tags: question.tags
    };
    const res = await fetch(`/api/questions/${question.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const updated = await res.json();
      setQuestions((current) => current.map((item) => (item.id === question.id ? { ...item, ...updated } : item)));
      setEditingId(null);
    }
  }

  return (
    <div className="space-y-3">
      {questions.slice(0, 12).map((question) => (
        <article key={question.id} className="rounded border border-ink/10 bg-white p-4">
          {editingId === question.id ? (
            <form onSubmit={(event) => save(event, question)} className="grid gap-2">
              <textarea name="questionText" defaultValue={question.questionText} className="rounded border border-ink/15 px-3 py-2" />
              <input name="answer" defaultValue={question.answer} className="rounded border border-ink/15 px-3 py-2" />
              <input name="acceptedAnswers" defaultValue={question.acceptedAnswers.join("|")} className="rounded border border-ink/15 px-3 py-2" />
              <textarea name="shortcutSolution" defaultValue={question.shortcutSolution} className="rounded border border-ink/15 px-3 py-2" />
              <textarea name="fullSolution" defaultValue={question.fullSolution} className="rounded border border-ink/15 px-3 py-2" />
              <textarea name="commonTrap" defaultValue={question.commonTrap} className="rounded border border-ink/15 px-3 py-2" />
              <input name="encouragement" defaultValue={question.encouragement} className="rounded border border-ink/15 px-3 py-2" />
              <input name="repeatedPattern" defaultValue={question.repeatedPattern} className="rounded border border-ink/15 px-3 py-2" />
              <button className="rounded bg-ink px-3 py-2 font-bold text-white">Save edit</button>
            </form>
          ) : (
            <>
              <p className="font-bold">{question.questionText}</p>
              <p className="mt-2 text-sm text-ink/60">{question.subject} / {question.roundType} / {question.sourceType}</p>
              <div className="mt-3 flex gap-2">
                <button className="rounded border border-ink/15 p-2" aria-label="Edit question" onClick={() => setEditingId(question.id)}><Edit size={16} /></button>
                <button className="rounded border border-clay/20 p-2 text-clay" aria-label="Delete question" onClick={() => remove(question.id)}><Trash2 size={16} /></button>
              </div>
            </>
          )}
        </article>
      ))}
    </div>
  );
}
