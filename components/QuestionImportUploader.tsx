"use client";

import { Upload } from "lucide-react";
import { useState } from "react";

export function QuestionImportUploader() {
  const [message, setMessage] = useState("");

  async function upload(file?: File) {
    if (!file) return;
    const text = await file.text();
    const res = await fetch("/api/questions/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileName: file.name, text })
    });
    const data = await res.json();
    setMessage(res.ok ? `Imported ${data.count} questions.` : data.error || "Import failed.");
  }

  return (
    <div className="rounded border border-ink/10 bg-white p-5">
      <label className="flex cursor-pointer items-center justify-center gap-2 rounded border border-dashed border-ink/20 p-8 font-bold hover:bg-ink/5">
        <Upload size={18} />
        Upload CSV or JSON
        <input type="file" accept=".csv,.json" className="hidden" onChange={(event) => upload(event.target.files?.[0])} />
      </label>
      {message && <p className="mt-3 text-sm font-bold text-palm">{message}</p>}
    </div>
  );
}
