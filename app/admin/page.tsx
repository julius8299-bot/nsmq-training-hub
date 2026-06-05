import { AdminQuestionForm } from "@/components/AdminQuestionForm";
import { AdminQuestionManager } from "@/components/AdminQuestionManager";
import { QuestionImportUploader } from "@/components/QuestionImportUploader";
import { getQuestions } from "@/lib/data";

export default async function AdminPage() {
  const questions = await getQuestions({ take: "12" });
  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[1fr_420px]">
      <section>
        <h1 className="mb-4 text-3xl font-black">Admin Upload</h1>
        <AdminQuestionForm />
        <h2 className="mb-4 mt-8 text-2xl font-black">Edit or delete questions</h2>
        <AdminQuestionManager initialQuestions={questions} />
      </section>
      <aside className="space-y-4">
        <h2 className="text-xl font-black">Bulk import</h2>
        <QuestionImportUploader />
        <div className="rounded border border-ink/10 bg-white p-5 text-sm leading-6">
          CSV columns: subject, topic, subtopic, roundType, difficulty, timeLimitSeconds, questionText, answer, acceptedAnswers, shortcutSolution, fullSolution, commonTrap, encouragement, repeatedPattern, patternFamily, sourceType, sourceName, sourceUrl, sourceYear, contestStage, videoTimestamp, permissionStatus, tags.
        </div>
      </aside>
    </main>
  );
}
