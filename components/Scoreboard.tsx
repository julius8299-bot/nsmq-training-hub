"use client";

import { Minus, Plus } from "lucide-react";

export function Scoreboard({ scores, onAdjust }: { scores: Record<string, number>; onAdjust?: (team: string, delta: number) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {Object.entries(scores).map(([team, score]) => (
        <div key={team} className="rounded border border-ink/10 bg-white p-4">
          <div className="text-sm font-bold text-ink/60">{team}</div>
          <div className="text-4xl font-black">{score}</div>
          {onAdjust && (
            <div className="mt-3 flex gap-2">
              <button aria-label={`Subtract point from ${team}`} className="rounded border border-ink/10 p-2" onClick={() => onAdjust(team, -1)}>
                <Minus size={16} />
              </button>
              <button aria-label={`Add point to ${team}`} className="rounded border border-ink/10 p-2" onClick={() => onAdjust(team, 1)}>
                <Plus size={16} />
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
