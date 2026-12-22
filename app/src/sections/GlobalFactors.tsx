import NewsPhoto from '@/components/NewsPhoto';
import { useMemo, useState } from 'react';
import {
  FOREIGN_STOCKS, GLOBAL_INDICATORS, CHANNELS, GLOBAL_NEWS, changePctOf,
  type GlobalRole, type Impact,
} from '@/data/market';
import type { PageId } from '@/types';
import Sparkline from '@/components/Sparkline';
import Ticker, { type TickerEntry } from '@/components/Ticker';
import { ChangePill, PageHead } from '@/components/chrome';

const DIR_STYLE = {
  positive: { text: 'text-up', label: 'Usually helps the NSE', arrow: '▲' },
  negative: { text: 'text-down', label: 'Usually pressures the NSE', arrow: '▼' },
  mixed: { text: 'text-warn', label: 'Cuts both ways', arrow: '◆' },
} as const;

const IMPACT_STYLE: Record<Impact, { bar: string; text: string; tag: string; arrow: string }> = {
  positive: { bar: 'bg-up', text: 'text-up', tag: 'Supportive for NSE', arrow: '▲' },
  negative: { bar: 'bg-down', text: 'text-down', tag: 'Pressure on NSE', arrow: '▼' },
  neutral: { bar: 'bg-warn', text: 'text-warn', tag: 'Watch', arrow: '◆' },
};

const ROLES: ('All' | GlobalRole)[] = ['All', 'Parent company', 'Regional peer', 'Global barometer'];

function SectionHead({ eyebrow, title, blurb }: { eyebrow: string; title: string; blurb?: string }) {
  return (
    <div className="mb-6 max-w-3xl">
      <p className="microlabel mb-2">{eyebrow}</p>
      <h2 className="font-display text-2xl font-semibold text-ink md:text-3xl">{title}</h2>
      {blurb && <p className="mt-2 text-[14.5px] leading-relaxed text-dim">{blurb}</p>}
    </div>
  );
}

export default function GlobalFactors({ go }: { go: (p: PageId) => void }) {
  const [role, setRole] = useState<'All' | GlobalRole>('All');

  const stocks = useMemo(
    () => (role === 'All' ? FOREIGN_STOCKS : FOREIGN_STOCKS.filter((s) => s.role === role)),
    [role],
  );

  const tickerItems: TickerEntry[] = useMemo(
    () => [
      ...GLOBAL_INDICATORS.map((g) => ({
        key: g.short,
        label: g.short,
        value: g.value.toLocaleString(undefined, { minimumFractionDigits: g.decimals, maximumFractionDigits: g.decimals }) + (g.unit ?? ''),
        pct: g.changePct,
      })),
      ...FOREIGN_STOCKS.slice(0, 8).map((s) => ({
        key: s.symbol,
        label: `${s.symbol}·${s.exchange}`,
        value: s.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        pct: changePctOf(s),
      })),
    ],
    [],
  );

  const fmt = (v: number) => v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="rise-in">
      <PageHead
        eyebrow="External forces"
        title="Global"
        accent="factors"
        maxW="max-w-6xl"
        right={
          <button onClick={() => go('dashboard')} className="btn btn-ghost">
            ← Back to NSE dashboard
          </button>
        }
      />

      <Ticker items={tickerItems} />

      <div className="mx-auto max-w-6xl space-y-14 px-5 py-8 md:px-8 md:py-12">
        {/* intro */}
        <section>
          <p className="font-display max-w-4xl text-[24px] font-medium leading-[1.3] text-ink md:text-[32px]">
            The NSE doesn&rsquo;t move in isolation. Foreign stocks, global interest rates, oil and
            overseas owners all reach Nairobi &mdash; <span className="italic text-ink/60">here is how.</span>
          </p>
          <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-dim">
            Everything on this page is outside Kenya. It is kept apart from the NSE dashboard on purpose: these
            are not Kenyan investments, they are the outside factors that influence Kenyan ones.
          </p>
        </section>

        {/* ── transmission channels ───────────────────────── */}
        <section>
          <SectionHead
            eyebrow="How it reaches Nairobi"
            title="Six channels from the world to the NSE"
            blurb="Each card follows a global event step by step until it shows up in NSE prices or the shilling."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {CHANNELS.map((c) => {
              const d = DIR_STYLE[c.direction];
              return (
                <article key={c.id} className="card flex flex-col p-6">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="tag">
                      {c.tag}
                    </span>
                    <span className={`text-[10.5px] font-bold tracking-wide ${d.text}`}>
                      {d.arrow} {d.label}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink">{c.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-dim">{c.summary}</p>

                  <ol className="mt-5 space-y-0">
                    {c.chain.map((step, i) => (
                      <li key={step} className="relative flex gap-3 pb-3 last:pb-0">
                        {i < c.chain.length - 1 && (
                          <span className="absolute left-[11px] top-6 h-[calc(100%-12px)] w-px bg-line" aria-hidden />
                        )}
                        <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center border border-ink/30 bg-panel text-[10.5px] font-bold text-ink">
                          {i + 1}
                        </span>
                        <span className="pt-0.5 text-[13px] leading-snug text-ink">{step}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t hairline pt-4">
                    <span className="microlabel mr-1">NSE exposure</span>
                    {c.affects.map((t) => (
                      <span key={t} className="tick">
                        {t}
                      </span>
                    ))}
                    <span className="ml-auto text-[10.5px] font-semibold tracking-wide text-faint">
                      Watch: {c.watch}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── global indicators ───────────────────────────── */}
        <section>
          <SectionHead
            eyebrow="Global dashboard"
            title="Indicators to watch"
            blurb="The world numbers that matter most for Kenya, each with a one-line reason."
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GLOBAL_INDICATORS.map((g) => (
              <div key={g.short} className="card flex flex-col gap-3 p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[12px] font-bold tracking-wider text-dim">{g.short}</span>
                  <ChangePill pct={g.changePct} />
                </div>
                <div className="flex items-end justify-between gap-2">
                  <span className="font-num text-lg font-medium text-ink">
                    {g.value.toLocaleString(undefined, { minimumFractionDigits: g.decimals, maximumFractionDigits: g.decimals })}
                    {g.unit}
                  </span>
                  <Sparkline data={g.history} width={64} height={24} positive={g.changePct >= 0} />
                </div>
                <p className="text-[11.5px] leading-snug text-faint">{g.name}</p>
                <p className="border-t hairline pt-3 text-[12px] leading-relaxed text-dim">{g.kenya}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── foreign stocks ──────────────────────────────── */}
        <section>
          <SectionHead
            eyebrow="Foreign stocks"
            title="Overseas shares that move Kenyan ones"
            blurb="These are not NSE-listed. We track them because they own, benchmark or set the mood for companies that are."
          />

          <div className="mb-5 flex flex-wrap gap-2">
            {ROLES.map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                aria-pressed={role === r}
                className="chip"
              >
                {r}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {stocks.map((s) => {
              const p = changePctOf(s);
              return (
                <article key={s.symbol} className="card flex flex-col gap-4 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-semibold text-ink">{s.symbol}</h3>
                        <span className="tag">
                          {s.exchange}
                        </span>
                        <span className="tag">
                          {s.role.toUpperCase()}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[12.5px] text-dim">{s.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-num text-[15px] font-medium text-ink">
                        <span className="mr-1 text-[10.5px] text-faint">{s.currency}</span>
                        {fmt(s.price)}
                      </p>
                      <ChangePill pct={p} />
                    </div>
                  </div>

                  <Sparkline data={s.history} width={400} height={44} positive={p >= 0} className="h-11 w-full" />

                  <p className="text-[13px] leading-relaxed text-dim">{s.why}</p>

                  <div className="flex flex-wrap items-center gap-2 border-t hairline pt-3">
                    <span className="microlabel mr-1">Influences</span>
                    {s.affects.map((t) => (
                      <button
                        key={t}
                        onClick={() => go('dashboard')}
                        title="Open the NSE dashboard"
                        className="tick"
                      >
                        {t} <span className="opacity-60">NSE</span>
                      </button>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── global news with Kenya effect ───────────────── */}
        <section>
          <SectionHead
            eyebrow="World headlines"
            title="What happened abroad — and what it means here"
            blurb="Each story ends with a plain-language read-through to Kenya."
          />
          <ol className="space-y-3">
            {GLOBAL_NEWS.map((n) => {
              const st = IMPACT_STYLE[n.impact];
              return (
                <li key={n.id} className="card relative overflow-hidden pl-6 pr-5">
                  <span className={`absolute bottom-0 left-0 top-0 z-10 w-1 ${st.bar}`} />
                  <NewsPhoto id={n.id} className="-ml-6 -mr-5" />
                  <div className="py-5">
                    <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <span className="font-num text-[11.5px] font-medium text-dim">{n.time}</span>
                      <span className="tag">
                        {n.region}
                      </span>
                      <span className={`text-[10.5px] font-bold tracking-[0.1em] ${st.text}`}>
                        {st.arrow} {st.tag.toUpperCase()}
                      </span>
                      <span className="ml-auto text-[10px] font-semibold tracking-[0.12em] text-faint">
                        {n.source.toUpperCase()}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold leading-snug text-ink">{n.headline}</h3>
                    <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-dim">{n.summary}</p>

                    <div className="mt-4 note p-4">
                      <p className="microlabel mb-1.5">Effect on Kenya</p>
                      <p className="text-[13.5px] leading-relaxed text-ink">{n.kenyaEffect}</p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="microlabel mr-1">Watch</span>
                      {n.affects.map((t) => (
                        <span key={t} className="tick">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-6 text-center text-[10.5px] font-semibold tracking-[0.14em] text-faint">
            SAMPLE DATA FOR LAYOUT PURPOSES · NOT INVESTMENT ADVICE
          </p>
        </section>
      </div>
    </div>
  );
}
