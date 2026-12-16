import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { archiveContact } from "@/features/contacts/actions";
import { getContact } from "@/features/contacts/get-contact";
import { canWrite } from "@/lib/auth";

export default async function ArchiveContact({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { contact, membership } = await getContact(id);
  if (!canWrite(membership.role)) redirect("/contacts");
  if (contact.archived_at) notFound();
  return <section className="max-w-lg rounded-xl border border-slate-200 bg-white p-6">
    <h1 className="text-xl font-semibold">¿Archivar contacto?</h1>
    <p className="mt-3 text-sm text-slate-600">El contacto dejará de aparecer en la lista, pero no se eliminará.</p>
    <div className="mt-6 flex items-center gap-4"><form action={archiveContact.bind(null, id)}><button className="rounded-md bg-red-700 px-4 py-2 text-sm font-semibold text-white">Confirmar archivo</button></form><Link className="text-sm text-blue-700 underline" href={`/contacts/${id}`}>Cancelar</Link></div>
  </section>;
}
