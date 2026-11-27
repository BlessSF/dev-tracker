import type { SystemStatus } from "@/lib/types";

const styles: Record<SystemStatus, string> = {
  active: "bg-indigo-500/15 text-indigo-300",
  paused: "bg-zinc-500/20 text-zinc-400",
  done: "bg-green-500/15 text-green-300",
};

export function StatusBadge({ status }: { status: SystemStatus }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}
