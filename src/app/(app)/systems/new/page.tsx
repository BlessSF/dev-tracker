import Link from "next/link";
import { NewSystemForm } from "./new-system-form";

export default function NewSystemPage() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-200">
        ← Dashboard
      </Link>
      <div className="card space-y-5">
        <h1 className="text-xl font-semibold tracking-tight">New system</h1>
        <NewSystemForm />
      </div>
    </div>
  );
}
