"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Vote,
  BarChart3,
  Shield,
  Menu,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/consultas", label: "Consultas" },
  { href: "/resultados", label: "Resultados" },
  { href: "/verificar", label: "Verificar voto", icon: Shield },
];

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-12 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold text-sm"
            >
              <Vote className="h-4 w-4" />
              <span>Consulta Directa</span>
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors",
                    pathname === item.href
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                  )}
                >
                  {item.icon && <item.icon className="h-3.5 w-3.5" />}
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="hidden sm:flex h-8 w-auto px-2 text-xs text-muted-foreground"
              onClick={() => {
                document.dispatchEvent(
                  new KeyboardEvent("keydown", { key: "k", metaKey: true })
                );
              }}
            >
              <Search className="h-3.5 w-3.5 mr-1.5" />
              Buscar...
              <kbd className="pointer-events-none ml-2 inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex h-8 text-xs"
              asChild
            >
              <Link href="/admin">
                <BarChart3 className="h-3.5 w-3.5 mr-1" />
                Admin
              </Link>
            </Button>
            <Button size="sm" className="hidden md:flex h-8 text-xs" asChild>
              <Link href="/votar">Votar</Link>
            </Button>

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden h-8 w-8">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-4">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-sm">
                    <Vote className="h-4 w-4" />
                    Consulta Directa
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-4 flex flex-col gap-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                        pathname === item.href
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                      )}
                    >
                      {item.icon && <item.icon className="h-4 w-4" />}
                      {item.label}
                    </Link>
                  ))}
                  <Separator className="my-2" />
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
                  >
                    <BarChart3 className="h-4 w-4" />
                    Administración
                  </Link>
                  <Link
                    href="/votar"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground"
                  >
                    <Vote className="h-4 w-4" />
                    Votar ahora
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t py-6">
        <div className="container flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
          <p>Consulta Directa — Participación ciudadana verificada</p>
          <div className="flex gap-4">
            <Link
              href="/privacidad"
              className="hover:text-foreground transition-colors"
            >
              Privacidad
            </Link>
            <Link
              href="/transparencia"
              className="hover:text-foreground transition-colors"
            >
              Transparencia
            </Link>
            <Link
              href="/verificar"
              className="hover:text-foreground transition-colors"
            >
              Verificar voto
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
