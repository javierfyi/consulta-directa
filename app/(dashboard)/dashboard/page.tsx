"use client";

import Link from "next/link";
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Shield,
  ArrowRight,
  TrendingUp,
  Vote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  closedConsultas,
  platformStats,
  formatNumber,
  formatCompromisoStatus,
} from "@/lib/mock-data";

export default function DashboardPage() {
  const allCompromisos = closedConsultas.flatMap((c) =>
    c.compromisos.map((comp) => ({ ...comp, consulta: c.titulo }))
  );

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex w-56 flex-col border-r bg-card">
        <div className="flex items-center gap-2 h-12 px-4 border-b">
          <BarChart3 className="h-4 w-4" />
          <span className="text-sm font-semibold">Dashboard</span>
        </div>
        <nav className="flex-1 p-2 space-y-0.5">
          {[
            { icon: BarChart3, label: "Resumen", href: "/dashboard", active: true },
            { icon: CheckCircle2, label: "Compromisos", href: "/dashboard/compromisos", active: false },
            { icon: Shield, label: "Verificación", href: "/dashboard/verificacion", active: false },
            { icon: TrendingUp, label: "Estadísticas", href: "/dashboard/estadisticas", active: false },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors ${
                item.active
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-2 border-t">
          <div className="flex items-center justify-between px-3 py-1.5">
            <Link href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              ← Volver al inicio
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1">
        <header className="flex items-center justify-between h-12 px-4 md:px-6 border-b">
          <h1 className="text-sm font-semibold">
            Dashboard de Resultados y Compromisos
          </h1>
        </header>

        <div className="p-4 md:p-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              {
                label: "Consultas completadas",
                value: closedConsultas.length.toString(),
                icon: Vote,
              },
              {
                label: "Compromisos activos",
                value: allCompromisos
                  .filter((c) => c.estado !== "COMPLETADO")
                  .length.toString(),
                icon: Clock,
              },
              {
                label: "Compromisos cumplidos",
                value: allCompromisos
                  .filter((c) => c.estado === "COMPLETADO")
                  .length.toString(),
                icon: CheckCircle2,
              },
              {
                label: "Verificabilidad",
                value: `${platformStats.tasaVerificacion}%`,
                icon: Shield,
              },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-muted-foreground">
                      {stat.label}
                    </span>
                    <stat.icon className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                  <p className="text-xl font-semibold">{stat.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="compromisos">
            <TabsList className="h-8">
              <TabsTrigger value="compromisos" className="text-xs h-7">
                Compromisos
              </TabsTrigger>
              <TabsTrigger value="resultados" className="text-xs h-7">
                Resultados
              </TabsTrigger>
            </TabsList>

            <TabsContent value="compromisos" className="mt-4">
              <div className="space-y-1.5">
                {allCompromisos.map((compromiso, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-md border"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {compromiso.estado === "COMPLETADO" ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      ) : compromiso.estado === "EN_PROGRESO" ? (
                        <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                      ) : (
                        <Clock className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-medium truncate">
                          {compromiso.descripcion}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {compromiso.consulta}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      {compromiso.progreso > 0 && compromiso.progreso < 100 && (
                        <div className="flex items-center gap-1.5">
                          <div className="w-16 h-1 rounded-full bg-muted overflow-hidden">
                            <div
                              className="h-full rounded-full bg-amber-500"
                              style={{ width: `${compromiso.progreso}%` }}
                            />
                          </div>
                          <span className="text-[10px] text-muted-foreground">
                            {compromiso.progreso}%
                          </span>
                        </div>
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
            </TabsContent>

            <TabsContent value="resultados" className="mt-4">
              <div className="space-y-1.5">
                {closedConsultas.map((result) => (
                  <div
                    key={result.id}
                    className="flex items-center justify-between p-3 rounded-md border"
                  >
                    <div className="flex items-center gap-2 min-w-0">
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
                        <p className="text-xs font-medium truncate">
                          {result.titulo}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {result.municipio} ·{" "}
                          {formatNumber(result.totalVotos)} votos ·{" "}
                          {result.resultado}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0 ml-2">
                      <div className="hidden sm:flex items-center gap-1 p-1.5 rounded bg-muted/50 text-[10px] font-mono text-muted-foreground">
                        <Shield className="h-3 w-3" />
                        {result.merkleRoot.slice(0, 12)}...
                      </div>
                      <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2">
                        <ArrowRight className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
