import Link from "next/link";
import { getContact } from "@/features/contacts/get-contact";
import { canWrite } from "@/lib/auth";

export default async function ContactDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ guardado?: string }> }) {
  const { id } = await params;
  const { guardado } = await searchParams;
  const { contact, membership } = await getContact(id);
  const name = contact.kind === "company" ? contact.company_name : `${contact.first_name} ${contact.last_name}`;
  const fields = [["Tipo", contact.kind === "person" ? "Persona" : "Empresa"], ["Estado", ({ contact: "Contacto", lead: "Lead", client: "Cliente" } as Record<string, string>)[contact.status]], ["Empresa", contact.company_name], ["Correo electrónico", contact.email], ["Teléfono", contact.phone], ["Dirección", contact.address], ["País", contact.country], ["Etiquetas", contact.tags.join(", ")], ["Usuario asignado", contact.assigned_user_id], ["Creado", new Date(contact.created_at).toLocaleDateString("es-ES")], ["Notas", contact.notes]];
  return <><Link href="/contacts" className="text-sm text-blue-700 underline">← Contactos</Link>
    <div className="mt-4 flex flex-wrap items-center justify-between gap-4"><h1 className="text-2xl font-semibold">{name}</h1>
      {canWrite(membership.role) && !contact.archived_at && <div className="flex gap-4 text-sm"><Link className="text-blue-700 underline" href={`/contacts/${id}/editar`}>Editar</Link><Link className="text-red-700 underline" href={`/contacts/${id}/archivar`}>Archivar</Link></div>}</div>
    {guardado && <p role="status" className="mt-4 text-sm text-green-700">Contacto guardado.</p>}
    {contact.archived_at && <p className="mt-4 text-sm text-slate-600">Este contacto está archivado.</p>}
    <dl className="mt-6 grid gap-5 rounded-xl border border-slate-200 bg-white p-6 sm:grid-cols-2">{fields.map(([label, value]) => <div key={label}><dt className="text-sm text-slate-500">{label}</dt><dd className="mt-1 whitespace-pre-wrap break-words">{value || "—"}</dd></div>)}</dl>
  </>;
}
