import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { Lesson } from "@/lib/mock-data";
import { UndefinedNote } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";

const fields: { key: keyof Lesson; label: string; type?: string; options?: string[] }[] = [
  { key: "title", label: "レッスン名" },
  { key: "level", label: "レベル", options: ["初心者", "初級", "中級", "上級"] },
  { key: "date", label: "日付", type: "date" },
  { key: "start", label: "開始時刻", type: "time" },
  { key: "end", label: "終了時刻", type: "time" },
  { key: "coach", label: "コーチ" },
  { key: "court", label: "コート" },
  { key: "capacity", label: "定員", type: "number" },
];
const input = "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-hidden focus:ring-2 focus:ring-ring";

export function LessonForm({ lesson }: { lesson?: Lesson }) {
  const [saved, setSaved] = useState(false);
  return (
    <form className="card-soft space-y-5 p-6" onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.key} className="space-y-1.5 text-sm"><span className="font-medium">{f.label}</span>
            {f.options ? <select name={f.key} defaultValue={lesson ? String(lesson[f.key]) : ""} className={input}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
              : <input name={f.key} type={f.type ?? "text"} defaultValue={lesson ? String(lesson[f.key]) : ""} className={input} />}
          </label>))}
      </div>
      <label className="block space-y-1.5 text-sm"><span className="font-medium">説明</span><textarea name="description" rows={4} defaultValue={lesson?.description ?? ""} className={input} /></label>
      <UndefinedNote items={["料金・支払い設定", "繰り返し開催（定期レッスン）の扱い", "必須項目・入力ルール", "公開／非公開・削除の扱い"]} />
      {saved && <p className="rounded-xl bg-secondary p-3 text-sm">保存しました（画面確認用のため保存はされません）。</p>}
      <div className="flex justify-end gap-3">
        <Button asChild variant="outline" className="rounded-full"><Link to="/admin">戻る</Link></Button>
        <Button type="submit" className="rounded-full">{lesson ? "更新する" : "登録する"}</Button>
      </div>
    </form>
  );
}
