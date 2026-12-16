import Link from "next/link";
import { requestReset } from "@/app/login/actions";

export default async function Recuperar({ searchParams }: { searchParams: Promise<{ enviado?: string; error?: string }> }) {
  const { enviado, error } = await searchParams;
  return <main className="mx-auto mt-20 max-w-md rounded-xl border bg-white p-8">
    <h1 className="text-2xl font-semibold">Recuperar contraseña</h1>
    {enviado && <p className="mt-4 text-sm">Si existe una cuenta, recibirás instrucciones por correo.</p>}
    {error && <p role="alert" className="mt-4 text-sm text-red-700">Comprueba el correo y la configuración del sitio.</p>}
    <form action={requestReset} className="mt-6 grid gap-4">
      <label>Correo electrónico<input name="email" type="email" required /></label>
      <button className="rounded-md bg-blue-700 px-4 py-2 font-semibold text-white">Enviar instrucciones</button>
    </form>
    <Link href="/login" className="mt-5 inline-block text-sm text-blue-700 underline">Volver a iniciar sesión</Link>
  </main>;
}
