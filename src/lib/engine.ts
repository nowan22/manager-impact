import { CHOICE_REPORTS, SITUATIONS } from "../data/situations";
import type {
  Decision,
  Dimension,
  Indicators,
  PyramideLevel,
} from "../data/types";

export const COST_PER_DEBT = 2500;

export function clamp(v: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, v));
}

export function scorePerformanceDurable(state: Indicators): number {
  return (
    state.performance * 0.3 +
    state.engagement * 0.25 +
    state.sante * 0.25 +
    state.retention * 0.2
  );
}

export interface Profile {
  name: string;
  text: string;
}

export function getProfile(state: Indicators, dette: number): Profile {
  if (dette > 50) {
    return {
      name: "Pompier Opérationnel",
      text: "Vous obtenez des résultats rapides mais générez une dette organisationnelle importante. Ces choix se traduiront par des coûts cachés différés.",
    };
  }
  if (state.engagement > 75 && state.sante > 75) {
    return {
      name: "Architecte Durable",
      text: "Vous privilégiez une performance soutenable. Vos décisions construisent une organisation capable d'absorber les chocs.",
    };
  }
  if (state.performance > 80 && state.engagement < 50) {
    return {
      name: "Manager Contrôlant",
      text: "Vos résultats sont obtenus au prix d'une fragilisation de l'organisation. La performance court terme masque un risque humain élevé.",
    };
  }
  return {
    name: "Leader Collaboratif",
    text: "Vous mobilisez efficacement l'intelligence collective.",
  };
}

export const DIMENSIONS: Dimension[] = [
  "technique",
  "organisationnelle",
  "relationnelle",
  "conjoncturelle",
];

export const DIM_LABEL: Record<Dimension, string> = {
  technique: "Technique",
  organisationnelle: "Organisationnelle",
  relationnelle: "Relationnelle",
  conjoncturelle: "Conjoncturelle",
};

export function dominantDimension(
  dimCounts: Record<Dimension, number>,
): Dimension {
  const entries = Object.entries(dimCounts) as [Dimension, number][];
  entries.sort((a, b) => b[1] - a[1]);
  return entries[0][0];
}

export interface DecisionReport {
  decision: Decision;
  situation: (typeof SITUATIONS)[number];
  nature: { dim: Dimension; description: string[] };
  report: (typeof CHOICE_REPORTS)[string];
}

export const PYRAMIDE_LEVELS: PyramideLevel[] = [
  "travail",
  "risques",
  "sante",
  "qvct",
];

export const PYRAMIDE_LABEL: Record<
  PyramideLevel,
  { title: string; sub: string }
> = {
  travail: { title: "Niveau Travail", sub: "Vous agissez sur les causes." },
  risques: {
    title: "Niveau Risques",
    sub: "Vous intervenez lorsque les risques apparaissent.",
  },
  sante: { title: "Niveau Santé", sub: "Vous gérez les conséquences humaines." },
  qvct: { title: "Niveau QVCT", sub: "Vous utilisez des approches cosmétiques." },
};

export interface Bias {
  name: string;
  manif: string[];
  risk: string;
  reco: string;
}

export function detectBias(
  dette: number,
  qvctPct: number,
  avgQuality: number,
): Bias {
  if (dette > 40) {
    return {
      name: "Orientation court terme",
      manif: [
        "recherche de résultats immédiats",
        "acceptation de dette organisationnelle",
        "faible anticipation des effets différés",
      ],
      risk: "Accumulation de coûts cachés.",
      reco: "Mettre en place un indicateur de santé organisationnelle au même niveau que les indicateurs financiers.",
    };
  }
  if (qvctPct > 20) {
    return {
      name: "Biais cosmétique",
      manif: [
        "intervention sur la perception plutôt que sur le travail",
        "confiance excessive dans les dispositifs bien-être",
        "sous-investissement organisationnel",
      ],
      risk: "Effets faibles et temporaires sur la performance durable.",
      reco: "Réorienter les investissements vers la conception du travail et la qualité des relations.",
    };
  }
  if (avgQuality >= 7) {
    return {
      name: "Orientation systémique",
      manif: [
        "lecture multi-causale des situations",
        "intervention sur les sources organisationnelles",
        "mobilisation de l'intelligence collective",
      ],
      risk: "Vitesse d'exécution parfois ralentie.",
      reco: "Capitaliser sur ces pratiques en les outillant avec un cadre de décision partagé.",
    };
  }
  return {
    name: "Biais réactif",
    manif: [
      "traitement des symptômes plutôt que des causes",
      "réponses individuelles à des problèmes systémiques",
      "faible anticipation",
    ],
    risk: "Récurrence des mêmes situations à plus grande échelle.",
    reco: "Instaurer une analyse systématique de la nature du problème avant toute décision.",
  };
}
