"use client";

import Link from "next/link";
import { Vote, MapPin, Users, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { activeConsultas, formatConsultaType, formatNumber } from "@/lib/mock-data";

export default function VotarPage() {
  return (
    <div className="container py-8 max-w-2xl animate-page-enter">
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Vote className="h-4 w-4" />
          <h1 className="text-lg font-semibold">Votar</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Selecciona una consulta activa para emitir tu voto.
        </p>
      </div>

      <div className="space-y-2">
        {activeConsultas.map((consulta) => (
          <Link
            key={consulta.id}
            href={`/votar/${consulta.id}`}
            className="block"
          >
            <Card className="hover:bg-accent/50 transition-colors cursor-pointer">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2 mb-1">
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
                <CardTitle className="text-sm font-medium">
                  {consulta.titulo}
                </CardTitle>
                <CardDescription className="text-xs line-clamp-1">
                  {consulta.descripcion}
                </CardDescription>
              </CardHeader>
              <CardFooter className="pt-0 flex items-center justify-between">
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
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
