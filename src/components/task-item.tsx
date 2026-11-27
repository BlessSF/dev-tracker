"use client";

import { useOptimistic, useTransition } from "react";
import { deleteTask, toggleTask } from "@/lib/actions";
import type { Task } from "@/lib/types";

export function TaskItem({ task }: { task: Task }) {
  const [done, setDone] = useOptimistic(task.done);
  const [, startTransition] = useTransition();

  const onToggle = () =>
    startTransition(async () => {
      setDone(!done);
      await toggleTask(task.id, task.system_id, !done);
    });

  const onDelete = () =>
    startTransition(async () => {
      await deleteTask(task.id, task.system_id);
    });

  return (
    <li className="group flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-white/[0.03]">
      <button
        onClick={onToggle}
        aria-label={done ? "Mark as not done" : "Mark as done"}
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs transition ${
          done ? "border-green-500 bg-green-500 text-black" : "border-white/25 hover:border-white/50"
        }`}
      >
        {done && "✓"}
      </button>
      <span className={`flex-1 text-sm ${done ? "text-zinc-500 line-through" : ""}`}>{task.title}</span>
      <button
        onClick={onDelete}
        aria-label="Delete task"
        className="text-xs text-zinc-600 opacity-0 transition group-hover:opacity-100 hover:text-red-400"
      >
        Delete
      </button>
    </li>
  );
}
