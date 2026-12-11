import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { getLesson, formatDate, UNDEFINED } from "@/lib/mock-data";
import { PageHeader, UndefinedNote } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/booking/$lessonId")({
  loader: ({ params }) => { const lesson = getLesson(params.lessonId); if (!lesson) throw notFound(); return { lesson }; },
  head: () => ({ meta: [{ title: "予約確認｜Pickle Lesson" }, { name: "description", content: "予約内容を確認して確定します。" }, { property: "og:title", content: "予約確認｜Pickle Lesson" }, { property: "og:description", content: "予約内容を確認して確定します。" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Confirm,
  notFoundComponent: () => <p className="p-10 text-center">レッスンが見つかりません。</p>,
  errorComponent: () => <p className="p-10 text-center">読み込みに失敗しました。</p>,
});

function Confirm() {
  const { lesson: l } = Route.useLoaderData();
  const [done, setDone] = useState(false);
  if (done) return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <CheckCircle2 className="mx-auto size-14 text-primary" />
      <h1 className="mt-4 font-display text-2xl font-semibold">予約が完了しました</h1>
      <p className="mt-2 text-sm text-muted-foreground">※画面確認用のため、実際の予約は保存されません。</p>
      <div className="mt-6 flex justify-center gap-3"><Button asChild className="rounded-full"><Link to="/mypage">マイページへ</Link></Button><Button asChild variant="outline" className="rounded-full"><Link to="/">一覧へ戻る</Link></Button></div>
    </div>
  );
  return (
    <>
      <PageHeader eyebrow="Confirm" title="予約内容の確認" />
      <div className="mx-auto max-w-2xl space-y-5 px-4 py-8 sm:px-6">
        <div className="card-soft p-6">
          <h2 className="font-display text-lg font-semibold">{l.title}</h2>
          <dl className="mt-3 divide-y divide-border text-sm">
            {([["日時", `${formatDate(l.date)} ${l.start}〜${l.end}`], ["コート", l.court], ["コーチ", l.coach], ["料金", UNDEFINED], ["予約者", "（認証未実装のため未定義）"]] as const).map(([k, v]) =>
              <div key={k} className="grid grid-cols-[6rem_minmax(0,1fr)] py-2.5"><dt className="text-muted-foreground">{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
        <UndefinedNote items={["予約時の入力項目（氏名・連絡先・人数など）", "同意事項・利用規約", "支払いのタイミング", "確定後の通知方法（メール等）"]} />
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button asChild variant="outline" className="rounded-full"><Link to="/lessons/$lessonId" params={{ lessonId: l.id }}>戻る</Link></Button>
          <Button className="rounded-full" onClick={() => setDone(true)}>予約を確定する</Button>
        </div>
      </div>
    </>
  );
}
