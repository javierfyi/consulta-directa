"use client";

import Link from "next/link";
import {
  Vote,
  Users,
  Clock,
  MapPin,
  ArrowRight,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  activeConsultas,
  closedConsultas,
  formatConsultaType,
  formatNumber,
  formatCurrency,
} from "@/lib/mock-data";

export default function ConsultasPage() {
  return (
    <div className="container py-8 animate-page-enter">
      <div className="mb-6">
        <h1 className="text-lg font-semibold mb-1">Consultas</h1>
        <p className="text-sm text-muted-foreground">
          Explora las consultas ciudadanas y presupuestos participativos.
        </p>
      </div>

      <Tabs defaultValue="activas" className="w-full">
        <div className="flex items-center justify-between mb-4">
          <TabsList className="h-8">
            <TabsTrigger value="activas" className="text-xs h-7">
              Activas ({activeConsultas.length})
            </TabsTrigger>
            <TabsTrigger value="cerradas" className="text-xs h-7">
              Cerradas ({closedConsultas.length})
            </TabsTrigger>
          </TabsList>
          <Button variant="outline" size="sm" className="h-8 text-xs">
            <Filter className="h-3.5 w-3.5 mr-1.5" />
            Filtrar
          </Button>
        </div>

        <TabsContent value="activas" className="mt-0">
          <div className="grid md:grid-cols-2 gap-3">
            {activeConsultas.map((consulta) => (
              <Card key={consulta.id} className="flex flex-col">
                <CardHeader className="pb-3">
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
                  <CardTitle className="text-sm font-medium leading-snug">
                    {consulta.titulo}
                  </CardTitle>
                  <CardDescription className="text-xs line-clamp-2">
                    {consulta.descripcion}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pb-3">
                  {consulta.presupuesto && (
                    <p className="text-xs text-muted-foreground mb-2">
                      Presupuesto: {formatCurrency(consulta.presupuesto)}
                    </p>
                  )}
                  <div className="space-y-1.5">
                    {consulta.opciones.map((opcion) => {
                      const pct =
                        consulta.totalVotos > 0
                          ? (opcion.votos / consulta.totalVotos) * 100
                          : 0;
                      return (
                        <div key={opcion.id}>
                          <div className="flex justify-between text-[10px] mb-0.5">
                            <span className="text-muted-foreground truncate mr-2">
                              {opcion.titulo}
                            </span>
                            <span className="text-muted-foreground shrink-0">
                              {pct.toFixed(0)}%
                            </span>
                          </div>
                          <div className="h-1 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full bg-foreground/20"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
                <CardFooter className="mt-auto pt-0 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-0.5">
                      <Users className="h-3 w-3" />
                      {formatNumber(consulta.totalVotos)} votos
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Clock className="h-3 w-3" />
                      Cierra{" "}
                      {new Date(consulta.fechaFin).toLocaleDateString("es-MX", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>
                  <Button size="sm" className="h-7 text-xs px-3" asChild>
                    <Link href={`/votar/${consulta.id}`}>
                      <Vote className="h-3 w-3 mr-1" />
                      Votar
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="cerradas" className="mt-0">
          <div className="space-y-2">
            {closedConsultas.map((result) => (
              <Link
                key={result.id}
                href={`/resultados/${result.id}`}
                className="flex items-center justify-between p-3 rounded-md border hover:bg-accent/50 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`h-2 w-2 rounded-full shrink-0 ${
                      result.estado === "COMPLETADO"
                        ? "bg-emerald-500"
                        : result.estado === "EN_PROGRESO"
                        ? "bg-amber-500"
                        : "bg-muted-foreground"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {result.titulo}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {result.municipio} · {result.resultado} ·{" "}
                      {formatNumber(result.totalVotos)} votos
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
