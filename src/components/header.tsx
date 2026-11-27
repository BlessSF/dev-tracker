import Link from "next/link";
import { signOut } from "@/lib/actions";

export function Header() {
  return (
    <header className="border-b border-white/10">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          <span className="text-indigo-400">▲</span> Dev Tracker
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link href="/" className="rounded-lg px-3 py-1.5 text-zinc-300 hover:bg-white/5">
            Dashboard
          </Link>
          <Link href="/history" className="rounded-lg px-3 py-1.5 text-zinc-300 hover:bg-white/5">
            History
          </Link>
          <form action={signOut}>
            <button className="rounded-lg px-3 py-1.5 text-zinc-500 hover:bg-white/5 hover:text-zinc-300">
              Log out
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}
