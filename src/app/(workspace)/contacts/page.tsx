import Link from "next/link";
import { canWrite, requireOrganization } from "@/lib/auth";

const pageSize = 20;
export default async function Contacts({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; page?: string; archivado?: string; error?: string }> }) {
  const params = await searchParams;
  const { supabase, membership } = await requireOrganization();
  const q = (params.q ?? "").slice(0, 100).replace(/[,%_().\\]/g, "").trim();
  const status = ["contact", "lead", "client"].includes(params.status ?? "") ? params.status : "";
  const parsedPage = Number(params.page);
  const page = Number.isSafeInteger(parsedPage) && parsedPage > 0 && parsedPage <= 10000 ? parsedPage : 1;
  let query = supabase.from("contacts").select("id, kind, first_name, last_name, company_name, email, status, created_at", { count: "exact" })
    .eq("organization_id", membership.organization_id).is("archived_at", null).order("created_at", { ascending: false }).range((page - 1) * pageSize, page * pageSize - 1);
  if (status) query = query.eq("status", status);
  if (q) query = query.or(`first_name.ilike.%${q}%,last_name.ilike.%${q}%,company_name.ilike.%${q}%,email.ilike.%${q}%`);
  const { data, count, error } = await query;
  if (error) throw new Error("No se pudieron cargar los contactos.");
  const url = (p: number) => `/contacts?${new URLSearchParams({ q, status: status ?? "", page: String(p) })}`;
  return <>
    <div className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-2xl font-semibold">Contactos</h1><p className="mt-1 text-sm text-slate-600">Personas y empresas de tu organización</p></div>
      {canWrite(membership.role) && <Link href="/contacts/nuevo" className="rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white">Nuevo contacto</Link>}</div>
    {params.archivado && <p role="status" className="mt-4 text-sm text-green-700">Contacto archivado.</p>}
    {params.error && <p role="alert" className="mt-4 text-sm text-red-700">No se pudo completar la operación.</p>}
    <form className="mt-6 flex flex-wrap items-end gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <label className="min-w-52 flex-1">Buscar<input name="q" defaultValue={q} placeholder="Nombre, empresa o correo" /></label>
      <label className="w-40">Estado<select name="status" defaultValue={status}><option value="">Todos</option><option value="contact">Contacto</option><option value="lead">Lead</option><option value="client">Cliente</option></select></label>
      <button className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold">Filtrar</button>
    </form>
    <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-left text-sm"><thead className="border-b bg-slate-50 text-slate-600"><tr><th className="p-4">Nombre</th><th className="p-4">Correo</th><th className="p-4">Estado</th><th className="p-4">Creado</th></tr></thead>
        <tbody>{data?.map((contact) => <tr key={contact.id} className="border-b last:border-0"><td className="p-4"><Link className="font-semibold text-blue-700 underline" href={`/contacts/${contact.id}`}>{contact.kind === "company" ? contact.company_name : `${contact.first_name} ${contact.last_name}`}</Link></td><td className="p-4">{contact.email || "—"}</td><td className="p-4">{({ contact: "Contacto", lead: "Lead", client: "Cliente" } as Record<string, string>)[contact.status]}</td><td className="p-4">{new Date(contact.created_at).toLocaleDateString("es-ES")}</td></tr>)}</tbody>
      </table>
      {!data?.length && <p className="p-6 text-sm text-slate-600">No hay contactos que coincidan con los filtros.</p>}
    </div>
    <div className="mt-4 flex items-center justify-between text-sm text-slate-600"><span>{count ?? 0} resultados · Página {page}</span><div className="flex gap-4">{page > 1 && <Link className="text-blue-700 underline" href={url(page - 1)}>Anterior</Link>}{page * pageSize < (count ?? 0) && <Link className="text-blue-700 underline" href={url(page + 1)}>Siguiente</Link>}</div></div>
  </>;
}
