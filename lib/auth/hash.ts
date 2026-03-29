import { createHash } from "crypto";

/**
 * Hash sensitive citizen data (CURP, email, phone) using SHA-256.
 * NEVER store personal data in plain text.
 */
export function hashPersonalData(data: string): string {
  const salt = process.env.HASH_SALT ?? "consulta-directa-default-salt";
  return createHash("sha256")
    .update(salt + data.toUpperCase().trim())
    .digest("hex");
}

/**
 * Generate anonymous vote hash for Merkle tree inclusion.
 */
export function generateVoteHash(
  citizenHash: string,
  consultaId: string,
  optionId: string
): string {
  return createHash("sha256")
    .update(`${citizenHash}:${consultaId}:${optionId}:${Date.now()}`)
    .digest("hex");
}
