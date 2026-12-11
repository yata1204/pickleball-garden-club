import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/SiteLayout";
import { LessonForm } from "@/components/LessonForm";

export const Route = createFileRoute("/admin/lessons/new")({
  head: () => ({ meta: [{ title: "レッスン登録｜Pickle Lesson" }, { name: "description", content: "新しいレッスンを登録します。" }, { property: "og:title", content: "レッスン登録｜Pickle Lesson" }, { property: "og:description", content: "新しいレッスンを登録します。" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (<><PageHeader eyebrow="Admin" title="レッスン登録" /><div className="mx-auto max-w-3xl px-4 py-8 sm:px-6"><LessonForm /></div></>),
});
