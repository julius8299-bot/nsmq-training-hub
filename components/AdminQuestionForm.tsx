"use client";

import type { FormEvent, InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { useState } from "react";
import { difficulties, roundTypes, subjects } from "@/lib/quiz";

export function AdminQuestionForm() {
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const res = await fetch("/api/questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        timeLimitSeconds: Number(payload.timeLimitSeconds || 30),
        acceptedAnswers: String(payload.acceptedAnswers || "").split("|").map((item) => item.trim()).filter(Boolean),
        tags: String(payload.tags || "").split("|").map((item) => item.trim()).filter(Boolean)
      })
    });
    setStatus(res.ok ? "Question saved." : "Could not save question.");
    if (res.ok) event.currentTarget.reset();
  }

  return (
    <form onSubmit={submit} className="grid gap-3 rounded border border-ink/10 bg-white p-5">
      <div className="grid gap-3 md:grid-cols-3">
        <Select name="subject" values={subjects} />
        <Select name="roundType" values={roundTypes} />
        <Select name="difficulty" values={difficulties} />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Input name="topic" placeholder="Topic" />
        <Input name="subtopic" placeholder="Subtopic" />
        <Input name="timeLimitSeconds" placeholder="Time limit seconds" type="number" />
      </div>
      <Textarea name="questionText" placeholder="Question text" />
      <Input name="answer" placeholder="Answer" />
      <Input name="acceptedAnswers" placeholder="Accepted answers separated by |" />
      <Textarea name="shortcutSolution" placeholder="Shortcut solution" />
      <Textarea name="fullSolution" placeholder="Full solution" />
      <Textarea name="commonTrap" placeholder="Common trap" />
      <Input name="encouragement" placeholder="Encouragement" />
      <div className="grid gap-3 md:grid-cols-2">
        <Input name="repeatedPattern" placeholder="Repeated pattern" />
        <Input name="patternFamily" placeholder="Pattern family" />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Select name="sourceType" values={["ORIGINAL", "PAST_QUESTION", "PATTERN_VARIATION", "TEACHER_CREATED", "VIDEO_SOURCED", "PDF_SOURCED"]} />
        <Select name="permissionStatus" values={["ORIGINAL", "PUBLIC", "PRIVATE_REVIEW", "NEEDS_PERMISSION", "LICENSED"]} />
        <Input name="tags" placeholder="Tags separated by |" />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Input name="sourceName" placeholder="Source name" required={false} />
        <Input name="sourceUrl" placeholder="Source URL" required={false} />
        <Input name="sourceYear" placeholder="Source year" type="number" required={false} />
      </div>
      <button className="rounded bg-ink px-5 py-3 font-bold text-white">Save question</button>
      {status && <p className="text-sm font-bold text-palm">{status}</p>}
    </form>
  );
}

function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input required className="rounded border border-ink/15 px-3 py-2" {...props} />;
}

function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea required rows={3} className="rounded border border-ink/15 px-3 py-2" {...props} />;
}

function Select({ name, values }: { name: string; values: readonly string[] }) {
  return (
    <select name={name} required className="rounded border border-ink/15 px-3 py-2">
      {values.map((value) => (
        <option key={value} value={value}>{value.replaceAll("_", " ")}</option>
      ))}
    </select>
  );
}
