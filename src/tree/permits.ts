export interface PermitResult {
  label: string;
  body: string;
}

export const permitTree = {
  questions: [
    'Does the work change the building footprint or volume?',
    'Does it touch load-bearing structures?',
    'Is it free maintenance (paint, fixtures) only?',
  ],
};

export function evaluatePermitTree(answers: boolean[]): PermitResult {
  const [changesVolume, touchesStructure, freeMaintenance] = answers;
  if (freeMaintenance && !changesVolume && !touchesStructure) {
    return {
      label: 'Edilizia libera',
      body: 'No permit required, but maintain records of work and any associated invoices.',
    };
  }
  if (changesVolume) {
    return {
      label: 'Permesso di Costruire',
      body: 'Volume or footprint changes typically require a full building permit. Architect-prepared dossier, council approval, technical reports.',
    };
  }
  if (touchesStructure) {
    return {
      label: 'SCIA',
      body: 'Segnalazione Certificata di Inizio Attività. For interventions affecting structural elements or distribution, with sworn declaration by a geometra/architect.',
    };
  }
  return {
    label: 'CILA',
    body: 'Comunicazione di Inizio Lavori Asseverata. For non-structural light renovations: layout changes within the same footprint, no volume change.',
  };
}
