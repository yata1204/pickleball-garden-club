import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getLesson, formatDate, UNDEFINED } from "@/lib/mock-data";
import { PageHeader, LevelBadge, UndefinedNote } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/lessons/$lessonId")({
  loader: ({ params }) => { const lesson = getLesson(params.lessonId); if (!lesson) throw notFound(); return { lesson }; },
  head: () => ({ meta: [{ title: "レッスン詳細｜Pickle Lesson" }, { name: "description", content: "レッスンの内容と空き状況を確認できます。" }, { property: "og:title", content: "レッスン詳細｜Pickle Lesson" }, { property: "og:description", content: "レッスンの内容と空き状況を確認できます。" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Detail,
  notFoundComponent: () => <p className="p-10 text-center">レッスンが見つかりません。<Link to="/" className="text-primary underline">一覧へ</Link></p>,
  errorComponent: () => <p className="p-10 text-center">読み込みに失敗しました。</p>,
});

function Detail() {
  const { lesson: l } = Route.useLoaderData();
  const full = l.booked >= l.capacity;
  const rows: [string, string][] = [["日付", formatDate(l.date)], ["時間", `${l.start}〜${l.end}`], ["コート", l.court], ["コーチ", l.coach], ["定員", `${l.capacity}名（予約${l.booked}名）`], ["料金", UNDEFINED], ["持ち物", UNDEFINED]];
  return (
    <>
      <PageHeader eyebrow="Lesson detail" title={l.title}><LevelBadge level={l.level} /></PageHeader>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="card-soft space-y-4 p-6">
          <p>{l.description}</p>
          <dl className="divide-y divide-border text-sm">
            {rows.map(([k, v]) => <div key={k} className="grid grid-cols-[6rem_minmax(0,1fr)] py-2.5"><dt className="text-muted-foreground">{k}</dt><dd className={v === UNDEFINED ? "text-accent-foreground" : ""}>{v}</dd></div>)}
          </dl>
        </section>
        <aside className="space-y-4">
          <div className="card-soft p-6">
            <p className="text-sm text-muted-foreground">空き状況</p>
            <p className="mt-1 font-display text-3xl font-semibold">{full ? "満席" : `残り${l.capacity - l.booked}枠`}</p>
            {full ? <Button className="mt-4 w-full rounded-full" disabled>満席です</Button> :
              <Button asChild className="mt-4 w-full rounded-full"><Link to="/booking/$lessonId" params={{ lessonId: l.id }}>予約へ進む</Link></Button>}
          </div>
          <UndefinedNote items={["キャンセルポリシー・期限", "予約締切", "満席時のキャンセル待ち有無", "支払い方法"]} />
        </aside>
      </div>
    </>
  );
}
