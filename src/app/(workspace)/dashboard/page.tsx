import Link from "next/link";
import { requireOrganization } from "@/lib/auth";

export default async function Dashboard() {
  const { supabase, membership } = await requireOrganization();
  const count = async (status?: string) => {
    let query = supabase.from("contacts").select("*", { count: "exact", head: true }).eq("organization_id", membership.organization_id).is("archived_at", null);
    if (status) query = query.eq("status", status);
    const result = await query;
    if (result.error) throw new Error("No se pudieron cargar las métricas.");
    return result.count ?? 0;
  };
  const [contacts, leads, clients] = await Promise.all([count(), count("lead"), count("client")]);
  return <><h1 className="text-2xl font-semibold">Panel</h1><p className="mt-2 text-slate-600">Resumen de tu organización</p>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {[["Contactos", contacts, "/contacts"], ["Leads activos", leads, "/contacts?status=lead"], ["Clientes activos", clients, "/contacts?status=client"]].map(([label, value, href]) =>
        <Link key={label} href={String(href)} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-600">{label}</p><p className="mt-3 text-3xl font-semibold">{value}</p></Link>)}
    </div>
    <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6"><h2 className="font-semibold">Próximamente</h2><p className="mt-2 text-sm text-slate-600">Casos, tareas y actividad reciente estarán disponibles cuando se implementen esos módulos.</p></section>
  </>;
}
