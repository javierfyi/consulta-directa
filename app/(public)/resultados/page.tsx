"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Shield,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  closedConsultas,
  formatNumber,
  formatCompromisoStatus,
} from "@/lib/mock-data";

export default function ResultadosPage() {
  return (
    <div className="container py-8 animate-page-enter">
      <div className="mb-6">
        <h1 className="text-lg font-semibold mb-1">Resultados</h1>
        <p className="text-sm text-muted-foreground">
          Transparencia total. Cada resultado es verificable criptográficamente.
        </p>
      </div>

      <div className="space-y-4">
        {closedConsultas.map((consulta) => (
          <Card key={consulta.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      consulta.estado === "COMPLETADO"
                        ? "bg-emerald-500"
                        : consulta.estado === "EN_PROGRESO"
                        ? "bg-amber-500"
                        : "bg-muted-foreground"
                    }`}
                  />
                  <CardTitle className="text-sm font-medium">
                    {consulta.titulo}
                  </CardTitle>
                </div>
                <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                  <MapPin className="h-3 w-3" />
                  {consulta.municipio}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">
                {consulta.descripcion}
              </p>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                  {consulta.resultado}
                </Badge>
                <span className="text-muted-foreground">
                  {formatNumber(consulta.totalVotos)} votos
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground">
                  Cerrada{" "}
                  {new Date(consulta.fechaCierre).toLocaleDateString("es-MX", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              {/* Merkle root */}
              <div className="flex items-center gap-2 p-2 rounded-md bg-muted/50 text-[10px] font-mono">
                <Shield className="h-3 w-3 text-muted-foreground shrink-0" />
                <span className="text-muted-foreground truncate">
                  Merkle root: {consulta.merkleRoot}
                </span>
              </div>

              {/* Compromisos */}
              {consulta.compromisos.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium">
                    Seguimiento de compromisos
                  </p>
                  {consulta.compromisos.map((compromiso, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2 rounded-md border"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {compromiso.estado === "COMPLETADO" ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        ) : compromiso.estado === "EN_PROGRESO" ? (
                          <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                        ) : (
                          <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                        )}
                        <span className="text-xs truncate">
                          {compromiso.descripcion}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0 ml-2">
                        {compromiso.progreso > 0 &&
                          compromiso.progreso < 100 && (
                            <span className="text-[10px] text-muted-foreground">
                              {compromiso.progreso}%
                            </span>
                          )}
                        <Badge
                          variant="secondary"
                          className="text-[10px] px-1.5 py-0"
                        >
                          {formatCompromisoStatus(compromiso.estado)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs"
                  asChild
                >
                  <Link href={`/resultados/${consulta.id}`}>
                    Ver detalles completos
                    <ArrowRight className="h-3 w-3 ml-1" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
