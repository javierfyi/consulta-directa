"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Vote,
  Shield,
  MapPin,
  Users,
  Clock,
  CheckCircle2,
  Copy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  activeConsultas,
  formatConsultaType,
  formatNumber,
  formatCurrency,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Step = "select" | "confirm" | "receipt";

export default function VotarConsultaPage({
  params,
}: {
  params: { id: string };
}) {
  const consulta = activeConsultas.find((c) => c.id === params.id) ?? activeConsultas[0];
  const [selected, setSelected] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("select");
  const mockReceipt = "e7a3f1c9d2b5e8f4a1c7d3b6e9f2a5c8d1b4e7f3a6c9d2b5e8f1a4c7d3b6e9f2";

  if (step === "receipt") {
    return (
      <div className="container py-8 max-w-lg animate-page-enter">
        <Card>
          <CardHeader className="pb-3 text-center">
            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            </div>
            <CardTitle className="text-sm font-medium">
              Voto registrado
            </CardTitle>
            <CardDescription className="text-xs">
              Tu voto fue registrado exitosamente y agregado al árbol de Merkle
              de esta consulta.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-md bg-muted/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-muted-foreground">
                  Comprobante de voto
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 text-[10px] px-2"
                  onClick={() => navigator.clipboard.writeText(mockReceipt)}
                >
                  <Copy className="h-3 w-3 mr-1" />
                  Copiar
                </Button>
              </div>
              <p className="text-[10px] font-mono text-muted-foreground break-all">
                {mockReceipt}
              </p>
            </div>
            <div className="flex items-start gap-2 p-3 rounded-md border">
              <Shield className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
              <p className="text-[10px] text-muted-foreground">
                Guarda este comprobante. Cuando la consulta cierre, podrás
                usarlo para verificar que tu voto fue contado sin revelar tu
                identidad ni tu selección.
              </p>
            </div>
            <div className="flex gap-2 justify-center pt-2">
              <Button size="sm" className="h-8 text-xs" asChild>
                <Link href="/verificar">Verificar voto</Link>
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-xs"
                asChild
              >
                <Link href="/">Volver al inicio</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-8 max-w-lg animate-page-enter">
      <Button
        variant="ghost"
        size="sm"
        className="h-7 text-xs mb-4 -ml-2"
        asChild
      >
        <Link href="/votar">
          <ArrowLeft className="h-3 w-3 mr-1" />
          Volver
        </Link>
      </Button>

      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1.5">
          <Badge
            variant="secondary"
            className="text-[10px] font-medium px-1.5 py-0"
          >
            {formatConsultaType(consulta.tipo)}
          </Badge>
          <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
            <MapPin className="h-3 w-3" />
            {consulta.municipio}
          </span>
        </div>
        <h1 className="text-lg font-semibold mb-1">{consulta.titulo}</h1>
        <p className="text-xs text-muted-foreground">{consulta.descripcion}</p>
        <div className="flex items-center gap-3 text-[10px] text-muted-foreground mt-2">
          <span className="flex items-center gap-0.5">
            <Users className="h-3 w-3" />
            {formatNumber(consulta.totalVotos)} votos
          </span>
          <span className="flex items-center gap-0.5">
            <Clock className="h-3 w-3" />
            Cierra{" "}
            {new Date(consulta.fechaFin).toLocaleDateString("es-MX", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
          {consulta.presupuesto && (
            <span>{formatCurrency(consulta.presupuesto)}</span>
          )}
        </div>
      </div>

      <Separator className="mb-4" />

      {step === "select" && (
        <>
          <p className="text-xs font-medium mb-3">Selecciona tu opción</p>
          <div className="space-y-2 mb-4">
            {consulta.opciones.map((opcion) => (
              <button
                key={opcion.id}
                onClick={() => setSelected(opcion.id)}
                className={cn(
                  "w-full text-left p-3 rounded-md border transition-colors",
                  selected === opcion.id
                    ? "border-foreground bg-accent"
                    : "hover:bg-accent/50"
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm">{opcion.titulo}</span>
                  <div
                    className={cn(
                      "h-4 w-4 rounded-full border-2 transition-colors",
                      selected === opcion.id
                        ? "border-foreground bg-foreground"
                        : "border-muted-foreground"
                    )}
                  >
                    {selected === opcion.id && (
                      <div className="h-full w-full flex items-center justify-center">
                        <div className="h-1.5 w-1.5 rounded-full bg-background" />
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
          <Button
            size="sm"
            className="h-8 text-xs w-full"
            disabled={!selected}
            onClick={() => setStep("confirm")}
          >
            <Vote className="h-3.5 w-3.5 mr-1.5" />
            Continuar
          </Button>
        </>
      )}

      {step === "confirm" && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              Confirmar voto
            </CardTitle>
            <CardDescription className="text-xs">
              Revisa tu selección. Una vez confirmado, tu voto no podrá ser
              modificado.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-md bg-muted/50">
              <p className="text-[10px] text-muted-foreground mb-1">
                Tu selección
              </p>
              <p className="text-sm font-medium">
                {consulta.opciones.find((o) => o.id === selected)?.titulo}
              </p>
            </div>
            <div className="flex items-start gap-2 p-3 rounded-md border">
              <Shield className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
              <p className="text-[10px] text-muted-foreground">
                Tu voto será anónimo y se registrará como una hoja en el árbol
                de Merkle. Recibirás un comprobante para verificación.
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-xs flex-1"
                onClick={() => setStep("select")}
              >
                Cambiar selección
              </Button>
              <Button
                size="sm"
                className="h-8 text-xs flex-1"
                onClick={() => setStep("receipt")}
              >
                <Vote className="h-3.5 w-3.5 mr-1.5" />
                Confirmar voto
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
