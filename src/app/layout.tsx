import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRM | Gestión de clientes",
  description: "Espacio de trabajo para empresas de servicios",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="es"><body>{children}</body></html>;
}
