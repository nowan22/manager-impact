import type { ReactNode } from "react";
import type { Decision, Indicators } from "../data/types";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-sm bg-ink" />
            <div className="font-display text-sm font-bold tracking-widest uppercase">
              Manager Impact<span className="align-super text-[0.6em]">™</span>
            </div>
          </div>
          <div className="font-display text-xs uppercase tracking-widest text-muted">
            AlterValue · Performance durable
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
      <footer className="border-t border-border bg-white">
        <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-muted">
          © AlterValue — Modèle Vincent Baud · Simulation exécutive
        </div>
      </footer>
    </div>
  );
}

export function Gauge({ label, value }: { label: string; value: number }) {
  const v = Math.max(0, Math.min(100, value));
  const color =
    v >= 70 ? "var(--color-success)" : v >= 50 ? "var(--color-warning)" : "var(--color-danger)";
  return (
    <div className="rounded-md border border-border bg-white p-3">
      <div className="flex items-baseline justify-between">
        <span className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
          {label}
        </span>
        <span
          className="font-display text-lg font-bold tabular-nums"
          style={{ color }}
        >
          {Math.round(v)}
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${v}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  type = "button",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer";
  const styles =
    variant === "primary"
      ? "bg-ink text-white hover:bg-ink/90"
      : "border border-ink text-ink hover:bg-ink hover:text-white";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles}`}
    >
      {children}
    </button>
  );
}

export function Journal({ decisions }: { decisions: Decision[] }) {
  return (
    <div className="rounded-md border border-border bg-white p-4">
      <div className="font-display text-[10px] font-semibold uppercase tracking-widest text-muted">
        Journal de bord
      </div>
      {decisions.length === 0 ? (
        <p className="mt-2 text-xs text-muted">
          Aucune décision enregistrée. Chaque décision sera définitive.
        </p>
      ) : (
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
      )}
    </div>
  );
}

export function Dashboard({
  state,
  decisions,
}: {
  state: Indicators;
  decisions: Decision[];
}) {
  return (
    <aside className="space-y-4">
      <div className="grid grid-cols-1 gap-2">
        <Gauge label="Performance" value={state.performance} />
        <Gauge label="Engagement" value={state.engagement} />
        <Gauge label="Santé organisationnelle" value={state.sante} />
        <Gauge label="Rétention" value={state.retention} />
        <Gauge label="Rentabilité" value={state.rentabilite} />
      </div>
      <Journal decisions={decisions} />
    </aside>
  );
}

export function Radar({ state }: { state: Indicators }) {
  const axes: { key: keyof Indicators; label: string }[] = [
    { key: "performance", label: "Performance" },
    { key: "engagement", label: "Engagement" },
    { key: "sante", label: "Santé" },
    { key: "retention", label: "Rétention" },
    { key: "rentabilite", label: "Rentabilité" },
  ];
  const size = 360;
  const cx = size / 2;
  const cy = size / 2;
  const r = 130;
  const n = axes.length;
  const angle = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (i: number, val: number): [number, number] => {
    const rr = (val / 100) * r;
    return [cx + rr * Math.cos(angle(i)), cy + rr * Math.sin(angle(i))];
  };
  const polyPoints = axes
    .map((a, i) => point(i, state[a.key]))
    .map(([x, y]) => `${x},${y}`)
    .join(" ");

  return (
    <div className="rounded-md border border-border bg-white p-6">
      <div className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
        Cartographie des indicateurs
      </div>
      <div className="mt-4 flex justify-center">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {[0.25, 0.5, 0.75, 1].map((s) => (
            <polygon
              key={s}
              points={axes
                .map((_, i) => {
                  const rr = r * s;
                  return `${cx + rr * Math.cos(angle(i))},${cy + rr * Math.sin(angle(i))}`;
                })
                .join(" ")}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth={1}
            />
          ))}
          {axes.map((_, i) => {
            const [x, y] = point(i, 100);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={x}
                y2={y}
                stroke="#e2e8f0"
                strokeWidth={1}
              />
            );
          })}
          <polygon
            points={polyPoints}
            fill="rgba(42, 157, 143, 0.25)"
            stroke="var(--color-success)"
            strokeWidth={2}
          />
          {axes.map((a, i) => {
            const [x, y] = point(i, 118);
            return (
              <text
                key={a.key}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={11}
                fontFamily="Montserrat, sans-serif"
                fontWeight={600}
                fill="var(--color-ink)"
                style={{ textTransform: "uppercase", letterSpacing: "0.1em" }}
              >
                {a.label}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
