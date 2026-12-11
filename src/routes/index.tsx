import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, Clock, Users } from "lucide-react";
import { lessons, formatDate } from "@/lib/mock-data";
import { PageHeader, LevelBadge, UndefinedNote } from "@/components/SiteLayout";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "レッスン一覧｜Pickle Lesson" }, { name: "description", content: "開催予定のピックルボールレッスンを探して予約できます。" }, { property: "og:title", content: "レッスン一覧｜Pickle Lesson" }, { property: "og:description", content: "開催予定のピックルボールレッスンを探して予約できます。" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Index,
});

function Index() {
  return (
    <>
      <PageHeader eyebrow="Lessons" title="レッスン一覧">緑に囲まれたコートで、あなたに合ったレッスンを見つけましょう。</PageHeader>
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <UndefinedNote items={["絞り込み条件（レベル・日付・コーチ等）", "表示期間・並び順", "料金"]} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((l) => {
            const full = l.booked >= l.capacity;
            return (
              <Link key={l.id} to="/lessons/$lessonId" params={{ lessonId: l.id }} className="card-soft group flex flex-col p-5 transition-transform hover:-translate-y-0.5">
                <div className="flex items-center justify-between"><LevelBadge level={l.level} />
                  <span className={full ? "text-xs font-medium text-destructive" : "text-xs font-medium text-primary"}>{full ? "満席" : `残り${l.capacity - l.booked}枠`}</span></div>
                <h2 className="mt-3 font-display text-lg font-semibold group-hover:text-primary">{l.title}</h2>
                <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2"><CalendarDays className="size-4 shrink-0" />{formatDate(l.date)}</p>
                  <p className="flex items-center gap-2"><Clock className="size-4 shrink-0" />{l.start}〜{l.end}・{l.court}</p>
                  <p className="flex items-center gap-2"><Users className="size-4 shrink-0" />{l.coach}・定員{l.capacity}名</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
