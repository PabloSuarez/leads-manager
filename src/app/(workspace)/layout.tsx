import Link from "next/link";
import { logout } from "@/app/login/actions";
import { requireOrganization } from "@/lib/auth";

const navigation = [
  ["Panel", "/dashboard"], ["Contactos", "/contacts"], ["Leads", "/contacts?status=lead"], ["Clientes", "/contacts?status=client"],
];
const planned = ["Casos", "Tareas", "Comunicaciones", "Documentos", "Portal de cliente", "Configuración"];

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const { user, membership } = await requireOrganization();
  const organization = membership.organizations as unknown as { name: string } | null;
  return <div className="min-h-screen md:flex">
    <aside className="border-b border-slate-200 bg-slate-900 p-5 text-white md:min-h-screen md:w-60 md:shrink-0">
      <Link href="/dashboard" className="text-lg font-bold">CRM <span className="text-blue-300">Workspace</span></Link>
      <p className="mt-2 truncate text-sm text-slate-300">{organization?.name ?? "Organización"}</p>
      <nav aria-label="Navegación principal" className="mt-7 grid grid-cols-2 gap-1 md:grid-cols-1">
        {navigation.map(([label, href]) => <Link className="rounded-md px-3 py-2 text-sm hover:bg-slate-800" href={href} key={label}>{label}</Link>)}
        {planned.map((label) => <span className="rounded-md px-3 py-2 text-sm text-slate-400" key={label}>{label} <small>· Próximamente</small></span>)}
      </nav>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-6 py-4">
        <span className="text-sm text-slate-600">{organization?.name ?? "Organización"} · {membership.role}</span>
        <div className="flex items-center gap-4 text-sm"><span className="truncate">{user.email}</span><form action={logout}><button className="text-blue-700 underline">Cerrar sesión</button></form></div>
      </header>
      <main className="mx-auto max-w-6xl p-5 md:p-8">{children}</main>
    </div>
  </div>;
}
