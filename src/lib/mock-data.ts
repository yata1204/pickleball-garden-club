// サンプルデータ（表示確認用）。実データ・仕様は未定義。
export type Level = "初心者" | "初級" | "中級" | "上級";
export interface Lesson {
  id: string;
  title: string;
  level: Level;
  date: string;
  start: string;
  end: string;
  coach: string;
  court: string;
  capacity: number;
  booked: number;
  description: string;
}
export interface Reservation {
  id: string;
  lessonId: string;
  name: string;
  email: string;
  reservedAt: string;
  status: "予約済み" | "キャンセル";
}

export const lessons: Lesson[] = [
  { id: "l1", title: "はじめてのピックルボール", level: "初心者", date: "2026-12-14", start: "10:00", end: "11:30", coach: "コーチA", court: "コート1", capacity: 8, booked: 5, description: "ラケットの握り方からサーブ、ラリーまで基礎を学びます。" },
  { id: "l2", title: "ディンク集中クラス", level: "初級", date: "2026-12-14", start: "13:00", end: "14:30", coach: "コーチB", court: "コート2", capacity: 8, booked: 8, description: "キッチンライン際のコントロールショットを重点的に練習します。" },
  { id: "l3", title: "ダブルス戦術", level: "中級", date: "2026-12-15", start: "19:00", end: "20:30", coach: "コーチA", court: "コート1", capacity: 12, booked: 7, description: "ポジショニングとパートナーとの連携を実戦形式で学びます。" },
  { id: "l4", title: "アドバンス・ドリル", level: "上級", date: "2026-12-17", start: "20:00", end: "21:30", coach: "コーチC", court: "コート2", capacity: 8, booked: 3, description: "スピードアップとリセットの精度を高めるドリル中心のクラスです。" },
];

export const reservations: Reservation[] = [
  { id: "r1", lessonId: "l1", name: "山田 花子", email: "hanako@example.com", reservedAt: "2026-12-01 10:12", status: "予約済み" },
  { id: "r2", lessonId: "l1", name: "佐藤 太郎", email: "taro@example.com", reservedAt: "2026-12-02 18:40", status: "予約済み" },
  { id: "r3", lessonId: "l3", name: "鈴木 一郎", email: "ichiro@example.com", reservedAt: "2026-12-03 09:05", status: "キャンセル" },
  { id: "r4", lessonId: "l2", name: "山田 花子", email: "hanako@example.com", reservedAt: "2026-12-04 21:00", status: "予約済み" },
];

// マイページ表示用の「自分」（認証未実装のため仮）
export const myEmail = "hanako@example.com";

export const getLesson = (id: string) => lessons.find((l) => l.id === id);
export const formatDate = (d: string) => {
  const dt = new Date(`${d}T00:00:00`);
  return `${dt.getMonth() + 1}月${dt.getDate()}日（${"日月火水木金土"[dt.getDay()] ?? ""}）`;
};
export const UNDEFINED = "未定義";
