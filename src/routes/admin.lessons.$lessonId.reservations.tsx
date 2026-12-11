import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getLesson, reservations, formatDate } from "@/lib/mock-data";
import { PageHeader, UndefinedNote } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/lessons/$lessonId/reservations")({
  loader: ({ params }) => { const lesson = getLesson(params.lessonId); if (!lesson) throw notFound(); return { lesson, list: reservations.filter((r) => r.lessonId === lesson.id) }; },
  head: () => ({ meta: [{ title: "予約者一覧｜Pickle Lesson" }, { name: "description", content: "レッスンの予約者を確認します。" }, { property: "og:title", content: "予約者一覧｜Pickle Lesson" }, { property: "og:description", content: "レッスンの予約者を確認します。" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: List,
  notFoundComponent: () => <p className="p-10 text-center">レッスンが見つかりません。</p>,
  errorComponent: () => <p className="p-10 text-center">読み込みに失敗しました。</p>,
});

function List() {
  const { lesson: l, list } = Route.useLoaderData();
  return (
    <>
      <PageHeader eyebrow="Reservations" title="予約者一覧">{l.title}・{formatDate(l.date)} {l.start}〜{l.end}（{l.booked}/{l.capacity}名）</PageHeader>
      <div className="mx-auto max-w-4xl space-y-5 px-4 py-8 sm:px-6">
        <div className="card-soft overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-secondary/60 text-muted-foreground"><tr><th className="p-3">氏名</th><th className="p-3">メール</th><th className="p-3">予約日時</th><th className="p-3">状態</th></tr></thead>
            <tbody className="divide-y divide-border">
              {list.length === 0 ? <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">予約者はいません</td></tr> :
                list.map((r) => <tr key={r.id}><td className="p-3 font-medium">{r.name}</td><td className="p-3">{r.email}</td><td className="p-3">{r.reservedAt}</td><td className="p-3">{r.status}</td></tr>)}
            </tbody>
          </table>
        </div>
        <UndefinedNote items={["予約者に表示する項目", "出欠管理・CSV出力の有無", "運営者による予約の追加／取消"]} />
        <Button asChild variant="outline" className="rounded-full"><Link to="/admin">ダッシュボードへ戻る</Link></Button>
      </div>
    </>
  );
}
