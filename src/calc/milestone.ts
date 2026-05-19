export interface MilestoneInput {
  purchasePrice: number;
  reservationFee: number;
  preliminarePct: number;
}

export interface MilestoneStep {
  label: string;
  amount: number;
}

export interface MilestoneOutput {
  steps: MilestoneStep[];
  rogito: number;
}

export function milestoneBuilder(input: MilestoneInput): MilestoneOutput {
  const preliminareAmount = (input.purchasePrice * input.preliminarePct) / 100;
  const steps: MilestoneStep[] = [
    { label: 'Reservation (proposta)', amount: input.reservationFee },
    { label: `Preliminare deposit (${input.preliminarePct}%)`, amount: preliminareAmount },
  ];
  const rogito = input.purchasePrice - input.reservationFee - preliminareAmount;
  return { steps, rogito };
}
