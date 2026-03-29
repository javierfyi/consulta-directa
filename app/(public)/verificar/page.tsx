"use client";

import { useState } from "react";
import { Shield, Search, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function VerificarPage() {
  const [voteId, setVoteId] = useState("");
  const [status, setStatus] = useState<"idle" | "found" | "not-found">("idle");

  const handleVerify = () => {
    if (!voteId.trim()) return;
    // Mock verification — in production this would query the Merkle tree
    setStatus(voteId.length > 10 ? "found" : "not-found");
  };

  return (
    <div className="container py-8 max-w-lg animate-page-enter">
      <div className="mb-6">
        <h1 className="text-lg font-semibold mb-1">Verificar mi voto</h1>
        <p className="text-sm text-muted-foreground">
          Comprueba que tu voto fue incluido en el árbol de Merkle de la
          consulta.
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted">
              <Shield className="h-4 w-4 text-muted-foreground" />
            </div>
            <CardTitle className="text-sm font-medium">
              Verificación criptográfica
            </CardTitle>
          </div>
          <CardDescription className="text-xs">
            Ingresa el ID de tu comprobante de voto. Este se generó cuando
            emitiste tu voto y no contiene información personal.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label
              htmlFor="vote-id"
              className="text-xs font-medium mb-1.5 block"
            >
              Comprobante de voto
            </label>
            <div className="flex gap-2">
              <input
                id="vote-id"
                type="text"
                value={voteId}
                onChange={(e) => {
                  setVoteId(e.target.value);
                  setStatus("idle");
                }}
                placeholder="Pega tu hash de comprobante aquí..."
                className="flex h-8 w-full rounded-md border border-input bg-background px-3 text-xs ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
              <Button
                size="sm"
                className="h-8 text-xs shrink-0"
                onClick={handleVerify}
              >
                <Search className="h-3.5 w-3.5 mr-1" />
                Verificar
              </Button>
            </div>
          </div>

          {status === "found" && (
            <div className="flex items-start gap-2 p-3 rounded-md bg-emerald-500/10 border border-emerald-500/20">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-emerald-500">
                  Voto verificado
                </p>
                <p className="text-[10px] text-muted-foreground mt-1">
                  Tu voto fue incluido en el árbol de Merkle de la consulta. El
                  proof criptográfico confirma que tu voto fue contado sin
                  revelar tu identidad ni tu selección.
                </p>
                <div className="mt-2 p-2 rounded bg-muted/50 text-[10px] font-mono text-muted-foreground">
                  <p>Leaf: {voteId.slice(0, 16)}...{voteId.slice(-8)}</p>
                  <p>
                    Root:
                    a3f8c2d1e5b9f4a7...c7d9e2f4a6b8c1d3
                  </p>
                  <p>Proof depth: 12</p>
                </div>
              </div>
            </div>
          )}

          {status === "not-found" && (
            <div className="flex items-start gap-2 p-3 rounded-md bg-destructive/10 border border-destructive/20">
              <XCircle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-destructive">
                  Voto no encontrado
                </p>
                <p className="text-[10px] text-muted-foreground mt-1">
                  No se encontró un voto con ese comprobante. Verifica que el
                  hash sea correcto y que la consulta haya sido cerrada.
                </p>
              </div>
            </div>
          )}

          <div className="text-[10px] text-muted-foreground space-y-1">
            <p>
              <strong>¿Cómo funciona?</strong> Cuando votas, se genera un hash
              SHA-256 único que se agrega como hoja al árbol de Merkle de la
              consulta. Al cerrar la consulta, se publica el root hash.
            </p>
            <p>
              La verificación confirma que tu hoja pertenece al árbol sin
              revelar qué opción elegiste ni quién eres.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
