import "server-only";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "./supabase/server";
import { calcProgress } from "./progress";
import type { System, SystemWithProgress, Task } from "./types";

export async function getSystemsWithProgress(): Promise<SystemWithProgress[]> {
  const supabase = await createClient();
  const [{ data: systems, error: e1 }, { data: tasks, error: e2 }] = await Promise.all([
    supabase.from("systems").select("*").order("created_at", { ascending: true }),
    supabase.from("tasks").select("system_id, done, weight"),
  ]);
  if (e1) throw e1;
  if (e2) throw e2;

  const bySystem = new Map<string, { done: boolean; weight: number }[]>();
  for (const t of tasks ?? []) {
    const list = bySystem.get(t.system_id) ?? [];
    list.push(t);
    bySystem.set(t.system_id, list);
  }

  return (systems as System[]).map((s) => ({
    ...s,
    progress: calcProgress(bySystem.get(s.id) ?? []),
  }));
}

export async function getSystem(id: string) {
  const supabase = await createClient();
  const [{ data: system }, { data: tasks, error }] = await Promise.all([
    supabase.from("systems").select("*").eq("id", id).maybeSingle(),
    supabase
      .from("tasks")
      .select("*")
      .eq("system_id", id)
      .order("done", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);
  if (!system) notFound();
  if (error) throw error;
  const list = (tasks ?? []) as Task[];
  return { system: system as System, tasks: list, progress: calcProgress(list) };
}

export type CompletedTask = Task & { systems: Pick<System, "name" | "color"> | null };

export async function getCompletedTasks(limit = 200): Promise<CompletedTask[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("tasks")
    .select("*, systems(name, color)")
    .eq("done", true)
    .not("completed_at", "is", null)
    .order("completed_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as CompletedTask[];
}

// Request time, read once per render on the server (keeps components pure).
export async function getRequestTime() {
  await connection();
  return Date.now();
}
