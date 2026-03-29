export type ConsultaStatus = "BORRADOR" | "ACTIVA" | "CERRADA" | "CANCELADA";

export type ConsultaType =
  | "PRESUPUESTO_PARTICIPATIVO"
  | "CONSULTA_CIUDADANA"
  | "ENCUESTA"
  | "PLEBISCITO";

export type VerificationLevel =
  | "NINGUNO"
  | "BASICO"
  | "VERIFICADO"
  | "COMPLETO";

export type CompromisoStatus =
  | "PENDIENTE"
  | "EN_PROGRESO"
  | "COMPLETADO"
  | "CANCELADO";

export interface VoteProof {
  leaf: string;
  proof: { hash: string; position: "left" | "right" }[];
  root: string;
}
