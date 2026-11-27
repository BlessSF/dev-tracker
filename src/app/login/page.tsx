"use client";

import { useActionState } from "react";
import { signIn } from "@/lib/actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(signIn, undefined);

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form action={action} className="card w-full max-w-sm space-y-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">
            <span className="text-indigo-400">▲</span> Dev Tracker
          </h1>
          <p className="mt-1 text-sm text-zinc-400">Log in to see your progress.</p>
        </div>
        <input name="email" type="email" required placeholder="Email" className="input" autoComplete="email" />
        <input
          name="password"
          type="password"
          required
          placeholder="Password"
          className="input"
          autoComplete="current-password"
        />
        {state?.error && <p className="text-sm text-red-400">{state.error}</p>}
        <button disabled={pending} className="btn-primary w-full">
          {pending ? "Logging in…" : "Log in"}
        </button>
      </form>
    </main>
  );
}
