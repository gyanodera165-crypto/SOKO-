import { useMemo, useState } from 'react';
import { STOCKS, FX_PAIRS, INDICES, SECTORS, changePctOf, type Stock } from '@/data/market';
import type { PageId } from '@/types';
import { useLiveTick, drift } from '@/hooks/useLiveTick';
import Sparkline from '@/components/Sparkline';
import BigChart from '@/components/BigChart';
import Ticker from '@/components/Ticker';
import { LiveBadge, ChangePill, PanelTitle, PageHead } from '@/components/chrome';

function livePrice(s: Stock, tick: number) {
  return drift(s.price, tick, s.symbol.charCodeAt(0), 0.003);
}

export default function Dashboard({ go }: { go: (p: PageId) => void }) {
  const tick = useLiveTick();
  const [selected, setSelected] = useState<string>('SCOM');
  const [sector, setSector] = useState<string>('All');

  const stock = useMemo(
    () => STOCKS.find((s) => s.symbol === selected) ?? STOCKS[0],
    [selected],
  );

  const price = livePrice(stock, tick);
  const basePct = changePctOf(stock);
  const pct = basePct + ((price - stock.price) / stock.price) * 100;
  const up = pct >= 0;

  const hist = useMemo(() => [...stock.history.slice(1), price], [stock, price]);
  const dayHigh = Math.max(...hist);
  const dayLow = Math.min(...hist);

  const movers = useMemo(
    () => [...STOCKS].sort((a, b) => Math.abs(changePctOf(b)) - Math.abs(changePctOf(a))).slice(0, 5),
    [],
  );

  const rows = sector === 'All' ? STOCKS : STOCKS.filter((s) => s.sector === sector);

  const fmt = (v: number) =>
    v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="rise-in">
      <PageHead
        eyebrow="Nairobi Securities Exchange"
        title="NSE market"
        accent="dashboard"
        right={
          <div className="flex items-center gap-3">
            <span className="hidden text-[10.5px] font-semibold tracking-[0.14em] text-faint sm:inline">
              FEED {String(tick % 1000).padStart(3, '0')} · SIMULATED
            </span>
            <LiveBadge />
          </div>
        }
      />

      <Ticker />

      <div className="mx-auto grid max-w-[1280px] gap-4 px-5 py-6 md:px-8 lg:grid-cols-[270px_minmax(0,1fr)_320px]">
        {/* ── left rail: indices + movers ─────────────── */}
        <div className="space-y-4">
          <section className="card overflow-hidden">
            <PanelTitle>NSE indices</PanelTitle>
            <ul>
              {INDICES.map((ix) => (
                <li key={ix.short} className="flex items-center justify-between gap-2 border-b hairline px-4 py-3 last:border-0">
                  <div>
                    <p className="text-[12px] font-bold tracking-wider text-ink">{ix.short}</p>
                    <p className="text-[11px] text-dim">{ix.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-num text-[12.5px] text-ink">
                      {ix.value.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>
                    <ChangePill pct={ix.changePct} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="card overflow-hidden">
            <PanelTitle>Top movers</PanelTitle>
            <ul>
              {movers.map((m) => (
                <li key={m.symbol}>
                  <button
                    onClick={() => setSelected(m.symbol)}
                    className="flex min-h-[48px] w-full items-center justify-between gap-2 border-b hairline px-4 py-2.5 text-left transition-colors last:border-0 hover:bg-panel2"
                  >
                    <div>
                      <p className="text-[12px] font-bold tracking-wider text-ink">{m.symbol}</p>
                      <p className="text-[11px] text-dim">{m.name}</p>
                    </div>
                    <ChangePill pct={changePctOf(m)} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* ── center: selected stock + table ────────────── */}
        <div className="min-w-0 space-y-4">
          <section className="card overflow-hidden">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b hairline px-4 py-4 md:px-5">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-3xl font-semibold text-ink">{stock.symbol}</h2>
                  <span className="tag">
                    {stock.exchange} · {stock.sector.toUpperCase()}
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] text-dim">{stock.name}</p>
              </div>
              <div className="text-right">
                <p className={`font-num text-2xl font-semibold ${up ? 'text-up' : 'text-down'}`}>
                  {stock.currency} {fmt(price)}
                </p>
                <ChangePill pct={pct} className="!text-[12.5px]" />
              </div>
            </div>

            <div className="px-2 pt-3 md:px-3">
              <BigChart data={hist} positive={up} />
            </div>

            <div className="grid grid-cols-2 gap-px border-t hairline bg-line sm:grid-cols-4">
              {[
                ['Prev close', `${stock.currency} ${fmt(stock.prevClose)}`],
                ['Day range', `${fmt(dayLow)} – ${fmt(dayHigh)}`],
                ['Volume', stock.volume],
                ['Mkt cap', `${stock.currency} ${stock.marketCap}`],
              ].map(([k, v]) => (
                <div key={k} className="bg-panel px-4 py-3">
                  <p className="microlabel">{k}</p>
                  <p className="font-num mt-1 text-[12.5px] text-ink">{v}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card overflow-hidden">
            <PanelTitle right={<span className="text-[10.5px] font-semibold text-faint">{rows.length} LISTINGS</span>}>
              NSE counters · last price
            </PanelTitle>

            {/* sector filter */}
            <div className="flex gap-2 overflow-x-auto border-b hairline px-4 py-3">
              {SECTORS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSector(s)}
                  className="chip" aria-pressed={sector === s}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full sm:min-w-[560px] border-collapse text-left">
                <thead>
                  <tr className="border-b hairline">
                    {['Symbol', 'Last (KES)', 'Δ 24h', 'Trend', 'Volume'].map((h, i) => (
                      <th key={h} className={`microlabel px-4 py-2.5 font-semibold ${i > 0 ? 'text-right' : ''} ${i === 3 ? 'hidden sm:table-cell' : ''} ${i === 4 ? 'hidden sm:table-cell' : ''}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((s) => {
                    const lp = livePrice(s, tick);
                    const p = changePctOf(s) + ((lp - s.price) / s.price) * 100;
                    const isSel = s.symbol === selected;
                    return (
                      <tr
                        key={s.symbol}
                        onClick={() => setSelected(s.symbol)}
                        className={`cursor-pointer border-b hairline transition-colors last:border-0 ${
                          isSel ? 'bg-panel2' : 'hover:bg-panel2/60'
                        }`}
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <span className={`h-7 w-[2px] ${p >= 0 ? 'bg-up' : 'bg-down'}`} />
                            <div>
                              <p className="text-[12.5px] font-bold tracking-wider text-ink">{s.symbol}</p>
                              <p className="max-w-[170px] truncate text-[11px] text-dim">{s.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="font-num px-4 py-3 text-right text-[12.5px] text-ink">{fmt(lp)}</td>
                        <td className="px-4 py-3 text-right">
                          <ChangePill pct={p} />
                        </td>
                        <td className="hidden px-4 py-3 sm:table-cell">
                          <div className="flex justify-end">
                            <Sparkline data={s.history} positive={p >= 0} />
                          </div>
                        </td>
                        <td className="font-num hidden px-4 py-3 text-right text-[11.5px] text-dim sm:table-cell">{s.volume}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* ── right rail: shilling + link to global ─────────── */}
        <div className="space-y-4 lg:sticky lg:top-[96px] lg:h-fit">
          <section className="card overflow-hidden">
            <PanelTitle right={<LiveBadge label="FX" />}>Kenyan shilling</PanelTitle>
            <ul>
              {FX_PAIRS.map((f) => (
                <li key={f.pair} className="border-b hairline px-4 py-3 last:border-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-bold tracking-wider text-ink">{f.pair}</p>
                      <p className="truncate text-[11px] text-dim">{f.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-num text-[13.5px] text-ink">
                        {f.rate.toLocaleString(undefined, {
                          minimumFractionDigits: f.decimals,
                          maximumFractionDigits: f.decimals,
                        })}
                      </p>
                      <ChangePill pct={f.changePct} />
                    </div>
                  </div>
                  <div className="mt-2">
                    <Sparkline data={f.history} width={268} height={30} positive={f.changePct >= 0} className="w-full" />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <button
            onClick={() => go('global')}
            className="card group w-full p-5 text-left transition-colors hover:border-ink/40"
          >
            <p className="microlabel mb-2">Beyond Kenya</p>
            <p className="font-display text-lg font-semibold leading-snug text-ink">
              Foreign stocks, oil &amp; the dollar live on the Global Factors page.
            </p>
            <p className="mt-2 text-[12.5px] leading-relaxed text-dim">
              See how they reach the NSE, step by step.
            </p>
            <span className="mt-3 inline-block link-arrow">
              Open Global Factors <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
