import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { lessons, reservations, formatDate } from "@/lib/mock-data";
import { PageHeader, LevelBadge, UndefinedNote } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "管理ダッシュボード｜Pickle Lesson" }, { name: "description", content: "レッスンと予約状況を管理します。" }, { property: "og:title", content: "管理ダッシュボード｜Pickle Lesson" }, { property: "og:description", content: "レッスンと予約状況を管理します。" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Dashboard,
});

function Dashboard() {
  const active = reservations.filter((r) => r.status === "予約済み").length;
  const stats = [["開催予定レッスン", lessons.length], ["有効な予約", active], ["満席レッスン", lessons.filter((l) => l.booked >= l.capacity).length]] as const;
  return (
    <>
      <PageHeader eyebrow="Admin" title="管理ダッシュボード" />
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3">{stats.map(([k, v]) => <div key={k} className="card-soft p-5"><p className="text-sm text-muted-foreground">{k}</p><p className="mt-1 font-display text-3xl font-semibold">{v}</p></div>)}</div>
        <div className="flex items-center justify-between gap-3"><h2 className="font-display text-xl font-semibold">レッスン</h2>
          <Button asChild className="rounded-full"><Link to="/admin/lessons/new"><Plus className="size-4" />新規登録</Link></Button></div>
        <div className="card-soft divide-y divide-border">
          {lessons.map((l) => (
            <div key={l.id} className="grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div className="min-w-0"><div className="flex items-center gap-2"><LevelBadge level={l.level} /><span className="truncate font-medium">{l.title}</span></div>
                <p className="mt-1 text-sm text-muted-foreground">{formatDate(l.date)} {l.start}〜{l.end}・{l.coach}・{l.booked}/{l.capacity}名</p></div>
              <div className="flex gap-2">
                <Button asChild size="sm" variant="outline" className="rounded-full"><Link to="/admin/lessons/$lessonId/reservations" params={{ lessonId: l.id }}>予約者</Link></Button>
                <Button asChild size="sm" variant="secondary" className="rounded-full"><Link to="/admin/lessons/$lessonId/edit" params={{ lessonId: l.id }}>編集</Link></Button>
              </div>
            </div>))}
        </div>
        <UndefinedNote items={["運営者のログイン・権限", "ダッシュボードに表示する指標", "売上管理の有無"]} />
      </div>
    </>
  );
}
