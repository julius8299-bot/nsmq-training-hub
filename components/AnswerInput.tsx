"use client";

export function AnswerInput({
  value,
  onChange,
  onSubmit,
  multiline = false,
  placeholder = "Type your answer"
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  multiline?: boolean;
  placeholder?: string;
}) {
  const shared = "w-full rounded border border-ink/15 bg-white px-4 py-3 outline-none focus:border-volta";
  return (
    <div className="flex flex-col gap-3">
      {multiline ? (
        <textarea rows={5} className={shared} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
      ) : (
        <input
          className={shared}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && onSubmit()}
          placeholder={placeholder}
        />
      )}
      <button className="rounded bg-ink px-5 py-3 font-bold text-white hover:bg-ink/90" onClick={onSubmit}>
        Submit answer
      </button>
    </div>
  );
}
