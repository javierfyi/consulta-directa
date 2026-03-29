import { createHash } from "crypto";

export function sha256(data: string): string {
  return createHash("sha256").update(data).digest("hex");
}

export function buildMerkleTree(leaves: string[]): {
  root: string;
  layers: string[][];
} {
  if (leaves.length === 0) {
    return { root: "", layers: [] };
  }

  const hashedLeaves = leaves.map((leaf) => sha256(leaf));
  const layers: string[][] = [hashedLeaves];

  let currentLayer = hashedLeaves;

  while (currentLayer.length > 1) {
    const nextLayer: string[] = [];
    for (let i = 0; i < currentLayer.length; i += 2) {
      const left = currentLayer[i];
      const right = currentLayer[i + 1] ?? left;
      nextLayer.push(sha256(left + right));
    }
    layers.push(nextLayer);
    currentLayer = nextLayer;
  }

  return { root: currentLayer[0], layers };
}

export function getMerkleProof(
  leaves: string[],
  leafIndex: number
): { hash: string; position: "left" | "right" }[] {
  const { layers } = buildMerkleTree(leaves);
  const proof: { hash: string; position: "left" | "right" }[] = [];

  let index = leafIndex;

  for (let i = 0; i < layers.length - 1; i++) {
    const layer = layers[i];
    const isRight = index % 2 === 1;
    const siblingIndex = isRight ? index - 1 : index + 1;

    if (siblingIndex < layer.length) {
      proof.push({
        hash: layer[siblingIndex],
        position: isRight ? "left" : "right",
      });
    }

    index = Math.floor(index / 2);
  }

  return proof;
}

export function verifyMerkleProof(
  leaf: string,
  proof: { hash: string; position: "left" | "right" }[],
  root: string
): boolean {
  let hash = sha256(leaf);

  for (const step of proof) {
    if (step.position === "left") {
      hash = sha256(step.hash + hash);
    } else {
      hash = sha256(hash + step.hash);
    }
  }

  return hash === root;
}
