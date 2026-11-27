import Link from "next/link";
import { Suspense } from "react";
import { ProgressBar } from "@/components/progress-bar";
import { StatusBadge } from "@/components/status-badge";
import { timeAgo } from "@/components/time-ago";
import { getCompletedTasks, getRequestTime, getSystemsWithProgress } from "@/lib/data";
import { calcOverall } from "@/lib/progress";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <Link href="/systems/new" className="btn-primary">
          + New system
        </Link>
      </div>
      <Suspense fallback={<DashboardSkeleton />}>
        <Dashboard />
      </Suspense>
    </div>
  );
}

async function Dashboard() {
  const [systems, recent, now] = await Promise.all([
    getSystemsWithProgress(),
    getCompletedTasks(5),
    getRequestTime(),
  ]);
  const overall = calcOverall(systems);
  const activeCount = systems.filter((s) => s.status === "active").length;
  const pausedCount = systems.filter((s) => s.status === "paused").length;

  return (
    <>
      {/* Overall progress */}
      <section className="card">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wider text-zinc-400">Overall progress</h2>
          <span className="text-4xl font-bold tabular-nums">{overall.percent}%</span>
        </div>
        <ProgressBar percent={overall.percent} size="lg" />
        <p className="mt-3 text-sm text-zinc-400">
          {overall.done} of {overall.total} tasks done · {activeCount} active system{activeCount === 1 ? "" : "s"}
          {pausedCount > 0 && ` · ${pausedCount} paused (not counted)`}
        </p>
      </section>

      {/* Systems */}
      <section className="space-y-3">
        <h2 className="text-sm font-medium uppercase tracking-wider text-zinc-400">Systems</h2>
        {systems.length === 0 ? (
          <div className="card text-center text-sm text-zinc-400">
            No systems yet.{" "}
            <Link href="/systems/new" className="text-indigo-400 hover:underline">
              Create your first one
            </Link>
            .
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {systems.map((s) => (
              <Link
                key={s.id}
                href={`/systems/${s.id}`}
                className={`card block transition hover:border-white/20 hover:bg-white/[0.05] ${
                  s.status === "paused" ? "opacity-60" : ""
                }`}
              >
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="truncate font-medium">{s.name}</span>
                  </div>
                  <span className="text-xl font-semibold tabular-nums">{s.progress.percent}%</span>
                </div>
                <ProgressBar percent={s.progress.percent} color={s.color} />
                <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
                  <span>
                    {s.progress.done} / {s.progress.total} tasks
                    {s.progress.total > 0 && s.progress.percent === 100 && " 🎉"}
                  </span>
                  <StatusBadge status={s.status} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Recent activity */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wider text-zinc-400">Recently completed</h2>
          <Link href="/history" className="text-xs text-indigo-400 hover:underline">
            See all
          </Link>
        </div>
        <div className="card">
          {recent.length === 0 ? (
            <p className="text-sm text-zinc-400">Nothing completed yet. Go check off a task!</p>
          ) : (
            <ul className="space-y-2">
              {recent.map((t) => (
                <li key={t.id} className="flex items-center gap-3 text-sm">
                  <span className="text-green-400">✓</span>
                  <span className="flex-1 truncate">{t.title}</span>
                  {t.systems && (
                    <span className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: t.systems.color }} />
                      {t.systems.name}
                    </span>
                  )}
                  <span className="w-20 text-right text-xs text-zinc-500">{timeAgo(t.completed_at!, now)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

function DashboardSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="card h-32" />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="card h-28" />
        <div className="card h-28" />
      </div>
    </div>
  );
}
