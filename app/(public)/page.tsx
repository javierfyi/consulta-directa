"use client";

import Link from "next/link";
import {
  Vote,
  Shield,
  BarChart3,
  Users,
  CheckCircle2,
  ArrowRight,
  Clock,
  MapPin,
  Fingerprint,
  Eye,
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
import { Separator } from "@/components/ui/separator";
import {
  activeConsultas,
  closedConsultas,
  platformStats,
  formatConsultaType,
  formatNumber,
  formatCurrency,
} from "@/lib/mock-data";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b">
        <div className="container py-16 md:py-24">
          <div className="max-w-2xl">
            <p className="text-sm text-muted-foreground mb-3">
              Plataforma de participación ciudadana verificada
            </p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-balance">
              Decide el futuro de tu comunidad con transparencia total
            </h1>
            <p className="text-sm md:text-base text-muted-foreground mb-6 max-w-xl leading-relaxed">
              Cada voto es anónimo, verificable criptográficamente y registrado
              en un árbol de Merkle. Presupuesto participativo, consultas
              ciudadanas y seguimiento de compromisos.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button size="sm" className="h-8 text-xs" asChild>
                <Link href="/votar">
                  <Vote className="h-3.5 w-3.5 mr-1.5" />
                  Participar ahora
                </Link>
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-xs"
                asChild
              >
                <Link href="/verificar">
                  <Shield className="h-3.5 w-3.5 mr-1.5" />
                  Verificar mi voto
                </Link>
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="h-8 text-xs"
                asChild
              >
                <Link href="/resultados">
                  Ver resultados
                  <ArrowRight className="h-3.5 w-3.5 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b bg-muted/30">
        <div className="container py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { value: formatNumber(platformStats.totalVotos), label: "Votos verificados" },
              { value: platformStats.consultasRealizadas.toString(), label: "Consultas realizadas" },
              { value: platformStats.municipiosActivos.toString(), label: "Municipios activos" },
              { value: `${platformStats.tasaVerificacion}%`, label: "Tasa de verificación" },
            ].map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="text-lg md:text-xl font-semibold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="container py-12 md:py-16">
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-1">¿Cómo funciona?</h2>
          <p className="text-sm text-muted-foreground">
            Tres pasos para hacer que tu voz cuente.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: Fingerprint,
              title: "Verifica tu identidad",
              description:
                "Valida tu CURP de forma segura. Tus datos se convierten en un hash criptográfico — nunca almacenamos información personal en texto plano.",
            },
            {
              icon: Vote,
              title: "Emite tu voto",
              description:
                "Participa en las consultas activas de tu municipio. Un voto por persona por consulta, garantizado con un constraint en la base de datos.",
            },
            {
              icon: Eye,
              title: "Verifica el resultado",
              description:
                "Usa tu comprobante para verificar que tu voto fue contado en el árbol de Merkle. El root hash se publica al cerrar cada consulta.",
            },
          ].map((step) => (
            <Card key={step.title} className="bg-card">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted">
                    <step.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-sm font-medium">
                    {step.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Active Consultas */}
      <section className="container py-12 md:py-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold mb-1">Consultas activas</h2>
            <p className="text-sm text-muted-foreground">
              Participa en las decisiones de tu comunidad.
            </p>
          </div>
          <Button variant="ghost" size="sm" className="h-8 text-xs" asChild>
            <Link href="/consultas">
              Ver todas
              <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Link>
          </Button>
        </div>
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
                  {consulta.presupuesto && (
                    <span className="text-[10px] text-muted-foreground">
                      {formatCurrency(consulta.presupuesto)}
                    </span>
                  )}
                </div>
                <CardTitle className="text-sm font-medium leading-snug">
                  {consulta.titulo}
                </CardTitle>
                <CardDescription className="text-xs line-clamp-2">
                  {consulta.descripcion}
                </CardDescription>
              </CardHeader>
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
                  <Link href={`/votar/${consulta.id}`}>Votar</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Recent Results */}
      <section className="container py-12 md:py-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold mb-1">Resultados recientes</h2>
            <p className="text-sm text-muted-foreground">
              Transparencia y seguimiento de compromisos.
            </p>
          </div>
          <Button variant="ghost" size="sm" className="h-8 text-xs" asChild>
            <Link href="/resultados">
              Ver todos
              <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Link>
          </Button>
        </div>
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
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                    <span>{result.municipio}</span>
                    <span>·</span>
                    <span>{result.resultado}</span>
                    <span>·</span>
                    <span>{formatNumber(result.totalVotos)} votos</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0 ml-3">
                <Badge
                  variant="secondary"
                  className="text-[10px] px-1.5 py-0 hidden sm:inline-flex"
                >
                  <CheckCircle2 className="h-3 w-3 mr-0.5" />
                  {result.estado === "COMPLETADO"
                    ? "Completado"
                    : result.estado === "EN_PROGRESO"
                    ? "En progreso"
                    : "Pendiente"}
                </Badge>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t">
        <div className="container py-12 md:py-16 text-center">
          <h2 className="text-lg font-semibold mb-2">
            Tu participación importa
          </h2>
          <p className="text-sm text-muted-foreground mb-4 max-w-md mx-auto">
            Únete a {formatNumber(platformStats.ciudadanosVerificados)}{" "}
            ciudadanos verificados que ya participan en las decisiones de su
            comunidad.
          </p>
          <div className="flex gap-2 justify-center">
            <Button size="sm" className="h-8 text-xs" asChild>
              <Link href="/votar">
                <Vote className="h-3.5 w-3.5 mr-1.5" />
                Comenzar
              </Link>
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 text-xs"
              asChild
            >
              <Link href="/consultas">Explorar consultas</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
