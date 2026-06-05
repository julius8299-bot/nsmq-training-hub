"use client";

import { difficulties, roundTypes, subjects } from "@/lib/quiz";

export function SubjectFilter({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <Select label="Subject" value={value} values={subjects} onChange={onChange} />;
}

export function TopicFilter({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2 text-sm font-bold">
      Topic
      <input className="rounded border border-ink/15 bg-white px-3 py-2" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Any topic" />
    </label>
  );
}

export function RoundSelector({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <Select label="Round" value={value} values={roundTypes} onChange={onChange} />;
}

export function DifficultyFilter({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <Select label="Difficulty" value={value} values={difficulties} onChange={onChange} />;
}

function Select({ label, value, values, onChange }: { label: string; value: string; values: readonly string[]; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-2 text-sm font-bold">
      {label}
      <select className="rounded border border-ink/15 bg-white px-3 py-2" value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Any</option>
        {values.map((item) => (
          <option key={item} value={item}>
            {item.replaceAll("_", " ")}
          </option>
        ))}
      </select>
    </label>
  );
}
