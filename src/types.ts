export interface ConceptPair {
  concept: string;
  definition: string;
}

export interface Answer {
  concept: string;
  correctDefinition: string;
  selectedDefinition: string;
  isCorrect: boolean;
}
