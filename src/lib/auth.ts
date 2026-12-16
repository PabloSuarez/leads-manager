import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export { canWrite } from "@/lib/permissions";

export async function requireUser() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login");
  return { supabase, user };
}

export async function requireOrganization() {
  const { supabase, user } = await requireUser();
  const { data: membership, error } = await supabase.from("memberships")
    .select("organization_id, role, organizations(name)")
    .eq("user_id", user.id).order("created_at").limit(1).maybeSingle();
  if (error) throw new Error("No se pudo cargar la organización.");
  if (!membership) redirect("/sin-organizacion");
  return { supabase, user, membership };
}

