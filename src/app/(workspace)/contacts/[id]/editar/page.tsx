import { notFound, redirect } from "next/navigation";
import { getContact } from "@/features/contacts/get-contact";
import { ContactForm } from "@/features/contacts/form";
import { canWrite } from "@/lib/auth";

export default async function EditContact({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { id } = await params;
  const { contact, membership } = await getContact(id);
  if (!canWrite(membership.role)) redirect("/contacts");
  if (contact.archived_at) notFound();
  const { error } = await searchParams;
  return <><h1 className="mb-6 text-2xl font-semibold">Editar contacto</h1><ContactForm contact={contact} error={error} /></>;
}
