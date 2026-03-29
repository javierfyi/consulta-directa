"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Vote,
  BarChart3,
  Shield,
  Home,
  Search,
  Users,
  Settings,
  FileText,
} from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const navigate = (path: string) => {
    setOpen(false);
    router.push(path);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Buscar consultas, resultados, acciones..." />
      <CommandList>
        <CommandEmpty>No se encontraron resultados.</CommandEmpty>
        <CommandGroup heading="Navegación">
          <CommandItem onSelect={() => navigate("/")}>
            <Home className="mr-2 h-4 w-4" />
            Inicio
          </CommandItem>
          <CommandItem onSelect={() => navigate("/consultas")}>
            <Vote className="mr-2 h-4 w-4" />
            Consultas activas
          </CommandItem>
          <CommandItem onSelect={() => navigate("/resultados")}>
            <BarChart3 className="mr-2 h-4 w-4" />
            Resultados
          </CommandItem>
          <CommandItem onSelect={() => navigate("/verificar")}>
            <Shield className="mr-2 h-4 w-4" />
            Verificar mi voto
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Administración">
          <CommandItem onSelect={() => navigate("/admin")}>
            <Settings className="mr-2 h-4 w-4" />
            Panel de administración
          </CommandItem>
          <CommandItem onSelect={() => navigate("/admin/consultas")}>
            <FileText className="mr-2 h-4 w-4" />
            Gestionar consultas
          </CommandItem>
          <CommandItem onSelect={() => navigate("/admin/ciudadanos")}>
            <Users className="mr-2 h-4 w-4" />
            Ciudadanos verificados
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Consultas activas">
          <CommandItem
            onSelect={() => navigate("/votar/cp-2026-qro-001")}
          >
            <Search className="mr-2 h-4 w-4" />
            Presupuesto Participativo 2026 — Colonia Centro
          </CommandItem>
          <CommandItem
            onSelect={() => navigate("/votar/cc-2026-gdl-002")}
          >
            <Search className="mr-2 h-4 w-4" />
            Consulta sobre movilidad sustentable
          </CommandItem>
          <CommandItem
            onSelect={() => navigate("/votar/en-2026-mty-003")}
          >
            <Search className="mr-2 h-4 w-4" />
            Prioridades de seguridad pública — Zona Poniente
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
