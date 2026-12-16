import Link from "next/link";
import { saveContact } from "./actions";
import type { ContactFormValues } from "./schema";

export function ContactForm({ contact, error }: { contact?: ContactFormValues; error?: string }) {
  const save = saveContact.bind(null, contact?.id ?? null);
  return <form action={save} className="grid gap-5 rounded-xl border border-slate-200 bg-white p-6">
    {error && <p role="alert" className="text-sm text-red-700">No se pudo guardar. Comprueba los campos y que el usuario asignado pertenezca a la organización.</p>}
    <div className="grid gap-5 md:grid-cols-2">
      <label>Tipo<select name="kind" defaultValue={contact?.kind ?? "person"}><option value="person">Persona</option><option value="company">Empresa</option></select></label>
      <label>Estado<select name="status" defaultValue={contact?.status ?? "contact"}><option value="contact">Contacto</option><option value="lead">Lead</option><option value="client">Cliente</option></select></label>
      <label>Nombre<input name="first_name" maxLength={100} defaultValue={contact?.first_name} /></label>
      <label>Apellidos<input name="last_name" maxLength={100} defaultValue={contact?.last_name} /></label>
      <label>Empresa<input name="company_name" maxLength={200} defaultValue={contact?.company_name} /></label>
      <label>Correo electrónico<input name="email" type="email" maxLength={254} defaultValue={contact?.email} /></label>
      <label>Teléfono<input name="phone" maxLength={50} defaultValue={contact?.phone} /></label>
      <label>País<input name="country" maxLength={100} defaultValue={contact?.country} /></label>
      <label>Dirección<input name="address" maxLength={500} defaultValue={contact?.address} /></label>
      <label>Etiquetas (separadas por comas)<input name="tags" maxLength={500} defaultValue={contact?.tags.join(", ")} /></label>
      <label>Usuario asignado (UUID)<input name="assigned_user_id" defaultValue={contact?.assigned_user_id ?? ""} /></label>
    </div>
    <p className="text-sm text-slate-600">Indica el nombre para una persona o la empresa para una organización. El usuario asignado debe pertenecer a esta organización.</p>
    <label>Notas<textarea name="notes" rows={4} maxLength={5000} defaultValue={contact?.notes} /></label>
    <div className="flex items-center gap-4"><button className="rounded-md bg-blue-700 px-4 py-2 font-semibold text-white">Guardar</button><Link href="/contacts" className="text-sm text-slate-600 underline">Cancelar</Link></div>
  </form>;
}
