import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Consulta Directa — Participación Ciudadana Verificada",
  description:
    "Plataforma de participación ciudadana y presupuesto participativo verificado para México. Vota, verifica y da seguimiento a los compromisos de tu gobierno.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
