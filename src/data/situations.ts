import type {
  ChoiceReport,
  Dimension,
  Indicators,
  Sector,
  Situation,
} from "./types";

export const INIT: Indicators = {
  performance: 70,
  engagement: 70,
  sante: 70,
  retention: 70,
  rentabilite: 70,
};

export const SECTORS: Sector[] = [
  {
    id: "tech",
    label: "Technologie et numérique",
    noun: "produit",
    clientWord: "client stratégique",
  },
  {
    id: "industry",
    label: "Industrie",
    noun: "ligne de production",
    clientWord: "donneur d'ordre",
  },
  {
    id: "services",
    label: "Services et conseil",
    noun: "mission",
    clientWord: "client grand compte",
  },
];

export const SITUATIONS: Situation[] = [
  {
    id: 1,
    title: "Retard critique sur un projet stratégique",
    text: "Le principal client de l'entreprise menace d'appliquer des pénalités financières. Votre équipe accuse deux semaines de retard. Plusieurs collaborateurs signalent une fatigue importante.",
    question: "Que faites-vous ?",
    choices: [
      {
        id: "A",
        label: "Imposer des heures supplémentaires pendant trois semaines.",
        impact: { performance: 15, engagement: -10, sante: -15, retention: -5, dette: 10 },
        result:
          "Le projet revient dans les délais. Deux collaborateurs signalent des symptômes d'épuisement.",
        dimensions: ["organisationnelle", "conjoncturelle"],
      },
      {
        id: "B",
        label: "Réduire le périmètre livré.",
        impact: { performance: 5, engagement: 5, sante: 8, retention: 3, dette: 0 },
        result: "Le client accepte une livraison partielle. La pression retombe.",
        dimensions: ["organisationnelle"],
      },
      {
        id: "C",
        label: "Faire appel à un freelance.",
        impact: { performance: 10, rentabilite: -10, engagement: -5, dette: 3 },
        result:
          "Le renfort externe aide à tenir le délai mais l'équipe s'interroge sur sa valeur.",
        dimensions: ["technique", "conjoncturelle"],
      },
      {
        id: "D",
        label: "Construire un plan avec l'équipe.",
        impact: { performance: 8, engagement: 15, sante: 5, retention: 8, dette: 0 },
        result: "L'équipe adhère au plan de redressement.",
        dimensions: ["organisationnelle", "relationnelle"],
      },
    ],
  },
  {
    id: 2,
    title: "Démission d'un collaborateur clé",
    text: "Votre expert le plus expérimenté annonce son départ.",
    question: "Quelle décision prenez-vous ?",
    choices: [
      {
        id: "A",
        label: "Contre-offre salariale immédiate.",
        impact: { retention: 15, rentabilite: -15, engagement: -5, dette: 5 },
        result: "Il reste, mais un précédent est créé dans l'équipe.",
        dimensions: ["conjoncturelle"],
      },
      {
        id: "B",
        label: "Chercher les causes profondes.",
        impact: { engagement: 10, sante: 5, retention: 5, dette: 0 },
        result: "Le problème principal est un manque de reconnaissance.",
        dimensions: ["relationnelle", "organisationnelle"],
      },
      {
        id: "C",
        label: "Accepter son départ.",
        impact: { performance: -15, retention: -20, dette: 0 },
        result: "La perte de connaissances est importante.",
        dimensions: ["conjoncturelle"],
      },
      {
        id: "D",
        label: "Promouvoir un collaborateur interne.",
        impact: { engagement: 12, performance: -5, sante: -3, dette: 0 },
        result: "Une opportunité de développement apparaît.",
        dimensions: ["organisationnelle", "relationnelle"],
      },
    ],
  },
  {
    id: 3,
    title: "Conflit entre deux managers",
    text: "Le conflit dure depuis plusieurs semaines et commence à fracturer les équipes.",
    question: "Comment intervenez-vous ?",
    choices: [
      {
        id: "A",
        label: "Trancher immédiatement.",
        impact: { performance: 10, engagement: -12, dette: 8 },
        result: "La décision est prise mais perçue comme arbitraire.",
        dimensions: ["conjoncturelle"],
      },
      {
        id: "B",
        label: "Mettre en place une médiation.",
        impact: { engagement: 12, sante: 10, dette: 0 },
        result: "Les tensions s'apaisent et le dialogue reprend.",
        dimensions: ["relationnelle"],
      },
      {
        id: "C",
        label: "Ne pas intervenir.",
        impact: { sante: -15, engagement: -15, retention: -10, dette: 15 },
        result: "Le conflit s'étend et contamine plusieurs équipes.",
        dimensions: ["relationnelle", "organisationnelle"],
      },
      {
        id: "D",
        label: "Faire intervenir un coach externe.",
        impact: { sante: 8, engagement: 8, rentabilite: -5, dette: 0 },
        result: "L'intervention externe débloque la situation.",
        dimensions: ["relationnelle", "technique"],
      },
    ],
  },
  {
    id: 4,
    title: "Signaux de surcharge généralisée",
    text: "L'enquête interne révèle une augmentation forte de la charge mentale et un effritement du collectif.",
    question: "Quelle réponse apportez-vous ?",
    choices: [
      {
        id: "A",
        label: "Demander un effort supplémentaire.",
        impact: { performance: 10, sante: -20, engagement: -15, dette: 20 },
        result:
          "Les indicateurs court terme tiennent. Le système, lui, se fragilise.",
        dimensions: ["conjoncturelle"],
      },
      {
        id: "B",
        label: "Revoir les priorités.",
        impact: { performance: -5, sante: 10, engagement: 10, dette: 0 },
        result: "L'équipe retrouve du sens et de la marge.",
        dimensions: ["organisationnelle"],
      },
      {
        id: "C",
        label: "Recruter.",
        impact: { rentabilite: -10, sante: 8, dette: 0 },
        result: "Le renfort soulage progressivement la charge.",
        dimensions: ["organisationnelle", "technique"],
      },
      {
        id: "D",
        label: "Lancer un programme bien-être sans modifier l'organisation.",
        impact: { engagement: 3, sante: 2, dette: 8 },
        result: "Le programme est apprécié, mais les causes réelles demeurent.",
        dimensions: ["conjoncturelle"],
        warning:
          "Attention : vous traitez le symptôme sans traiter la cause organisationnelle.",
      },
    ],
  },
  {
    id: 5,
    title: "Client stratégique en colère",
    text: "Un client majeur menace de rompre son contrat suite à un incident qualité.",
    question: "Comment gérez-vous la crise ?",
    choices: [
      {
        id: "A",
        label: "Faire porter toute la pression sur les équipes.",
        impact: { performance: 10, sante: -20, engagement: -15, dette: 20 },
        result: "Le client est rassuré. L'équipe, elle, ne s'en remettra pas vite.",
        dimensions: ["conjoncturelle"],
      },
      {
        id: "B",
        label: "Négocier avec le client.",
        impact: { performance: 5, sante: 5, dette: 0 },
        result: "Un nouvel accord, plus réaliste, est trouvé.",
        dimensions: ["relationnelle", "organisationnelle"],
      },
      {
        id: "C",
        label: "Mobiliser une cellule de crise.",
        impact: { performance: 8, engagement: 8, dette: 0 },
        result: "L'organisation se structure pour absorber le choc.",
        dimensions: ["organisationnelle", "technique"],
      },
      {
        id: "D",
        label: "Reporter le problème.",
        impact: { performance: -15, dette: 10 },
        result: "La rupture est évitée à court terme. Le risque s'accumule.",
        dimensions: ["conjoncturelle"],
      },
    ],
  },
];

export const PROBLEM_NATURE: Record<
  number,
  { dim: Dimension; description: string[] }
> = {
  1: {
    dim: "organisationnelle",
    description: ["la planification", "la gestion de charge", "les arbitrages de priorités"],
  },
  2: {
    dim: "relationnelle",
    description: ["manque de reconnaissance", "manque d'autonomie", "manque de perspectives"],
  },
  3: {
    dim: "relationnelle",
    description: ["des conflits de rôle", "des conflits de pouvoir", "des conflits d'objectifs"],
  },
  4: {
    dim: "organisationnelle",
    description: ["surcharge", "priorités contradictoires", "déséquilibre ressources / demandes"],
  },
  5: {
    dim: "conjoncturelle",
    description: ["pression externe imprévue", "incident qualité", "perte de confiance d'un acteur clé"],
  },
};

export const CHOICE_REPORTS: Record<string, ChoiceReport> = {
  "1-A": {
    treatsKind: "Symptôme",
    treats: "Vous agissez directement sur le retard visible.",
    notTreats: { kind: "Cause", items: ["la charge", "les priorités", "l'organisation"] },
    shortTerm: ["projet livré", "client satisfait"],
    midTerm: ["fatigue", "baisse d'engagement", "risque d'absentéisme"],
    altervalueReading:
      "Vous avez privilégié une réponse de compensation. Pertinente en exception, elle devient problématique lorsqu'elle s'installe comme mode de gestion.",
    niveau: "Organisationnel",
    quality: 5,
    pyramide: "risques",
  },
  "1-B": {
    treatsKind: "Cause",
    treats: "Vous réajustez l'équation charge / délai / périmètre.",
    shortTerm: ["pression retombée", "client réaligné"],
    midTerm: ["équipe préservée", "engagement maintenu"],
    altervalueReading:
      "Vous traitez le problème à sa racine en agissant sur les arbitrages de l'organisation.",
    niveau: "Organisationnel",
    quality: 8,
    pyramide: "travail",
  },
  "1-C": {
    treatsKind: "Symptôme",
    treats: "Vous renforcez ponctuellement la capacité de production.",
    notTreats: { kind: "Cause", items: ["l'organisation de la charge", "la cohésion d'équipe"] },
    shortTerm: ["délai tenu"],
    midTerm: ["dilution des compétences", "coût supplémentaire", "questionnement interne"],
    altervalueReading:
      "Vous compensez par une ressource externe sans transformer l'organisation du travail.",
    niveau: "Technique",
    quality: 5,
    pyramide: "risques",
  },
  "1-D": {
    treatsKind: "Cause",
    treats: "Vous mobilisez l'intelligence collective sur les arbitrages.",
    shortTerm: ["temps de cadrage", "adhésion au plan"],
    midTerm: ["engagement renforcé", "capacité collective accrue"],
    altervalueReading:
      "Vous agissez sur la source : organisation et relation. C'est la réponse la plus alignée avec la nature du problème.",
    niveau: "Organisationnel",
    quality: 9,
    pyramide: "travail",
  },
  "2-A": {
    treatsKind: "Conséquence visible",
    treats: "Le risque immédiat de départ.",
    notTreats: { kind: "Cause probable", items: ["reconnaissance", "développement", "management"] },
    shortTerm: ["maintien temporaire"],
    midTerm: ["sentiment d'injustice interne", "inflation salariale", "risque de départ différé"],
    altervalueReading:
      "Vous avez acheté du temps. Vous n'avez probablement pas résolu le problème.",
    niveau: "Conjoncturel",
    quality: 4,
    pyramide: "risques",
  },
  "2-B": {
    treatsKind: "Cause",
    treats: "Vous explorez les déterminants réels du départ.",
    shortTerm: ["temps investi"],
    midTerm: ["rétention durable", "amélioration du management"],
    altervalueReading: "Réponse cohérente avec la nature relationnelle du problème.",
    niveau: "Relationnel",
    quality: 9,
    pyramide: "travail",
  },
  "2-C": {
    treatsKind: "Aucun traitement",
    treats: "Vous actez la perte sans intervenir sur ses causes.",
    notTreats: { kind: "Cause", items: ["reconnaissance", "perspectives", "transfert de savoir"] },
    shortTerm: ["perte de compétence immédiate"],
    midTerm: ["désorganisation", "perte de mémoire technique"],
    altervalueReading: "L'absence d'action reporte et amplifie le problème.",
    niveau: "Conjoncturel",
    quality: 2,
    pyramide: "risques",
  },
  "2-D": {
    treatsKind: "Cause partielle",
    treats: "Vous ouvrez une perspective de développement interne.",
    shortTerm: ["opportunité créée"],
    midTerm: ["motivation renforcée", "risque de sous-dimensionnement court terme"],
    altervalueReading:
      "Vous traitez une part de la cause (perspectives) en construisant le collectif.",
    niveau: "Organisationnel",
    quality: 7,
    pyramide: "travail",
  },
  "3-A": {
    treatsKind: "Symptôme",
    treats: "Vous mettez fin visiblement au conflit.",
    notTreats: { kind: "Cause", items: ["mécanismes relationnels", "conflits de rôle", "objectifs"] },
    shortTerm: ["décision rapide"],
    midTerm: ["ressentiment", "perception d'arbitraire", "tensions souterraines"],
    altervalueReading: "Réponse autoritaire qui ne désamorce pas les causes profondes.",
    niveau: "Conjoncturel",
    quality: 3,
    pyramide: "risques",
  },
  "3-B": {
    treatsKind: "Cause",
    treats: "Vous cherchez à comprendre les mécanismes générateurs du conflit.",
    shortTerm: ["temps investi", "ralentissement temporaire"],
    midTerm: ["confiance", "coopération", "réduction du risque psychosocial"],
    altervalueReading:
      "Vous avez choisi une réponse cohérente avec la nature du problème. Vous intervenez sur la source plutôt que sur le symptôme.",
    niveau: "Relationnel",
    quality: 9,
    pyramide: "travail",
  },
  "3-C": {
    treatsKind: "Aucun traitement",
    treats: "Vous laissez la dynamique se développer sans intervention.",
    notTreats: { kind: "Cause", items: ["rôles", "pouvoir", "objectifs"] },
    shortTerm: ["gain de temps apparent"],
    midTerm: ["contagion aux équipes", "risque psychosocial", "perte de confiance"],
    altervalueReading: "L'évitement managérial accroît la dette organisationnelle.",
    niveau: "Relationnel",
    quality: 1,
    pyramide: "risques",
    alert:
      "L'absence d'intervention transforme un conflit local en problème systémique.",
  },
  "3-D": {
    treatsKind: "Cause",
    treats: "Vous mobilisez une compétence externe sur la dynamique relationnelle.",
    shortTerm: ["coût d'intervention"],
    midTerm: ["déblocage", "apprentissage collectif"],
    altervalueReading:
      "Réponse adaptée, externalisée mais cohérente avec la nature du problème.",
    niveau: "Relationnel",
    quality: 8,
    pyramide: "travail",
  },
  "4-A": {
    treatsKind: "Symptôme par aggravation",
    treats: "Vous obtenez ponctuellement plus de production.",
    notTreats: { kind: "Cause", items: ["charge", "priorités", "ressources"] },
    shortTerm: ["indicateurs court terme tenus"],
    midTerm: ["épuisement", "départs", "dégradation qualité"],
    altervalueReading:
      "Vous demandez plus à un système déjà saturé. La dette s'accumule rapidement.",
    niveau: "Conjoncturel",
    quality: 1,
    pyramide: "risques",
    alert:
      "Aggravation directe d'une situation organisationnelle déjà déséquilibrée.",
  },
  "4-B": {
    treatsKind: "Cause",
    treats: "Vous rééquilibrez l'équation ressources / demandes.",
    shortTerm: ["ralentissement temporaire"],
    midTerm: ["sens retrouvé", "marge de manœuvre", "qualité"],
    altervalueReading:
      "Vous agissez à la base de la pyramide. Réponse la plus alignée avec la nature du problème.",
    niveau: "Organisationnel",
    quality: 9,
    pyramide: "travail",
  },
  "4-C": {
    treatsKind: "Cause partielle",
    treats: "Vous augmentez la capacité disponible.",
    shortTerm: ["coût d'intégration"],
    midTerm: ["charge soulagée", "robustesse accrue"],
    altervalueReading:
      "Réponse structurelle. Son efficacité dépend de la qualité de l'intégration.",
    niveau: "Organisationnel",
    quality: 7,
    pyramide: "travail",
  },
  "4-D": {
    treatsKind: "Symptôme",
    treats: "La perception du bien-être.",
    notTreats: {
      kind: "Cause",
      items: ["la charge reste identique", "l'organisation reste inchangée"],
    },
    shortTerm: ["satisfaction immédiate"],
    midTerm: ["effets faibles", "désillusion", "dette accrue"],
    altervalueReading:
      "Vous intervenez au sommet de la pyramide. Le problème se situe à sa base. La probabilité d'un impact durable est faible.",
    niveau: "Organisationnel",
    quality: 2,
    pyramide: "qvct",
    alert:
      "Vous avez tenté d'améliorer le bien-être sans modifier l'organisation du travail. Cette stratégie produit généralement des effets faibles et temporaires.",
  },
  "5-A": {
    treatsKind: "Symptôme",
    treats: "Vous absorbez la pression externe par la mobilisation interne.",
    notTreats: { kind: "Cause", items: ["la dimension humaine", "la soutenabilité du collectif"] },
    shortTerm: ["client rassuré"],
    midTerm: ["épuisement", "désengagement durable", "départs"],
    altervalueReading:
      "Vous transférez le coût conjoncturel sur la santé organisationnelle.",
    niveau: "Conjoncturel",
    quality: 2,
    pyramide: "risques",
  },
  "5-B": {
    treatsKind: "Cause immédiate",
    treats: "Vous reconstruisez la relation client sur des bases réalistes.",
    shortTerm: ["nouvel accord trouvé"],
    midTerm: ["relation préservée", "engagements soutenables"],
    altervalueReading: "Réponse relationnelle et organisationnelle alignée avec la situation.",
    niveau: "Relationnel",
    quality: 8,
    pyramide: "travail",
  },
  "5-C": {
    treatsKind: "Cause immédiate",
    treats:
      "Vous mobilisez des ressources adaptées à la nature conjoncturelle du problème.",
    shortTerm: ["meilleure coordination", "partage d'information"],
    midTerm: ["apprentissage collectif", "résilience"],
    altervalueReading: "Vous avez adapté votre réponse à la nature du problème.",
    niveau: "Conjoncturel",
    quality: 8,
    pyramide: "travail",
  },
  "5-D": {
    treatsKind: "Aucun traitement",
    treats: "Vous différez la prise en charge du problème.",
    notTreats: { kind: "Cause", items: ["la relation client", "l'incident qualité"] },
    shortTerm: ["rupture évitée à court terme"],
    midTerm: ["aggravation probable", "perte du client"],
    altervalueReading: "L'évitement augmente la dette et le risque conjoncturel.",
    niveau: "Conjoncturel",
    quality: 2,
    pyramide: "risques",
  },
};
