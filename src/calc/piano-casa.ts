export const REGION_BONUS = {
  Lazio: 20,
  Tuscany: 20,
  Lombardy: 25,
  Sicily: 30,
  Puglia: 20,
} as const;

export interface PianoCasaInput {
  existingVolume: number;
  region: keyof typeof REGION_BONUS;
}

export interface PianoCasaOutput {
  bonusPct: number;
  added: number;
  total: number;
}

export function calculatePianoCasa(input: PianoCasaInput): PianoCasaOutput {
  const bonusPct = REGION_BONUS[input.region];
  const added = (input.existingVolume * bonusPct) / 100;
  return { bonusPct, added, total: input.existingVolume + added };
}
