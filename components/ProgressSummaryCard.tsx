export function ProgressSummaryCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded border border-ink/10 bg-white p-5 shadow-soft">
      <p className="text-sm font-bold text-ink/55">{label}</p>
      <p className="mt-2 text-3xl font-black">{value}</p>
      <p className="mt-2 text-sm text-ink/65">{detail}</p>
    </div>
  );
}
