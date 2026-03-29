"use client";

import { motion } from "framer-motion";
import {
  Vote,
  Shield,
  BarChart3,
  Users,
  CheckCircle2,
  ArrowRight,
  Clock,
  MapPin,
} from "lucide-react";
import Link from "next/link";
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

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Mock data — will be replaced with real data from Prisma
const activeConsultas = [
  {
    id: "1",
    titulo: "Presupuesto Participativo 2026 — Colonia Centro",
    descripcion:
      "Decide cómo se invertirán $2,500,000 MXN en mejoras para la Colonia Centro. Elige entre parques, alumbrado o seguridad.",
    tipo: "PRESUPUESTO_PARTICIPATIVO",
    municipio: "Querétaro",
    fechaFin: "2026-04-15",
    totalVotos: 1_847,
  },
  {
    id: "2",
    titulo: "Consulta sobre movilidad sustentable",
    descripcion:
      "¿Apoyas la creación de 15 km de ciclovías protegidas en las principales avenidas del municipio?",
    tipo: "CONSULTA_CIUDADANA",
    municipio: "Guadalajara",
    fechaFin: "2026-04-20",
    totalVotos: 3_219,
  },
  {
    id: "3",
    titulo: "Encuesta: Prioridades de seguridad pública",
    descripcion:
      "Ayúdanos a priorizar las acciones de seguridad para tu colonia. Tu opinión es anónima y verificable.",
    tipo: "ENCUESTA",
    municipio: "Monterrey",
    fechaFin: "2026-04-10",
    totalVotos: 5_432,
  },
];

const recentResults = [
  {
    id: "r1",
    titulo: "Rehabilitación del Parque Municipal",
    municipio: "Mérida",
    resultado: "Aprobada con 78% de votos",
    estado: "COMPLETADO",
  },
  {
    id: "r2",
    titulo: "Presupuesto Participativo 2025 — Zona Norte",
    municipio: "León",
    resultado: "Alumbrado público ganó con 45% de preferencia",
    estado: "EN_PROGRESO",
  },
];

function formatConsultaType(type: string): string {
  const labels: Record<string, string> = {
    PRESUPUESTO_PARTICIPATIVO: "Presupuesto",
    CONSULTA_CIUDADANA: "Consulta",
    ENCUESTA: "Encuesta",
    PLEBISCITO: "Plebiscito",
  };
  return labels[type] ?? type;
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-background to-muted/30">
        <div className="container py-24 md:py-32">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="secondary" className="mb-4">
                <Shield className="h-3 w-3 mr-1" />
                Verificación criptográfica de cada voto
              </Badge>
            </motion.div>
            <motion.h1
              className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
              variants={fadeInUp}
            >
              Tu voz cuenta.
              <br />
              <span className="text-muted-foreground">Tu voto se verifica.</span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
              variants={fadeInUp}
            >
              Plataforma de participación ciudadana donde cada voto es anónimo,
              verificable y registrado en un árbol de Merkle. Decide el futuro
              de tu comunidad con transparencia total.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              variants={fadeInUp}
            >
              <Button size="lg" asChild>
                <Link href="/votar">
                  <Vote className="h-5 w-5 mr-2" />
                  Participar ahora
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/verificar">
                  <Shield className="h-5 w-5 mr-2" />
                  Verificar mi voto
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="container py-16 md:py-24">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-3xl font-bold tracking-tight mb-3">
            ¿Cómo funciona?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tres pasos para hacer que tu voz cuente con total transparencia.
          </p>
        </motion.div>
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
        >
          {[
            {
              icon: Users,
              title: "1. Verifica tu identidad",
              description:
                "Valida tu CURP de forma segura. Tus datos se convierten en un hash — nunca almacenamos información personal.",
            },
            {
              icon: Vote,
              title: "2. Emite tu voto",
              description:
                "Participa en las consultas activas de tu municipio. Un voto por persona, garantizado criptográficamente.",
            },
            {
              icon: Shield,
              title: "3. Verifica el resultado",
              description:
                "Usa tu comprobante para verificar que tu voto fue contado en el árbol de Merkle. Transparencia total.",
            },
          ].map((step) => (
            <motion.div key={step.title} variants={fadeInUp}>
              <Card className="text-center h-full">
                <CardHeader>
                  <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Active Consultas */}
      <section className="border-t bg-muted/30 py-16 md:py-24">
        <div className="container">
          <motion.div
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-1">
                Consultas activas
              </h2>
              <p className="text-muted-foreground">
                Participa en las decisiones de tu comunidad.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/consultas">
                Ver todas
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </motion.div>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
          >
            {activeConsultas.map((consulta) => (
              <motion.div key={consulta.id} variants={fadeInUp}>
                <Card className="h-full flex flex-col">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary">
                        {formatConsultaType(consulta.tipo)}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {consulta.municipio}
                      </span>
                    </div>
                    <CardTitle className="text-lg leading-snug">
                      {consulta.titulo}
                    </CardTitle>
                    <CardDescription>{consulta.descripcion}</CardDescription>
                  </CardHeader>
                  <CardFooter className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {consulta.totalVotos.toLocaleString("es-MX")} votos
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        Cierra{" "}
                        {new Date(consulta.fechaFin).toLocaleDateString(
                          "es-MX",
                          { day: "numeric", month: "short" }
                        )}
                      </span>
                    </div>
                    <Button size="sm" asChild>
                      <Link href={`/votar/${consulta.id}`}>Votar</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Recent Results */}
      <section className="container py-16 md:py-24">
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-1">
              Resultados recientes
            </h2>
            <p className="text-muted-foreground">
              Transparencia en cada decisión. Seguimiento de compromisos.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/resultados">
              Ver todos
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
        </motion.div>
        <motion.div
          className="grid md:grid-cols-2 gap-6"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
        >
          {recentResults.map((result) => (
            <motion.div key={result.id} variants={fadeInUp}>
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge
                      variant={
                        result.estado === "COMPLETADO" ? "default" : "secondary"
                      }
                    >
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      {result.estado === "COMPLETADO"
                        ? "Completado"
                        : "En progreso"}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {result.municipio}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{result.titulo}</CardTitle>
                  <CardDescription>{result.resultado}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/resultados/${result.id}`}>
                      Ver detalles
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Stats */}
      <section className="border-t bg-muted/30 py-16">
        <div className="container">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
          >
            {[
              { value: "10,498", label: "Votos verificados" },
              { value: "12", label: "Consultas realizadas" },
              { value: "5", label: "Municipios participantes" },
              { value: "100%", label: "Verificables" },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeInUp}>
                <p className="text-3xl md:text-4xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
