import { RiddlesClient } from "@/components/RiddlesClient";
import { getQuestions } from "@/lib/data";

export default async function RiddlesPage() {
  const questions = await getQuestions({ roundType: "RIDDLE" });
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-black">Riddles</h1>
      <RiddlesClient questions={questions} />
    </main>
  );
}
