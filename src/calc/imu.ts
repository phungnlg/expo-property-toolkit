export interface ImuInput {
  renditaCatastale: number;
  aliquotaPermille: number;
  primaCasa: boolean;
}

export interface ImuOutput {
  imponibile: number;
  annual: number;
}

export function calculateImu(input: ImuInput): ImuOutput {
  const imponibile = input.renditaCatastale * 1.05 * 1.6;
  if (input.primaCasa) {
    return { imponibile, annual: 0 };
  }
  const annual = imponibile * (input.aliquotaPermille / 1000);
  return { imponibile, annual };
}
