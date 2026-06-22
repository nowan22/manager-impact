import { useMemo } from "react";
import { Shell, Gauge, Button, Radar } from "../components/ui";
import {
  COST_PER_DEBT,
  DIM_LABEL,
  DIMENSIONS,
  dominantDimension,
  getProfile,
  scorePerformanceDurable,
} from "../lib/engine";
import type { Decision, Dimension, Indicators } from "../data/types";

export function Results({
  state,
  dette,
  dimCounts,
  decisions,
  onContinue,
  onReset,
}: {
  state: Indicators;
  dette: number;
  dimCounts: Record<Dimension, number>;
  decisions: Decision[];
  onContinue: () => void;
  onReset: () => void;
}) {
  const scorePD = useMemo(() => scorePerformanceDurable(state), [state]);
  const profile = useMemo(() => getProfile(state, dette), [state, dette]);
  const dominant = useMemo(
    () => DIM_LABEL[dominantDimension(dimCounts)].toLowerCase(),
    [dimCounts],
  );
  const couts = dette * COST_PER_DEBT;

  return (
    <Shell>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-8">
          <div>
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Analyse exécutive · Manager Impact™
            </div>
            <h2 className="mt-3 font-display text-4xl font-bold">Vos résultats</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-md border border-border bg-white p-6">
              <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                Score Performance Durable
              </div>
              <div className="mt-2 font-display text-5xl font-bold tabular-nums">
                {Math.round(scorePD)}
                <span className="text-xl text-muted">/100</span>
              </div>
              <p className="mt-2 text-xs text-muted">
                Pondération : Performance 30 % · Engagement 25 % · Santé 25 % ·
                Rétention 20 %
              </p>
            </div>
            <div className="rounded-md border border-border bg-ink p-6 text-white">
              <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                Profil managérial
              </div>
              <div className="mt-2 font-display text-2xl font-bold">
                {profile.name}
              </div>
              <p className="mt-2 text-sm leading-snug text-white/80">
                {profile.text}
              </p>
            </div>
          </div>

          <Radar state={state} />

          <div className="rounded-md border border-border bg-white p-6">
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Analyse AlterValue · Niveau d'intervention dominant
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {DIMENSIONS.map((d) => (
                <div key={d} className="text-center">
                  <div className="font-display text-2xl font-bold tabular-nums">
                    {dimCounts[d]}
                  </div>
                  <div className="mt-1 font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                    {d}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 border-l-2 border-success pl-4">
              <p className="text-sm leading-relaxed">
                Votre principal risque n'est pas la QVCT. Votre principal risque
                est la dégradation de la dimension <strong>{dominant}</strong> du
                travail.
              </p>
            </div>
          </div>

          <div className="rounded-md border-l-4 border-danger bg-white p-6">
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-danger">
              Coûts cachés estimés
            </div>
            <div className="mt-2 font-display text-3xl font-bold tabular-nums">
              {couts.toLocaleString("fr-FR")} €
            </div>
            <p className="mt-2 text-sm text-muted">
              Les décisions prises dans cette simulation pourraient générer jusqu'à{" "}
              {couts.toLocaleString("fr-FR")} € de coûts cachés annuels dans une
              organisation de 100 salariés (absentéisme, turnover, désengagement,
              qualité dégradée).
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button onClick={onContinue}>Recevoir mon rapport détaillé</Button>
            <Button variant="ghost" onClick={onReset}>
              Refaire la simulation
            </Button>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-md border border-border bg-white p-5">
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Indicateurs finaux
            </div>
            <div className="mt-3 grid gap-2">
              <Gauge label="Performance" value={state.performance} />
              <Gauge label="Engagement" value={state.engagement} />
              <Gauge label="Santé organisationnelle" value={state.sante} />
              <Gauge label="Rétention" value={state.retention} />
              <Gauge label="Rentabilité" value={state.rentabilite} />
            </div>
            <div className="mt-4 rounded bg-surface p-3">
              <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                Dette de management
              </div>
              <div className="font-display text-2xl font-bold tabular-nums">
                {dette}
              </div>
            </div>
          </div>
          <div className="rounded-md border border-border bg-white p-5">
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Journal de bord
            </div>
            <ol className="mt-3 space-y-3">
              {decisions.map((d) => (
                <li key={d.situationId} className="border-l-2 border-ink pl-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Situation {d.situationId} · Choix {d.choiceId}
                  </div>
                  <div className="mt-1 text-xs leading-snug">{d.choiceLabel}</div>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </Shell>
  );
}
