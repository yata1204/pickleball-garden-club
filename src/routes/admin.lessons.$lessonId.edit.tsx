import { createFileRoute, notFound } from "@tanstack/react-router";
import { getLesson } from "@/lib/mock-data";
import { PageHeader } from "@/components/SiteLayout";
import { LessonForm } from "@/components/LessonForm";

export const Route = createFileRoute("/admin/lessons/$lessonId/edit")({
  loader: ({ params }) => { const lesson = getLesson(params.lessonId); if (!lesson) throw notFound(); return { lesson }; },
  head: () => ({ meta: [{ title: "レッスン編集｜Pickle Lesson" }, { name: "description", content: "レッスン内容を編集します。" }, { property: "og:title", content: "レッスン編集｜Pickle Lesson" }, { property: "og:description", content: "レッスン内容を編集します。" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Edit,
  notFoundComponent: () => <p className="p-10 text-center">レッスンが見つかりません。</p>,
  errorComponent: () => <p className="p-10 text-center">読み込みに失敗しました。</p>,
});

function Edit() {
  const { lesson } = Route.useLoaderData();
  return (<><PageHeader eyebrow="Admin" title="レッスン編集" /><div className="mx-auto max-w-3xl px-4 py-8 sm:px-6"><LessonForm lesson={lesson} /></div></>);
}
