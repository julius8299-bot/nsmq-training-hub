import { PracticeClient } from "@/components/PracticeClient";
import { getQuestions } from "@/lib/data";

export default async function TrueFalsePage() {
  const questions = await getQuestions({ roundType: "TRUE_FALSE" });
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-black">True or False</h1>
      <PracticeClient questions={questions} fixedRound="TRUE_FALSE" mode="TRUE_FALSE" />
    </main>
  );
}
