import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <p className="text-sm font-medium text-muted-foreground mb-1">404</p>
        <h1 className="text-lg font-semibold mb-2">Página no encontrada</h1>
        <p className="text-sm text-muted-foreground mb-4 max-w-xs mx-auto">
          La página que buscas no existe o fue movida.
        </p>
        <Button size="sm" variant="outline" className="h-8 text-xs" asChild>
          <Link href="/">
            <ArrowLeft className="h-3.5 w-3.5 mr-1.5" />
            Volver al inicio
          </Link>
        </Button>
      </div>
    </div>
  );
}
