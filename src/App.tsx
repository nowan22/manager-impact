import { useState } from "react";
import { Shell, Button, Dashboard } from "./components/ui";
import { Results } from "./screens/Results";
import { FullReport } from "./screens/FullReport";
import { INIT, SECTORS, SITUATIONS } from "./data/situations";
import { clamp } from "./lib/engine";
import type {
  Choice,
  Decision,
  Dimension,
  Indicator,
  Indicators,
  Lead,
  Sector,
  Step,
} from "./data/types";

const CALENDLY_URL = "https://calendly.com/altervalue/echange-strategique";

export default function App() {
  const [step, setStep] = useState<Step>("landing");
  const [sector, setSector] = useState<Sector | null>(null);
  const [situationIdx, setSituationIdx] = useState(0);
  const [state, setState] = useState<Indicators>({ ...INIT });
  const [dette, setDette] = useState(0);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [dimCounts, setDimCounts] = useState<Record<Dimension, number>>({
    technique: 0,
    organisationnelle: 0,
    relationnelle: 0,
    conjoncturelle: 0,
  });
  const [lastResult, setLastResult] = useState<{
    result: string;
    warning?: string;
  } | null>(null);
  const [lead, setLead] = useState<Lead>({
    prenom: "",
    nom: "",
    entreprise: "",
    fonction: "",
    email: "",
    salaries: "",
  });

  const currentSituation = SITUATIONS[situationIdx];

  const reset = () => {
    setStep("landing");
    setSector(null);
    setSituationIdx(0);
    setState({ ...INIT });
    setDette(0);
    setDecisions([]);
    setDimCounts({
      technique: 0,
      organisationnelle: 0,
      relationnelle: 0,
      conjoncturelle: 0,
    });
    setLastResult(null);
  };

  const applyChoice = (choice: Choice) => {
    const next = { ...state };
    (Object.keys(next) as Indicator[]).forEach((k) => {
      const delta = choice.impact[k];
      if (delta != null) next[k] = clamp(next[k] + delta);
    });
    setState(next);
    setDette((d) => d + (choice.impact.dette ?? 0));
    setDecisions((d) => [
      ...d,
      {
        situationId: currentSituation.id,
        choiceId: choice.id,
        choiceLabel: choice.label,
        result: choice.result,
      },
    ]);
    setDimCounts((dc) => {
      const copy = { ...dc };
      choice.dimensions.forEach((dim) => (copy[dim] += 1));
      return copy;
    });
    setLastResult({ result: choice.result, warning: choice.warning });
  };

  const advance = () => {
    setLastResult(null);
    if (state.sante < 40 && situationIdx < SITUATIONS.length - 1) {
      setStep("crisis");
      return;
    }
    if (situationIdx >= SITUATIONS.length - 1) {
      setStep("results");
    } else {
      setSituationIdx((i) => i + 1);
      setStep("situation");
    }
  };

  if (step === "landing") {
    return (
      <Shell>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 border border-ink px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.2em]">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Simulation exécutive · 5 minutes
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl">
              Vos décisions créent-elles de la valeur ou détruisent-elles votre
              organisation ?
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">
              Découvrez en 5 minutes comment vos arbitrages managériaux
              influencent la performance, l'engagement, la santé au travail et les
              coûts cachés.
            </p>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed">
              La plupart des dirigeants découvrent les conséquences de leurs
              décisions plusieurs mois après les avoir prises. Cette simulation
              vous permet d'observer immédiatement leurs impacts humains,
              organisationnels et financiers.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button onClick={() => setStep("sector")}>
                Lancer l'évaluation
              </Button>
              <span className="font-display text-xs uppercase tracking-widest text-muted">
                Durée : 5 minutes · Sans inscription
              </span>
            </div>
          </div>
          <div className="rounded-md border border-border bg-white p-6 shadow-sm">
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Ce que vous évaluerez
            </div>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                ["Performance", "Capacité à livrer dans la durée"],
                ["Engagement", "Mobilisation et adhésion"],
                ["Santé organisationnelle", "Soutenabilité du système"],
                ["Rétention", "Stabilité des compétences clés"],
                ["Rentabilité", "Équilibre économique"],
              ].map(([k, v]) => (
                <li
                  key={k}
                  className="flex items-start justify-between gap-4 border-b border-border pb-3 last:border-0"
                >
                  <span className="font-display text-xs font-semibold uppercase tracking-wider">
                    {k}
                  </span>
                  <span className="text-right text-xs text-muted">{v}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded bg-surface p-4 text-xs italic text-muted">
              « Les problèmes de santé au travail, d'engagement et de turnover ne
              sont pas isolés. Ils sont les conséquences directes de décisions
              prises dans l'organisation du travail. »
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  if (step === "sector") {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl">
          <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            Étape 1 sur 3
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold">
            Dans quel environnement évoluez-vous ?
          </h2>
          <p className="mt-3 text-muted">
            Ce choix adapte uniquement le vocabulaire de la simulation à votre
            contexte.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {SECTORS.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setSector(s);
                  setStep("intro");
                }}
                className="group cursor-pointer rounded-md border border-border bg-white p-6 text-left transition-all hover:border-ink hover:shadow-md"
              >
                <div className="font-display text-xs font-semibold uppercase tracking-widest text-muted group-hover:text-ink">
                  Secteur
                </div>
                <div className="mt-3 font-display text-lg font-semibold">
                  {s.label}
                </div>
              </button>
            ))}
          </div>
        </div>
      </Shell>
    );
  }

  if (step === "intro") {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl">
          <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            Étape 2 sur 3 · Contexte
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold">Votre mission</h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed">
            <p>Vous prenez la responsabilité d'une équipe de 15 collaborateurs.</p>
            <p>
              Votre activité est rentable mais plusieurs signaux faibles
              apparaissent :
            </p>
            <ul className="ml-6 list-disc space-y-1 text-sm">
              <li>pression {sector?.clientWord ?? "client"} élevée</li>
              <li>fatigue croissante</li>
              <li>difficulté de recrutement</li>
              <li>tensions entre performance et bien-être</li>
            </ul>
            <p>
              Votre objectif est de préserver durablement la performance de
              l'organisation.
            </p>
          </div>
          <div className="mt-8 rounded border border-warning/40 bg-warning/10 p-4 text-sm">
            <span className="font-display text-xs font-semibold uppercase tracking-widest text-ink">
              À noter
            </span>
            <p className="mt-1">
              Aucun retour arrière n'est possible. Chaque décision est définitive
              et impacte durablement les indicateurs de votre organisation.
            </p>
          </div>
          <div className="mt-8">
            <Button onClick={() => setStep("situation")}>Commencer</Button>
          </div>
        </div>
      </Shell>
    );
  }

  if (step === "crisis") {
    return (
      <Shell>
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="rounded-md border-l-4 border-danger bg-white p-8">
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-danger">
              Crise organisationnelle déclenchée
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold">
              Votre organisation entre en zone critique
            </h2>
            <p className="mt-4 text-base leading-relaxed">
              Les indicateurs de santé organisationnelle sont passés sous le seuil
              critique de 40. Des arrêts maladie en série, un absentéisme
              inhabituel et une défiance envers le management remontent du terrain.
              La situation suivante se déroulera dans ce climat dégradé.
            </p>
            <div className="mt-8">
              <Button
                onClick={() => {
                  setSituationIdx((i) => i + 1);
                  setStep("situation");
                }}
              >
                Affronter la situation suivante
              </Button>
            </div>
          </div>
          <Dashboard state={state} decisions={decisions} />
        </div>
      </Shell>
    );
  }

  if (step === "situation") {
    return (
      <Shell>
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="flex items-center justify-between">
              <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                Situation {currentSituation.id} sur {SITUATIONS.length}
              </div>
              <div className="flex gap-1">
                {SITUATIONS.map((s, i) => (
                  <div
                    key={s.id}
                    className={`h-1 w-8 rounded-full ${
                      i < situationIdx
                        ? "bg-ink"
                        : i === situationIdx
                          ? "bg-success"
                          : "bg-border"
                    }`}
                  />
                ))}
              </div>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold">
              {currentSituation.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {currentSituation.text}
            </p>

            {!lastResult ? (
              <div className="mt-8">
                <div className="font-display text-sm font-semibold uppercase tracking-wider">
                  {currentSituation.question}
                </div>
                <div className="mt-4 grid gap-3">
                  {currentSituation.choices.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => applyChoice(c)}
                      className="group flex cursor-pointer items-start gap-4 rounded-md border border-border bg-white p-5 text-left transition-all hover:border-ink hover:shadow-md"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink font-display text-sm font-bold">
                        {c.id}
                      </span>
                      <span className="text-sm leading-snug">{c.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-8 space-y-5">
                <div className="rounded-md border border-border bg-white p-6">
                  <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                    Conséquence observée
                  </div>
                  <p className="mt-3 text-base leading-relaxed">
                    {lastResult.result}
                  </p>
                </div>
                {lastResult.warning && (
                  <div className="rounded-md border border-danger/40 bg-danger/5 p-4 text-sm">
                    <span className="font-display text-xs font-semibold uppercase tracking-widest text-danger">
                      Alerte AlterValue
                    </span>
                    <p className="mt-1">{lastResult.warning}</p>
                  </div>
                )}
                <Button onClick={advance}>
                  {situationIdx >= SITUATIONS.length - 1
                    ? "Voir mes résultats"
                    : "Situation suivante"}
                </Button>
              </div>
            )}
          </div>
          <Dashboard state={state} decisions={decisions} />
        </div>
      </Shell>
    );
  }

  if (step === "results") {
    return (
      <Results
        state={state}
        dette={dette}
        dimCounts={dimCounts}
        decisions={decisions}
        onContinue={() => setStep("report")}
        onReset={reset}
      />
    );
  }

  if (step === "report") {
    return (
      <FullReport
        state={state}
        dette={dette}
        dimCounts={dimCounts}
        decisions={decisions}
        onContinue={() => setStep("lead")}
        onBack={() => setStep("results")}
      />
    );
  }

  if (step === "lead") {
    return (
      <Shell>
        <div className="mx-auto max-w-2xl">
          <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            Rapport personnalisé
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold">
            Recevez votre rapport détaillé
          </h2>
          <p className="mt-3 text-muted">
            Obtenez une analyse complète de vos mécanismes de décision et des
            leviers prioritaires d'amélioration.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("thanks");
            }}
            className="mt-8 grid gap-4 rounded-md border border-border bg-white p-6 md:grid-cols-2"
          >
            {(
              [
                ["prenom", "Prénom", "text"],
                ["nom", "Nom", "text"],
                ["entreprise", "Entreprise", "text"],
                ["fonction", "Fonction", "text"],
                ["email", "Email professionnel", "email"],
                ["salaries", "Nombre de salariés", "number"],
              ] as [keyof Lead, string, string][]
            ).map(([key, label, type]) => (
              <label key={key} className="block">
                <span className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                  {label}
                </span>
                <input
                  required
                  type={type}
                  value={lead[key]}
                  onChange={(e) => setLead({ ...lead, [key]: e.target.value })}
                  className="mt-1 w-full border-0 border-b border-border bg-transparent py-2 text-sm focus:border-ink focus:outline-none"
                />
              </label>
            ))}
            <div className="pt-2 md:col-span-2">
              <Button type="submit">Recevoir mon rapport</Button>
            </div>
          </form>
        </div>
      </Shell>
    );
  }

  // thanks
  return (
    <Shell>
      <div className="mx-auto max-w-2xl text-center">
        <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          Confirmation
        </div>
        <h2 className="mt-3 font-display text-4xl font-bold">Merci</h2>
        <p className="mt-6 text-base leading-relaxed">
          Cette simulation est basée sur les principes de performance durable
          développés par AlterValue. Votre rapport personnalisé vous sera transmis
          sous 24 heures.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center justify-center bg-ink px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white hover:bg-ink/90"
          >
            Réserver un échange stratégique
          </a>
          <Button variant="ghost" onClick={reset}>
            Refaire la simulation
          </Button>
        </div>
      </div>
    </Shell>
  );
}
