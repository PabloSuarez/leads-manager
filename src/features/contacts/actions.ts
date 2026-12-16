"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { canWrite, requireOrganization } from "@/lib/auth";
import { contactSchema } from "./schema";

function parseContact(form: FormData) {
  const keys = ["kind", "first_name", "last_name", "company_name", "email", "phone", "address", "country", "notes", "tags", "status", "assigned_user_id"];
  return contactSchema.safeParse(Object.fromEntries(keys.map((key) => [key, form.get(key) ?? ""])));
}

export async function saveContact(id: string | null, form: FormData) {
  const { supabase, membership } = await requireOrganization();
  if (!canWrite(membership.role)) redirect("/contacts?error=permisos");
  if (id && !z.uuid().safeParse(id).success) redirect("/contacts?error=datos");
  const parsed = parseContact(form);
  const back = id ? `/contacts/${id}/editar` : "/contacts/nuevo";
  if (!parsed.success) redirect(`${back}?error=datos`);
  const query = id
    ? supabase.from("contacts").update(parsed.data).eq("id", id).eq("organization_id", membership.organization_id).is("archived_at", null)
    : supabase.from("contacts").insert({ ...parsed.data, organization_id: membership.organization_id });
  const { data, error } = await query.select("id").maybeSingle();
  if (error || !data) redirect(`${back}?error=guardar`);
  redirect(`/contacts/${data.id}?guardado=1`);
}

export async function archiveContact(id: string) {
  const { supabase, membership } = await requireOrganization();
  if (!canWrite(membership.role) || !z.uuid().safeParse(id).success) redirect("/contacts?error=permisos");
  const { data, error } = await supabase.from("contacts").update({ archived_at: new Date().toISOString() })
    .eq("organization_id", membership.organization_id).eq("id", id).is("archived_at", null).select("id").maybeSingle();
  if (error || !data) redirect("/contacts?error=archivar");
  redirect("/contacts?archivado=1");
}
