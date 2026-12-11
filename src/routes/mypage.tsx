import { createFileRoute, Link } from "@tanstack/react-router";
import { reservations, myEmail, getLesson, formatDate } from "@/lib/mock-data";
import { PageHeader, UndefinedNote } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/mypage")({
  head: () => ({ meta: [{ title: "マイページ｜Pickle Lesson" }, { name: "description", content: "自分の予約一覧を確認できます。" }, { property: "og:title", content: "マイページ｜Pickle Lesson" }, { property: "og:description", content: "自分の予約一覧を確認できます。" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: MyPage,
});

function MyPage() {
  const mine = reservations.filter((r) => r.email === myEmail);
  return (
    <>
      <PageHeader eyebrow="My page" title="マイページ">あなたの予約一覧です（サンプルユーザー表示）。</PageHeader>
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-8 sm:px-6">
        {mine.map((r) => { const l = getLesson(r.lessonId); if (!l) return null; return (
          <div key={r.id} className="card-soft grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 p-5">
            <div className="min-w-0">
              <p className="text-xs text-primary">{r.status}</p>
              <Link to="/lessons/$lessonId" params={{ lessonId: l.id }} className="block truncate font-display text-lg font-semibold hover:text-primary">{l.title}</Link>
              <p className="text-sm text-muted-foreground">{formatDate(l.date)} {l.start}〜{l.end}・{l.court}</p>
            </div>
            <Button variant="outline" size="sm" className="shrink-0 rounded-full" disabled title="キャンセル仕様が未定義">キャンセル</Button>
          </div>); })}
        <UndefinedNote items={["キャンセル可否・期限・手数料", "過去の受講履歴の表示有無", "会員情報（プロフィール）の項目"]} />
      </div>
    </>
  );
}
