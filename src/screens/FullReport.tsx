import { Shell, Button } from "../components/ui";
import { CHOICE_REPORTS, PROBLEM_NATURE, SITUATIONS } from "../data/situations";
import {
  COST_PER_DEBT,
  detectBias,
  DIM_LABEL,
  DIMENSIONS,
  getProfile,
  PYRAMIDE_LABEL,
  PYRAMIDE_LEVELS,
  scorePerformanceDurable,
} from "../lib/engine";
import type {
  Decision,
  Dimension,
  Indicators,
  PyramideLevel,
} from "../data/types";

export function FullReport({
  state,
  dette,
  dimCounts,
  decisions,
  onContinue,
  onBack,
}: {
  state: Indicators;
  dette: number;
  dimCounts: Record<Dimension, number>;
  decisions: Decision[];
  onContinue: () => void;
  onBack: () => void;
}) {
  const scorePD = Math.round(scorePerformanceDurable(state));
  const couts = dette * COST_PER_DEBT;
  const detteScore = Math.min(100, dette);

  const reports = decisions.map((d) => ({
    decision: d,
    situation: SITUATIONS.find((s) => s.id === d.situationId)!,
    nature: PROBLEM_NATURE[d.situationId],
    report: CHOICE_REPORTS[`${d.situationId}-${d.choiceId}`],
  }));

  const totalDims = Object.values(dimCounts).reduce((a, b) => a + b, 0) || 1;
  const dimPct = DIMENSIONS.map((d) => ({
    dim: d,
    pct: Math.round((dimCounts[d] / totalDims) * 100),
  }));

  const pyrCounts: Record<PyramideLevel, number> = {
    travail: 0,
    risques: 0,
    sante: 0,
    qvct: 0,
  };
  reports.forEach((r) => {
    if (r.report) pyrCounts[r.report.pyramide] += 1;
  });
  const pyrTotal = Object.values(pyrCounts).reduce((a, b) => a + b, 0) || 1;
  const pyrPct = PYRAMIDE_LEVELS.map((k) => ({
    key: k,
    pct: Math.round((pyrCounts[k] / pyrTotal) * 100),
  }));

  const profileName = getProfile(state, dette).name;

  const avgQuality =
    reports.reduce((acc, r) => acc + (r.report?.quality ?? 0), 0) /
    (reports.length || 1);
  const qvctPct = pyrPct.find((p) => p.key === "qvct")!.pct;
  const bias = detectBias(dette, qvctPct, avgQuality);

  const dominantLever = [...dimPct].sort((a, b) => a.pct - b.pct)[0].dim;

  return (
    <Shell>
      <div className="mx-auto max-w-4xl space-y-12">
        {/* Header */}
        <div>
          <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            Rapport Manager Impact™
          </div>
          <h2 className="mt-3 font-display text-4xl font-bold">Synthèse exécutive</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Analyse détaillée du type de réponse apportée à chaque type de
            situation rencontrée.
          </p>
        </div>

        {/* Executive summary */}
        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-md border border-border bg-white p-6">
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Profil décisionnel dominant
            </div>
            <div className="mt-2 font-display text-2xl font-bold">
              {profileName}
            </div>
          </div>
          <div className="rounded-md border border-border bg-white p-6">
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Score Performance Durable™
            </div>
            <div className="mt-2 font-display text-3xl font-bold tabular-nums">
              {scorePD}
              <span className="text-lg text-muted">/100</span>
            </div>
          </div>
          <div className="rounded-md border border-border bg-white p-6">
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
              Dette Management™
            </div>
            <div className="mt-2 font-display text-3xl font-bold tabular-nums">
              {detteScore}
              <span className="text-lg text-muted">/100</span>
            </div>
          </div>
          <div className="rounded-md border-l-4 border-danger bg-white p-6">
            <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-danger">
              Coûts cachés potentiels
            </div>
            <div className="mt-2 font-display text-3xl font-bold tabular-nums">
              {couts.toLocaleString("fr-FR")} €
            </div>
          </div>
        </section>

        <div className="rounded-md border border-border bg-white p-6">
          <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            Diagnostic principal
          </div>
          <p className="mt-3 text-sm leading-relaxed">
            Vous avez correctement traité plusieurs symptômes visibles mais vous
            avez parfois sous-estimé les causes organisationnelles sous-jacentes.
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Votre risque principal n'est pas la performance. Votre risque
            principal est l'accumulation progressive de tensions
            organisationnelles susceptibles d'affecter durablement l'engagement
            et la rétention.
          </p>
        </div>

        {/* Per-situation analysis */}
        <section>
          <h3 className="font-display text-2xl font-bold">Analyse des décisions</h3>
          <div className="mt-6 space-y-6">
            {reports.map(({ decision, situation, nature, report }) => (
              <article
                key={decision.situationId}
                className="rounded-md border border-border bg-white p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                      Situation {decision.situationId}
                    </div>
                    <h4 className="mt-1 font-display text-xl font-semibold">
                      {situation.title}
                    </h4>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                      Adéquation
                    </div>
                    <div
                      className="font-display text-2xl font-bold tabular-nums"
                      style={{
                        color:
                          report.quality >= 7
                            ? "var(--color-success)"
                            : report.quality >= 5
                              ? "var(--color-warning)"
                              : "var(--color-danger)",
                      }}
                    >
                      {report.quality}/10
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                      Nature du problème
                    </div>
                    <div className="mt-1 font-display text-sm font-semibold">
                      ✅ {DIM_LABEL[nature.dim]}
                    </div>
                    <ul className="mt-2 ml-5 list-disc text-xs text-muted">
                      {nature.description.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                      Votre décision
                    </div>
                    <div className="mt-1 text-sm">{decision.choiceLabel}</div>
                    <div className="mt-2 font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                      Niveau d'intervention
                    </div>
                    <div className="mt-1 text-sm font-semibold">
                      {report.niveau}
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div className="rounded border border-success/30 bg-success/5 p-4">
                    <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-success">
                      Ce que votre décision traite
                    </div>
                    <div className="mt-1 text-sm font-semibold">
                      ✅ {report.treatsKind}
                    </div>
                    <p className="mt-1 text-xs text-muted">{report.treats}</p>
                  </div>
                  {report.notTreats && (
                    <div className="rounded border border-danger/30 bg-danger/5 p-4">
                      <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-danger">
                        Ce que votre décision ne traite pas
                      </div>
                      <div className="mt-1 text-sm font-semibold">
                        ❌ {report.notTreats.kind}
                      </div>
                      <ul className="mt-2 ml-5 list-disc text-xs text-muted">
                        {report.notTreats.items.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                      Effets court terme
                    </div>
                    <ul className="mt-2 ml-5 list-disc text-sm">
                      {report.shortTerm.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                      Effets moyen terme
                    </div>
                    <ul className="mt-2 ml-5 list-disc text-sm">
                      {report.midTerm.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 border-l-2 border-ink pl-4">
                  <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                    Lecture AlterValue
                  </div>
                  <p className="mt-1 text-sm italic leading-relaxed">
                    {report.altervalueReading}
                  </p>
                </div>

                {report.alert && (
                  <div className="mt-4 rounded border border-danger/40 bg-danger/5 p-3 text-xs">
                    <span className="font-display text-[10px] font-semibold uppercase tracking-widest text-danger">
                      Alerte AlterValue
                    </span>
                    <p className="mt-1">{report.alert}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Cartographie */}
        <section className="rounded-md border border-border bg-white p-6">
          <h3 className="font-display text-2xl font-bold">
            Cartographie de vos interventions
          </h3>
          <p className="mt-2 text-sm text-muted">
            Répartition de vos réponses par dimension.
          </p>
          <div className="mt-5 space-y-3">
            {dimPct.map(({ dim, pct }) => (
              <div key={dim}>
                <div className="flex justify-between text-xs">
                  <span className="font-display font-semibold uppercase tracking-wider">
                    {DIM_LABEL[dim]}
                  </span>
                  <span className="font-semibold tabular-nums">{pct} %</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-surface">
                  <div
                    className="h-full rounded-full bg-ink transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pyramide */}
        <section className="rounded-md border border-border bg-white p-6">
          <h3 className="font-display text-2xl font-bold">Pyramide AlterValue</h3>
          <p className="mt-2 text-sm text-muted">Où intervenez-vous ?</p>
          <div className="mt-5 space-y-3">
            {PYRAMIDE_LEVELS.map((k) => {
              const pct = pyrPct.find((p) => p.key === k)!.pct;
              return (
                <div key={k} className="rounded border border-border p-4">
                  <div className="flex justify-between">
                    <div>
                      <div className="font-display text-sm font-semibold">
                        {PYRAMIDE_LABEL[k].title}
                      </div>
                      <div className="text-xs text-muted">
                        {PYRAMIDE_LABEL[k].sub}
                      </div>
                    </div>
                    <div className="font-display text-2xl font-bold tabular-nums">
                      {pct} %
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bias */}
        <section className="rounded-md border-l-4 border-warning bg-white p-6">
          <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-warning">
            Votre principal biais managérial
          </div>
          <h3 className="mt-2 font-display text-2xl font-bold">{bias.name}</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                Manifestations observées
              </div>
              <ul className="mt-2 ml-5 list-disc text-sm">
                {bias.manif.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                Risque associé
              </div>
              <p className="mt-2 text-sm">{bias.risk}</p>
              <div className="mt-4 font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
                Recommandation
              </div>
              <p className="mt-2 text-sm">{bias.reco}</p>
            </div>
          </div>
        </section>

        {/* What you learned */}
        <section className="rounded-md bg-ink p-6 text-white">
          <h3 className="font-display text-2xl font-bold">
            Ce que vous avez appris
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/80">
            Les difficultés rencontrées dans votre simulation ne sont pas
            apparues au niveau du bien-être, de la QVCT ou de l'engagement. Elles
            sont apparues au niveau du travail :
          </p>
          <ul className="mt-3 ml-5 list-disc text-sm text-white/80">
            <li>organisation du travail</li>
            <li>qualité des relations</li>
            <li>gestion des ressources</li>
            <li>arbitrages managériaux</li>
          </ul>
          <p className="mt-4 text-sm text-white/90">
            Le bien-être est une conséquence. La performance durable est produite
            à la base de la pyramide.
          </p>
        </section>

        {/* Final recommendation */}
        <section className="rounded-md border border-border bg-white p-6">
          <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
            Recommandation finale AlterValue
          </div>
          <p className="mt-3 text-sm leading-relaxed">
            Vous ne pilotez pas uniquement des délais, des budgets et des
            ressources. Vous pilotez également{" "}
            <strong>
              la confiance, la charge, la coopération, la santé organisationnelle
            </strong>
            . Ces dimensions constituent des actifs économiques invisibles dont
            l'impact est souvent supérieur aux coûts visibles.
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            Votre simulation suggère que votre principal levier d'amélioration se
            situe dans la dimension{" "}
            <strong>{DIM_LABEL[dominantLever]}</strong>. C'est probablement là
            que se trouve aujourd'hui votre plus grand gisement de performance
            durable.
          </p>
        </section>

        <div className="flex flex-wrap gap-3">
          <Button onClick={onContinue}>Recevoir mon rapport personnalisé</Button>
          <Button variant="ghost" onClick={onBack}>
            Retour aux résultats
          </Button>
        </div>
      </div>
    </Shell>
  );
}
