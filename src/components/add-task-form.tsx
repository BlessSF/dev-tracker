"use client";

import { useRef } from "react";
import { addTask } from "@/lib/actions";

export function AddTaskForm({ systemId }: { systemId: string }) {
  const ref = useRef<HTMLFormElement>(null);
  return (
    <form
      ref={ref}
      action={async (formData) => {
        await addTask(systemId, formData);
        ref.current?.reset();
      }}
      className="flex gap-2"
    >
      <input name="title" required maxLength={300} placeholder="Add a task…" className="input" autoComplete="off" />
      <button className="btn-primary shrink-0">Add</button>
    </form>
  );
}
