"use client";

import Link from "next/link";
import {
  BarChart3,
  FileText,
  Users,
  Vote,
  Plus,
  ArrowRight,
  Settings,
  MapPin,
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
import { ThemeToggle } from "@/components/theme-toggle";
import {
  activeConsultas,
  closedConsultas,
  platformStats,
  formatNumber,
  formatCurrency,
} from "@/lib/mock-data";

export default function AdminPage() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden md:flex w-56 flex-col border-r bg-card">
        <div className="flex items-center gap-2 h-12 px-4 border-b">
          <Vote className="h-4 w-4" />
          <span className="text-sm font-semibold">Admin</span>
        </div>
        <nav className="flex-1 p-2 space-y-0.5">
          {[
            { icon: BarChart3, label: "Dashboard", href: "/admin", active: true },
            { icon: FileText, label: "Consultas", href: "/admin/consultas", active: false },
            { icon: Users, label: "Ciudadanos", href: "/admin/ciudadanos", active: false },
            { icon: MapPin, label: "Municipios", href: "/admin/municipios", active: false },
            { icon: Settings, label: "Configuración", href: "/admin/config", active: false },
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
            <span className="text-xs text-muted-foreground">Admin Municipal</span>
            <ThemeToggle />
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1">
        <header className="flex items-center justify-between h-12 px-4 md:px-6 border-b">
          <h1 className="text-sm font-semibold">Dashboard</h1>
          <Button size="sm" className="h-7 text-xs">
            <Plus className="h-3 w-3 mr-1" />
            Nueva consulta
          </Button>
        </header>

        <div className="p-4 md:p-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              {
                label: "Votos totales",
                value: formatNumber(platformStats.totalVotos),
                icon: Vote,
              },
              {
                label: "Consultas activas",
                value: activeConsultas.length.toString(),
                icon: FileText,
              },
              {
                label: "Ciudadanos verificados",
                value: formatNumber(platformStats.ciudadanosVerificados),
                icon: Users,
              },
              {
                label: "Municipios",
                value: platformStats.municipiosActivos.toString(),
                icon: MapPin,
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

          {/* Active consultas table */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-medium">Consultas activas</h2>
              <Button variant="ghost" size="sm" className="h-7 text-xs">
                Ver todas <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
            <div className="border rounded-md">
              <div className="hidden md:grid grid-cols-[1fr_120px_100px_80px_60px] gap-3 px-3 py-2 border-b bg-muted/30 text-[10px] font-medium text-muted-foreground">
                <span>Consulta</span>
                <span>Municipio</span>
                <span>Tipo</span>
                <span>Votos</span>
                <span></span>
              </div>
              {activeConsultas.map((consulta, i) => (
                <div
                  key={consulta.id}
                  className={`grid md:grid-cols-[1fr_120px_100px_80px_60px] gap-1 md:gap-3 px-3 py-2.5 items-center ${
                    i < activeConsultas.length - 1 ? "border-b" : ""
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium truncate">
                      {consulta.titulo}
                    </p>
                    <p className="text-[10px] text-muted-foreground md:hidden">
                      {consulta.municipio} · {formatNumber(consulta.totalVotos)} votos
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground hidden md:block">
                    {consulta.municipio}
                  </span>
                  <span className="hidden md:block">
                    <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                      {consulta.tipo === "PRESUPUESTO_PARTICIPATIVO"
                        ? "Presupuesto"
                        : consulta.tipo === "CONSULTA_CIUDADANA"
                        ? "Consulta"
                        : "Encuesta"}
                    </Badge>
                  </span>
                  <span className="text-xs text-muted-foreground hidden md:block">
                    {formatNumber(consulta.totalVotos)}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 text-[10px] px-2 hidden md:flex"
                  >
                    Editar
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Recent results */}
          <div>
            <h2 className="text-sm font-medium mb-3">Resultados recientes</h2>
            <div className="space-y-1.5">
              {closedConsultas.map((result) => (
                <div
                  key={result.id}
                  className="flex items-center justify-between p-2.5 rounded-md border"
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
                        {result.municipio} · {result.resultado}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="h-6 text-[10px] px-2 shrink-0">
                    Detalles
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
