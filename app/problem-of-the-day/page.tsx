import { PracticeClient } from "@/components/PracticeClient";
import { getQuestions } from "@/lib/data";

export default async function ProblemOfTheDayPage() {
  const questions = await getQuestions({ roundType: "PROBLEM_OF_THE_DAY" });
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-black">Problem of the Day</h1>
      <PracticeClient questions={questions} fixedRound="PROBLEM_OF_THE_DAY" mode="PROBLEM_OF_THE_DAY" />
    </main>
  );
}
