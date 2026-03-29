import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { CommandMenu } from "@/components/command-menu";
import { Toaster } from "sonner";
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
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <CommandMenu />
          <Toaster
            position="bottom-right"
            richColors
            duration={4000}
            toastOptions={{
              style: {
                // Emil: toasts enter from bottom with ease-out
                animationTimingFunction: "var(--ease-out)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
