export function ShortcutSolutionBox({ text }: { text: string }) {
  return <Box title="Shortcut solution" tone="border-gold/50 bg-gold/15" text={text} />;
}

export function FullSolutionBox({ text }: { text: string }) {
  return <Box title="Why this works" tone="border-volta/25 bg-volta/10" text={text} />;
}

export function CommonTrapBox({ text }: { text: string }) {
  return <Box title="Common trap" tone="border-clay/25 bg-clay/10" text={text} />;
}

export function EncouragementBox({ text }: { text: string }) {
  return <Box title="Coach note" tone="border-palm/25 bg-palm/10" text={text} />;
}

function Box({ title, tone, text }: { title: string; tone: string; text: string }) {
  return (
    <section className={`rounded border p-4 ${tone}`}>
      <h3 className="mb-2 text-sm font-black uppercase tracking-wide">{title}</h3>
      <p className="text-sm leading-6 text-ink/85">{text}</p>
    </section>
  );
}
