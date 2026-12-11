import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Leaf } from "lucide-react";

const nav = [
  { to: "/", label: "レッスン" },
  { to: "/mypage", label: "マイページ" },
  { to: "/admin", label: "運営管理" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground"><Leaf className="size-5" /></span>
            <span className="hidden font-display text-xl font-semibold tracking-tight sm:inline">Pickle Lesson</span>
          </Link>
          <nav className="flex gap-1 text-sm">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
                className="whitespace-nowrap rounded-full px-3 py-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                activeProps={{ className: "bg-secondary !text-foreground font-medium" }}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border/60 bg-secondary/40 py-6 text-center text-xs text-muted-foreground">
        画面確認用のプロトタイプです（表示データはサンプル）
      </footer>
    </div>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="greenhouse-hero border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        {eyebrow && <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{eyebrow}</p>}
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        {children && <div className="mt-3 max-w-2xl text-muted-foreground">{children}</div>}
      </div>
    </div>
  );
}

export function UndefinedNote({ items }: { items: string[] }) {
  return (
    <div className="rounded-2xl border border-dashed border-accent/60 bg-accent/10 p-4 text-sm">
      <p className="font-medium text-accent-foreground">未定義の仕様</p>
      <ul className="mt-1 list-disc pl-5 text-muted-foreground">{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}

export function LevelBadge({ level }: { level: string }) {
  return <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">{level}</span>;
}
