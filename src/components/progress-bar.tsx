type Props = {
  percent: number;
  color?: string; // system color; if omitted, color follows the percentage
  size?: "sm" | "lg";
};

function autoColor(p: number) {
  if (p >= 70) return "#22c55e"; // green
  if (p >= 30) return "#eab308"; // yellow
  return "#ef4444"; // red
}

export function ProgressBar({ percent, color, size = "sm" }: Props) {
  const p = Math.max(0, Math.min(100, percent));
  return (
    <div
      role="progressbar"
      aria-valuenow={p}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full overflow-hidden rounded-full bg-white/10 ${size === "lg" ? "h-4" : "h-2.5"}`}
    >
      <div
        className="h-full rounded-full transition-[width] duration-700 ease-out"
        style={{ width: `${p}%`, backgroundColor: color ?? autoColor(p) }}
      />
    </div>
  );
}
