"use client";

import { useTransition } from "react";
import { deleteSystem, updateSystemStatus } from "@/lib/actions";
import type { SystemStatus } from "@/lib/types";

export function SystemControls({ id, status }: { id: string; status: SystemStatus }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-2">
      <select
        value={status}
        disabled={pending}
        onChange={(e) => startTransition(() => updateSystemStatus(id, e.target.value as SystemStatus))}
        className="input w-auto py-1.5"
        aria-label="System status"
      >
        <option value="active">Active</option>
        <option value="paused">Paused</option>
        <option value="done">Done</option>
      </select>
      <button
        disabled={pending}
        onClick={() => {
          if (confirm("Delete this system and all its tasks?")) startTransition(() => deleteSystem(id));
        }}
        className="btn-ghost py-1.5 hover:border-red-500/40 hover:text-red-400"
      >
        Delete
      </button>
    </div>
  );
}
