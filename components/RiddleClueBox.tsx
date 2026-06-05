export function RiddleClueBox({ clue, revealed }: { clue: { clueNumber: number; clueText: string; points: number }; revealed: boolean }) {
  return (
    <div className={`rounded border p-4 ${revealed ? "border-gold/40 bg-gold/15" : "border-ink/10 bg-white"}`}>
      <div className="mb-2 text-xs font-black uppercase text-ink/55">Clue {clue.clueNumber} - {clue.points} points</div>
      <p className="font-semibold">{revealed ? clue.clueText : "Locked"}</p>
    </div>
  );
}
