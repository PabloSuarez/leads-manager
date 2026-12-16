import { notFound } from "next/navigation";
import { z } from "zod";
import { requireOrganization } from "@/lib/auth";

export async function getContact(id: string) {
  const { supabase, membership } = await requireOrganization();
  if (!z.uuid().safeParse(id).success) notFound();
  const { data, error } = await supabase.from("contacts").select("*")
    .eq("organization_id", membership.organization_id).eq("id", id).maybeSingle();
  if (error) throw new Error("No se pudo cargar el contacto.");
  if (!data) notFound();
  return { contact: data, membership };
}
