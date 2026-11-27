"use client";

import { useActionState } from "react";
import { createSystem } from "@/lib/actions";

const COLORS = ["#6366f1", "#22c55e", "#eab308", "#ef4444", "#06b6d4", "#ec4899", "#f97316", "#a855f7"];

export function NewSystemForm() {
  const [state, action, pending] = useActionState(createSystem, undefined);

  return (
    <form action={action} className="space-y-4">
      <label className="block space-y-1.5">
        <span className="text-sm text-zinc-300">Name</span>
        <input name="name" required maxLength={100} placeholder="e.g. Zbless" className="input" autoFocus />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm text-zinc-300">Description (optional)</span>
        <textarea name="description" rows={3} placeholder="What is this system about?" className="input" />
      </label>

      <fieldset className="space-y-1.5">
        <legend className="text-sm text-zinc-300">Color</legend>
        <div className="flex flex-wrap gap-2 pt-1">
          {COLORS.map((c, i) => (
            <label key={c} className="cursor-pointer">
              <input type="radio" name="color" value={c} defaultChecked={i === 0} className="peer sr-only" />
              <span
                className="block h-8 w-8 rounded-full ring-offset-2 ring-offset-[#0b0d12] peer-checked:ring-2 peer-checked:ring-white"
                style={{ backgroundColor: c }}
              />
            </label>
          ))}
        </div>
      </fieldset>

      {state?.error && <p className="text-sm text-red-400">{state.error}</p>}

      <button disabled={pending} className="btn-primary w-full">
        {pending ? "Creating…" : "Create system"}
      </button>
    </form>
  );
}
