import { STOCKS, FX_PAIRS, changePctOf } from '@/data/market';

export interface TickerEntry {
  key: string;
  label: string;
  value: string;
  pct: number;
}

function TickerItem({ label, value, pct }: Omit<TickerEntry, 'key'>) {
  const up = pct >= 0;
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap px-5 text-[11.5px]">
      <span className="font-semibold tracking-wide text-dim">{label}</span>
      <span className="font-num text-ink">{value}</span>
      <span className={`font-num ${up ? 'text-up' : 'text-down'}`}>
        {up ? '▲' : '▼'} {Math.abs(pct).toFixed(2)}%
      </span>
      <span className="text-line">◆</span>
    </span>
  );
}

/** Default ticker = NSE counters + shilling pairs. Pass `items` to override (used on the Global page). */
export function kenyaTickerItems(): TickerEntry[] {
  return [
    ...STOCKS.map((s) => ({
      key: s.symbol,
      label: s.symbol,
      value: s.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      pct: changePctOf(s),
    })),
    ...FX_PAIRS.map((f) => ({
      key: f.pair,
      label: f.pair,
      value: f.rate.toLocaleString(undefined, { minimumFractionDigits: f.decimals, maximumFractionDigits: f.decimals }),
      pct: f.changePct,
    })),
  ];
}

export default function Ticker({ items = kenyaTickerItems() }: { items?: TickerEntry[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y hairline bg-panel/70" aria-label="Market ticker">
      <div className="ticker-track flex w-max py-2.5">
        {doubled.map((it, i) => (
          <TickerItem key={`${it.key}-${i}`} label={it.label} value={it.value} pct={it.pct} />
        ))}
      </div>
    </div>
  );
}
