# Manager Impact™

> La première simulation qui révèle les conséquences humaines et économiques de vos décisions managériales.

Outil de sensibilisation et d'évaluation exécutif (prototype **AlterValue**) destiné aux dirigeants, DRH, managers et consultants RH. L'utilisateur traverse 5 situations managériales, prend des décisions définitives, et découvre immédiatement leurs impacts sur la performance, l'engagement, la santé organisationnelle, la rétention et la rentabilité — puis reçoit un rapport d'analyse détaillé.

Ce n'est **pas** un jeu : le ton est sérieux, exécutif et crédible (inspiration McKinsey / Gartner / Deloitte).

## Stack

- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/vite`)
- Aucun backend : tout l'état de la simulation est géré côté client.

## Démarrage

```bash
npm install
npm run dev      # serveur de développement
npm run build    # build de production (tsc + vite)
npm run preview  # prévisualiser le build
npm run lint     # ESLint
```

## Architecture

```
src/
  data/
    types.ts        # types partagés (Situation, Choice, Indicators, …)
    situations.ts   # contenu : 5 situations, secteurs, natures de problème, rapports par choix
  lib/
    engine.ts       # logique de calcul (score, profil, biais, pyramide AlterValue)
  components/
    ui.tsx          # primitives UI (Shell, Gauge, Dashboard, Button, Radar)
  screens/
    Results.tsx     # écran résultats (score, radar, coûts cachés)
    FullReport.tsx  # rapport détaillé par décision + biais + recommandation
  App.tsx           # machine à états : landing → secteur → intro → situations → résultats → rapport → lead → merci
```

## Modèle de calcul

- Chaque indicateur démarre à **70/100** et est borné entre 0 et 100.
- Une **Dette Management** (variable cachée) augmente lorsqu'on privilégie la performance court terme au détriment de l'humain.
- Si la **Santé organisationnelle** passe sous **40**, une crise se déclenche à la situation suivante.
- **Score Performance Durable** = Performance × 30 % + Engagement × 25 % + Santé × 25 % + Rétention × 20 %.
- **Coûts cachés estimés** = Dette Management × 2 500 €.

Le profil managérial (Pompier Opérationnel, Architecte Durable, Manager Contrôlant, Leader Collaboratif), le biais dominant et la pyramide d'intervention sont dérivés des décisions prises.

> Modèle de performance durable développé par AlterValue (Vincent Baud).
