import { PracticeClient } from "@/components/PracticeClient";
import { getQuestions } from "@/lib/data";

export default async function SpeedRacePage() {
  const questions = await getQuestions({ roundType: "SPEED_RACE" });
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-black">Speed Race</h1>
      <PracticeClient questions={questions} fixedRound="SPEED_RACE" mode="SPEED_RACE" />
    </main>
  );
}
