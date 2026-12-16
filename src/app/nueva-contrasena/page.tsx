import { updatePassword } from "@/app/login/actions";
import { requireUser } from "@/lib/auth";

export default async function NuevaContrasena({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireUser();
  const { error } = await searchParams;
  return <main className="mx-auto mt-20 max-w-md rounded-xl border bg-white p-8">
    <h1 className="text-2xl font-semibold">Nueva contraseña</h1>
    {error && <p role="alert" className="mt-4 text-sm text-red-700">No se pudo actualizar la contraseña.</p>}
    <form action={updatePassword} className="mt-6 grid gap-4">
      <label>Contraseña nueva<input name="password" type="password" minLength={8} maxLength={128} required autoComplete="new-password" /></label>
      <button className="rounded-md bg-blue-700 px-4 py-2 font-semibold text-white">Guardar</button>
    </form>
  </main>;
}
