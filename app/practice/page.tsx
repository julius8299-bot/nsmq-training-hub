import { PracticeClient } from "@/components/PracticeClient";
import { getQuestions } from "@/lib/data";

export default async function PracticePage() {
  const questions = await getQuestions();
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-black">Self Practice</h1>
      <PracticeClient questions={questions} />
    </main>
  );
}
