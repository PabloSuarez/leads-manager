import Link from "next/link";
import { login } from "./actions";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <main className="mx-auto mt-20 max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
    <p className="text-sm font-bold text-blue-700">CRM · ESPACIO DE TRABAJO</p>
    <h1 className="mt-4 text-2xl font-semibold">Iniciar sesión</h1>
    <p className="mt-2 text-sm text-slate-600">Accede con tu cuenta de organización.</p>
    {error && <p role="alert" className="mt-4 text-sm text-red-700">No se pudo iniciar sesión. Comprueba tus datos.</p>}
    <form action={login} className="mt-6 grid gap-4">
      <label>Correo electrónico<input name="email" type="email" required autoComplete="email" /></label>
      <label>Contraseña<input name="password" type="password" required autoComplete="current-password" /></label>
      <button className="rounded-md bg-blue-700 px-4 py-2 font-semibold text-white">Entrar</button>
    </form>
    <Link href="/recuperar" className="mt-5 inline-block text-sm text-blue-700 underline">¿Has olvidado tu contraseña?</Link>
  </main>;
}
