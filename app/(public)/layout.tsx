import Link from "next/link";
import { Vote, BarChart3, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Vote className="h-6 w-6" />
            <span>Consulta Directa</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link
              href="/"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Inicio
            </Link>
            <Link
              href="/consultas"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Consultas
            </Link>
            <Link
              href="/resultados"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Resultados
            </Link>
            <Link
              href="/verificar"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="flex items-center gap-1">
                <Shield className="h-4 w-4" />
                Verificar voto
              </span>
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin">
                <BarChart3 className="h-4 w-4 mr-1" />
                Admin
              </Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/votar">Votar ahora</Link>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t py-8 bg-muted/50">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            Consulta Directa — Participación ciudadana verificada para
            México
          </p>
          <div className="flex gap-4">
            <Link href="/privacidad" className="hover:text-foreground transition-colors">
              Privacidad
            </Link>
            <Link href="/transparencia" className="hover:text-foreground transition-colors">
              Transparencia
            </Link>
            <Link href="/verificar" className="hover:text-foreground transition-colors">
              Verificar voto
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
