export function LiveBadge({ label = 'SAMPLE DATA' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-dim">
      <span className="live-dot inline-block h-1.5 w-1.5 rounded-full" style={{ background: 'rgb(var(--gold-fill))' }} />
      {label}
    </span>
  );
}

export function ChangePill({ pct, className = '' }: { pct: number; className?: string }) {
  const up = pct >= 0;
  return (
    <span
      className={`font-num inline-flex items-center gap-1 text-[11.5px] font-medium ${up ? 'text-up' : 'text-down'} ${className}`}
    >
      <svg viewBox="0 0 10 10" className={`h-2 w-2 ${up ? '' : 'rotate-180'}`} fill="currentColor" aria-hidden>
        <path d="M5 1l4 7H1z" />
      </svg>
      {Math.abs(pct).toFixed(2)}%
    </span>
  );
}

export function PanelTitle({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b hairline px-4 py-3.5">
      <h2 className="microlabel !text-ink">{children}</h2>
      {right}
    </div>
  );
}

/** Consistent page heading used on inner pages */
export function PageHead({
  eyebrow,
  title,
  accent,
  right,
  maxW = 'max-w-[1280px]',
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  right?: React.ReactNode;
  maxW?: string;
}) {
  return (
    <div className={`mx-auto flex ${maxW} flex-wrap items-end justify-between gap-4 px-5 pb-5 pt-8 md:px-8`}>
      <div>
        <p className="microlabel mb-3">{eyebrow}</p>
        <h1 className="font-display text-4xl font-medium leading-[1.05] text-ink md:text-5xl">
          {title}
          {accent && <span className="italic text-ink/60"> {accent}</span>}
        </h1>
        <span className="gold-rule mt-4" />
      </div>
      {right}
    </div>
  );
}
