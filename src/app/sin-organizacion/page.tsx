import { requireUser } from "@/lib/auth";
import { logout } from "@/app/login/actions";

export default async function SinOrganizacion() {
  await requireUser();
  return <main className="mx-auto mt-20 max-w-md rounded-xl border bg-white p-8">
    <h1 className="text-2xl font-semibold">Sin organización asignada</h1>
    <p className="mt-4 text-slate-600">Solicita acceso al administrador de la plataforma.</p>
    <form action={logout}><button className="mt-5 text-blue-700 underline">Cerrar sesión</button></form>
  </main>;
}
