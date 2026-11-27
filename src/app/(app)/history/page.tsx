import { Suspense } from "react";
import { getCompletedTasks, getRequestTime, type CompletedTask } from "@/lib/data";

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">History</h1>
      <Suspense fallback={<div className="card h-40 animate-pulse" />}>
        <HistoryList />
      </Suspense>
    </div>
  );
}

// The server (Vercel) runs in UTC, so group days in your own time zone.
const TZ = process.env.APP_TIMEZONE || "Asia/Shanghai";
const dayKey = new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" });
const dayName = new Intl.DateTimeFormat("en-US", {
  timeZone: TZ,
  weekday: "long",
  month: "short",
  day: "numeric",
  year: "numeric",
});
const timeFmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "2-digit", minute: "2-digit" });

function dayLabel(iso: string, now: number) {
  const key = dayKey.format(new Date(iso));
  if (key === dayKey.format(now)) return "Today";
  if (key === dayKey.format(now - 86_400_000)) return "Yesterday";
  return dayName.format(new Date(iso));
}

async function HistoryList() {
  const [tasks, now] = await Promise.all([getCompletedTasks(500), getRequestTime()]);

  if (tasks.length === 0) {
    return <div className="card text-sm text-zinc-400">You haven&apos;t completed any tasks yet.</div>;
  }

  const groups = new Map<string, CompletedTask[]>();
  for (const t of tasks) {
    const key = dayLabel(t.completed_at!, now);
    groups.set(key, [...(groups.get(key) ?? []), t]);
  }

  return (
    <div className="space-y-6">
      {[...groups.entries()].map(([day, items]) => (
        <section key={day} className="space-y-2">
          <h2 className="text-sm font-medium text-zinc-400">
            {day} <span className="text-zinc-600">· {items.length} done</span>
          </h2>
          <ul className="card space-y-2">
            {items.map((t) => (
              <li key={t.id} className="flex items-center gap-3 text-sm">
                <span className="text-green-400">✓</span>
                <span className="flex-1">{t.title}</span>
                {t.systems && (
                  <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: t.systems.color }} />
                    {t.systems.name}
                  </span>
                )}
                <span className="text-xs text-zinc-500">
                  {timeFmt.format(new Date(t.completed_at!))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
