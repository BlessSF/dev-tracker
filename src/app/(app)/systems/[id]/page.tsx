import Link from "next/link";
import { Suspense } from "react";
import { AddTaskForm } from "@/components/add-task-form";
import { ProgressBar } from "@/components/progress-bar";
import { SystemControls } from "@/components/system-controls";
import { TaskItem } from "@/components/task-item";
import { getSystem } from "@/lib/data";

export default function SystemPage({ params }: PageProps<"/systems/[id]">) {
  return (
    <div className="space-y-6">
      <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-200">
        ← Dashboard
      </Link>
      <Suspense fallback={<div className="card h-40 animate-pulse" />}>
        <SystemDetail params={params} />
      </Suspense>
    </div>
  );
}

async function SystemDetail({ params }: { params: PageProps<"/systems/[id]">["params"] }) {
  const { id } = await params;
  const { system, tasks, progress } = await getSystem(id);
  const open = tasks.filter((t) => !t.done);
  const done = tasks.filter((t) => t.done);

  return (
    <>
      <section className="card">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: system.color }} />
              <h1 className="truncate text-2xl font-semibold tracking-tight">{system.name}</h1>
            </div>
            {system.description && <p className="mt-1 text-sm text-zinc-400">{system.description}</p>}
          </div>
          <SystemControls id={system.id} status={system.status} />
        </div>
        <div className="mb-2 flex items-end justify-between">
          <span className="text-sm text-zinc-400">
            {progress.done} of {progress.total} tasks done
          </span>
          <span className="text-3xl font-bold tabular-nums">
            {progress.percent}%{progress.total > 0 && progress.percent === 100 && " 🎉"}
          </span>
        </div>
        <ProgressBar percent={progress.percent} color={system.color} size="lg" />
      </section>

      <section className="card space-y-4">
        <AddTaskForm systemId={system.id} />

        {tasks.length === 0 && <p className="text-sm text-zinc-400">No tasks yet. Add your first one above.</p>}

        {open.length > 0 && (
          <div>
            <h2 className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-500">To do ({open.length})</h2>
            <ul>
              {open.map((t) => (
                <TaskItem key={t.id} task={t} />
              ))}
            </ul>
          </div>
        )}

        {done.length > 0 && (
          <div>
            <h2 className="mb-1 text-xs font-medium uppercase tracking-wider text-zinc-500">Done ({done.length})</h2>
            <ul>
              {done.map((t) => (
                <TaskItem key={t.id} task={t} />
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
