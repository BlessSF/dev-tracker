"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "./supabase/server";
import type { SystemStatus } from "./types";

const STATUSES: SystemStatus[] = ["active", "paused", "done"];
const HEX = /^#[0-9a-fA-F]{6}$/;

function text(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

export type FormState = { error?: string } | undefined;

// ---------- Auth ----------
export async function signIn(_prev: FormState, formData: FormData): Promise<FormState> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: text(formData, "email"),
    password: text(formData, "password"),
  });
  if (error) return { error: error.message };
  redirect("/");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

// ---------- Systems ----------
export async function createSystem(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = text(formData, "name");
  const description = text(formData, "description") || null;
  const color = text(formData, "color");
  if (!name) return { error: "Give your system a name." };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("systems")
    .insert({ name, description, color: HEX.test(color) ? color : "#6366f1" })
    .select("id")
    .single();
  if (error) return { error: error.message };

  revalidatePath("/");
  redirect(`/systems/${data.id}`);
}

export async function updateSystemStatus(id: string, status: SystemStatus) {
  if (!STATUSES.includes(status)) return;
  const supabase = await createClient();
  await supabase.from("systems").update({ status }).eq("id", id);
  revalidatePath("/");
  revalidatePath(`/systems/${id}`);
}

export async function deleteSystem(id: string) {
  const supabase = await createClient();
  await supabase.from("systems").delete().eq("id", id);
  revalidatePath("/");
  redirect("/");
}

// ---------- Tasks ----------
export async function addTask(systemId: string, formData: FormData) {
  const title = text(formData, "title");
  if (!title) return;
  const supabase = await createClient();
  await supabase.from("tasks").insert({ system_id: systemId, title });
  revalidatePath(`/systems/${systemId}`);
  revalidatePath("/");
}

export async function toggleTask(taskId: string, systemId: string, done: boolean) {
  const supabase = await createClient();
  await supabase
    .from("tasks")
    .update({ done, completed_at: done ? new Date().toISOString() : null })
    .eq("id", taskId);
  revalidatePath(`/systems/${systemId}`);
  revalidatePath("/");
  revalidatePath("/history");
}

export async function deleteTask(taskId: string, systemId: string) {
  const supabase = await createClient();
  await supabase.from("tasks").delete().eq("id", taskId);
  revalidatePath(`/systems/${systemId}`);
  revalidatePath("/");
  revalidatePath("/history");
}
