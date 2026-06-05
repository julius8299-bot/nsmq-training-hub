import { ContestClient } from "@/components/ContestClient";
import { getQuestions } from "@/lib/data";

export default async function ContestPage() {
  const questions = await getQuestions();
  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-black">Full Contest</h1>
      <ContestClient questions={questions} />
    </main>
  );
}
