export type Indicator =
  | "performance"
  | "engagement"
  | "sante"
  | "retention"
  | "rentabilite";

export type Impact = Partial<Record<Indicator, number>> & { dette?: number };

export type Dimension =
  | "technique"
  | "organisationnelle"
  | "relationnelle"
  | "conjoncturelle";

export interface Choice {
  id: "A" | "B" | "C" | "D";
  label: string;
  impact: Impact;
  result: string;
  dimensions: Dimension[];
  warning?: string;
}

export interface Situation {
  id: number;
  title: string;
  text: string;
  question: string;
  choices: Choice[];
}

export interface Sector {
  id: string;
  label: string;
  noun: string;
  clientWord: string;
}

export type Step =
  | "landing"
  | "sector"
  | "intro"
  | "situation"
  | "crisis"
  | "results"
  | "report"
  | "lead"
  | "thanks";

export interface Decision {
  situationId: number;
  choiceId: string;
  choiceLabel: string;
  result: string;
}

export type PyramideLevel = "travail" | "risques" | "sante" | "qvct";

export interface ChoiceReport {
  treatsKind: string;
  treats: string;
  notTreats?: { kind: string; items: string[] };
  shortTerm: string[];
  midTerm: string[];
  altervalueReading: string;
  niveau: string;
  quality: number;
  pyramide: PyramideLevel;
  alert?: string;
}

export type Indicators = Record<Indicator, number>;

export interface Lead {
  prenom: string;
  nom: string;
  entreprise: string;
  fonction: string;
  email: string;
  salaries: string;
}
