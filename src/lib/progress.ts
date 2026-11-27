import type { Progress, SystemWithProgress, Task } from "./types";

// Every task counts as 1 for now. To switch to weighted progress later,
// set USE_WEIGHTS to true (each task's `weight` column is already stored).
const USE_WEIGHTS = false;

const valueOf = (task: Pick<Task, "weight">) => (USE_WEIGHTS ? task.weight : 1);

export function calcProgress(tasks: Pick<Task, "done" | "weight">[]): Progress {
  let done = 0;
  let total = 0;
  for (const t of tasks) {
    total += valueOf(t);
    if (t.done) done += valueOf(t);
  }
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

// Overall = all tasks combined across systems. Paused systems are left out.
export function calcOverall(systems: SystemWithProgress[]): Progress {
  let done = 0;
  let total = 0;
  for (const s of systems) {
    if (s.status === "paused") continue;
    done += s.progress.done;
    total += s.progress.total;
  }
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}
