"use client";

import { useEffect, useState } from "react";

export function Timer({ seconds, running = true, onExpire }: { seconds: number; running?: boolean; onExpire?: () => void }) {
  const [remaining, setRemaining] = useState(seconds);

  useEffect(() => setRemaining(seconds), [seconds]);

  useEffect(() => {
    if (!running || remaining <= 0) return;
    const id = window.setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          window.clearInterval(id);
          onExpire?.();
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [remaining, running, onExpire]);

  const pct = seconds ? (remaining / seconds) * 100 : 0;
  return (
    <div className="rounded border border-ink/10 bg-white p-3">
      <div className="mb-2 flex items-center justify-between text-sm font-bold">
        <span>Timer</span>
        <span>{remaining}s</span>
      </div>
      <div className="h-2 overflow-hidden rounded bg-ink/10">
        <div className="h-full rounded bg-gold transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
