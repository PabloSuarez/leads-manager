"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const emailSchema = z.email().max(254);

export async function login(form: FormData) {
  const email = emailSchema.safeParse(form.get("email"));
  const password = form.get("password");
  if (!email.success || typeof password !== "string" || !password) redirect("/login?error=1");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email: email.data, password });
  if (error) redirect("/login?error=1");
  redirect("/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export async function requestReset(form: FormData) {
  const email = emailSchema.safeParse(form.get("email"));
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if (!email.success || !site) redirect("/recuperar?error=1");
  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(email.data, { redirectTo: `${site.replace(/\/$/, "")}/auth/callback` });
  redirect("/recuperar?enviado=1");
}

export async function updatePassword(form: FormData) {
  const password = form.get("password");
  if (typeof password !== "string" || password.length < 8 || password.length > 128) redirect("/nueva-contrasena?error=1");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect("/nueva-contrasena?error=1");
  redirect("/dashboard");
}
