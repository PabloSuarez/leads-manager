import { redirect } from "next/navigation";
import { canWrite, requireOrganization } from "@/lib/auth";
import { ContactForm } from "@/features/contacts/form";

export default async function NewContact({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { membership } = await requireOrganization();
  if (!canWrite(membership.role)) redirect("/contacts");
  const { error } = await searchParams;
  return <><h1 className="mb-6 text-2xl font-semibold">Nuevo contacto</h1><ContactForm error={error} /></>;
}
