import { INDICES, FX_PAIRS, NEWS } from '@/data/market';
import { HERO, OBJECTIVE } from '@/data/content';
import type { PageId } from '@/types';
import Sparkline from '@/components/Sparkline';
import { ChangePill } from '@/components/chrome';
import Gold3D from '@/components/Gold3D';

const STEPS = [
  { n: '01', title: 'See what happened', key: 'headline' },
  { n: '02', title: 'Understand why it matters', key: 'summary' },
  { n: '03', title: 'Know who is affected', key: 'tickers' },
] as const;

export default function Home({ go }: { go: (p: PageId) => void }) {
  const usdkes = FX_PAIRS[0];
  const fmt = (v: number) => v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const tiles = [
    ...INDICES.map((ix) => ({ key: ix.short, label: ix.short, name: ix.name, pct: ix.changePct, history: ix.history, value: fmt(ix.value) })),
    { key: usdkes.pair, label: usdkes.pair, name: 'Kenyan shilling per US dollar', pct: usdkes.changePct, history: usdkes.history, value: fmt(usdkes.rate) },
  ];
  const example = NEWS[0];

  const scrollToHow = () =>
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="rise-in">
      {/* ── Hero stage ───────────────────────────────────── */}
      <section className="mx-auto max-w-[1280px] px-3 pt-3 md:px-8 md:pt-6">
        <div className="stage relative overflow-hidden">
          {/* sweeping arc, top right */}
          <svg className="pointer-events-none absolute -right-40 -top-56 h-[760px] w-[760px] opacity-30" viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r="49.6" fill="none" stroke="rgb(248 247 230)" strokeWidth="0.12" />
          </svg>

          <div className="relative grid lg:min-h-[560px] lg:grid-cols-[1.05fr_0.95fr]">
            {/* copy */}
            <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 md:px-14 md:py-12">
              <p className="mb-5 inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-panel/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-dim">
                <span className="live-dot inline-block h-1.5 w-1.5 rounded-full" style={{ background: 'rgb(var(--gold-fill))' }} />
                {HERO.badge}
              </p>

              <h1 className="font-display text-[40px] font-medium leading-[1.04] text-ink sm:text-[52px] lg:text-[60px]">
                {HERO.headlineLead}
                <br />
                <span className="hero-title-fade italic">{HERO.headlineAccent}</span>
              </h1>

              <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-dim">{HERO.statement}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button onClick={() => go('dashboard')} className="btn btn-primary">
                  {HERO.ctaPrimary}
                </button>
                <button onClick={scrollToHow} className="btn btn-ghost">
                  {HERO.ctaSecondary}
                </button>
              </div>

              <p className="mt-8 max-w-md border-t border-line pt-5 text-[11px] leading-relaxed tracking-wide text-faint">
                {HERO.footnote}
              </p>
            </div>

            {/* artwork: the logo symbol as a gold 3D object */}
            <div className="relative min-h-[360px] lg:min-h-0" aria-hidden>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_46%_at_50%_52%,rgb(198_163_102/0.2),transparent_72%)]" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(ellipse_at_50%_100%,rgb(198_163_102/0.22),transparent_70%)]" />
              <div className="float-y absolute inset-y-6 left-1/2 aspect-[720/860] -translate-x-1/2 md:inset-y-8">
                <Gold3D className="h-full w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Markets strip ────────────────────────────────── */}
      <section className="mt-6 border-y hairline md:mt-8">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 lg:grid-cols-4">
          {tiles.map((t, i) => (
            <button
              key={t.key}
              onClick={() => go('dashboard')}
              className={`group flex flex-col gap-4 px-5 py-5 text-left transition-colors hover:bg-panel2/60 md:px-8 ${
                i % 2 === 1 ? 'border-l hairline' : ''
              } ${i > 0 ? 'lg:border-l hairline' : ''} ${i > 1 ? 'border-t hairline lg:border-t-0' : ''}`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="microlabel !text-ink">{t.label}</span>
                <ChangePill pct={t.pct} />
              </div>
              <span className="font-display text-[26px] font-medium text-ink md:text-3xl">{t.value}</span>
              <div className="flex items-end justify-between gap-3">
                <span className="text-[11px] leading-tight text-faint">{t.name}</span>
                <Sparkline data={t.history} width={64} height={24} positive={t.pct >= 0} />
              </div>
            </button>
          ))}
        </div>
      </section>
      <p className="mx-auto max-w-[1280px] px-5 pt-3 text-[10.5px] tracking-wide text-faint md:px-8">
        Sample data for layout purposes
      </p>

      {/* ── How it works ─────────────────────────────────── */}
      <section id="how-it-works" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-12 md:px-8 md:py-16">
        <div className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-16">
          <div>
            <p className="microlabel !text-ink">How it works</p>
            <span className="gold-rule mt-4" />
          </div>
          <div>
            <h2 className="font-display max-w-2xl text-[28px] font-medium leading-[1.2] text-ink md:text-[36px]">
              One headline, three answers.
            </h2>
            <p className="mt-4 max-w-xl text-[14.5px] leading-[1.75] text-dim">
              Every story on the News Board is broken down the same way, using a sample headline below.
            </p>
          </div>
        </div>

        <div className="mt-8 grid border-t hairline md:grid-cols-3">
          {STEPS.map((st, i) => (
            <div
              key={st.n}
              className={`flex flex-col gap-4 py-6 md:px-8 md:py-7 ${i > 0 ? 'border-t hairline md:border-l md:border-t-0' : 'md:pl-0'}`}
            >
              <span className="font-display text-sm italic text-faint">{st.n}</span>
              <h3 className="font-display text-2xl font-medium text-ink">{st.title}</h3>
              {st.key === 'headline' && (
                <p className="font-display text-[19px] leading-snug text-ink">{example.headline}</p>
              )}
              {st.key === 'summary' && (
                <p className="text-[14px] leading-[1.75] text-dim">{example.summary}</p>
              )}
              {st.key === 'tickers' && (
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap gap-2">
                    {example.tickers.map((t) => (
                      <span key={t} className="tick">{t}</span>
                    ))}
                  </div>
                  <p className="text-[13px] leading-relaxed text-dim">
                    Banks and telecom counters on the NSE that this headline touches.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Main objective ───────────────────────────────── */}
      <section className="border-t hairline">
        <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-16">
          <div className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-16">
            <div>
              <p className="microlabel !text-ink">{OBJECTIVE.label}</p>
              <span className="gold-rule mt-4" />
            </div>
            <p className="font-display max-w-3xl text-[24px] font-normal leading-[1.3] text-ink md:text-[32px] md:leading-[1.28]">
              {OBJECTIVE.statement}
            </p>
          </div>

          <div className="mt-8 grid border-t hairline md:grid-cols-3">
            {OBJECTIVE.pillars.map((p, i) => (
              <div
                key={p.title}
                className={`flex flex-col gap-4 py-6 md:px-8 md:py-7 ${i > 0 ? 'border-t hairline md:border-l md:border-t-0' : 'md:pl-0'}`}
              >
                <span className="font-display text-sm italic text-faint">0{i + 1}</span>
                <h3 className="font-display text-3xl font-medium text-ink">{p.title}</h3>
                <p className="text-[14px] leading-[1.75] text-dim">{p.body}</p>
                <button onClick={() => go(p.page)} className="link-arrow mt-auto self-start">
                  {p.cta} <span aria-hidden>→</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
