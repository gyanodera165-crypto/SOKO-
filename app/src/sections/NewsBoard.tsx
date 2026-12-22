import NewsPhoto from '@/components/NewsPhoto';
import { useMemo, useState } from 'react';
import { NEWS, type Impact } from '@/data/market';
import type { PageId } from '@/types';
import Ticker from '@/components/Ticker';
import { LiveBadge, PageHead } from '@/components/chrome';

const IMPACT_STYLE: Record<Impact, { bar: string; text: string; tag: string; arrow: string }> = {
  positive: { bar: 'bg-up', text: 'text-up', tag: 'Tailwind', arrow: '▲' },
  negative: { bar: 'bg-down', text: 'text-down', tag: 'Headwind', arrow: '▼' },
  neutral: { bar: 'bg-warn', text: 'text-warn', tag: 'Watch', arrow: '◆' },
};

type Filter = 'all' | Impact;

export default function NewsBoard({ go }: { go: (p: PageId) => void }) {
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(
    () => ({
      all: NEWS.length,
      positive: NEWS.filter((n) => n.impact === 'positive').length,
      negative: NEWS.filter((n) => n.impact === 'negative').length,
      neutral: NEWS.filter((n) => n.impact === 'neutral').length,
    }),
    [],
  );

  const items = filter === 'all' ? NEWS : NEWS.filter((n) => n.impact === filter);

  const filters: { id: Filter; label: string }[] = [
    { id: 'all', label: 'All events' },
    { id: 'positive', label: 'Tailwinds' },
    { id: 'negative', label: 'Headwinds' },
    { id: 'neutral', label: 'Watchlist' },
  ];

  return (
    <div className="rise-in">
      <PageHead
        eyebrow="Kenya-first news"
        title="News"
        accent="board"
        maxW="max-w-5xl"
        right={<LiveBadge label="SAMPLE FEED" />}
      />

      <Ticker />

      <div className="mx-auto max-w-5xl px-5 py-6 md:px-8">
        <p className="mb-5 max-w-2xl text-[14px] leading-relaxed text-dim">
          Events moving stocks on the Nairobi Securities Exchange. Each story shows which counters it lifts or holds back.
        </p>

        {/* filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className="chip"
              >
                {f.label} <span className="opacity-60">{counts[f.id]}</span>
              </button>
            );
          })}
        </div>

        {/* feed */}
        <ol className="space-y-3">
          {items.map((n, i) => {
            const st = IMPACT_STYLE[n.impact];
            return (
              <li
                key={n.id}
                className="card rise-in relative overflow-hidden pl-6 pr-5"
                style={{ animationDelay: `${Math.min(i * 60, 400)}ms` }}
              >
                <span className={`absolute bottom-0 left-0 top-0 z-10 w-1 ${st.bar}`} />
                <NewsPhoto id={n.id} className="-ml-6 -mr-5" />
                <div className="py-5">
                  <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className="font-num text-[11.5px] font-medium text-dim">{n.time}</span>
                    <span className="tag">
                      {n.category}
                    </span>
                    <span className={`text-[10.5px] font-bold tracking-[0.1em] ${st.text}`}>
                      {st.arrow} {st.tag.toUpperCase()}
                    </span>
                    <span className="ml-auto text-[10px] font-semibold tracking-[0.12em] text-faint">
                      {n.source.toUpperCase()}
                    </span>
                  </div>

                  <h2 className="font-display text-xl font-semibold leading-snug text-ink md:text-[22px]">
                    {n.headline}
                  </h2>
                  <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-dim">{n.summary}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="microlabel mr-1">Affects</span>
                    {n.tickers.map((t) => (
                      <span
                        key={t}
                        className="tick"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <button
          onClick={() => go('global')}
          className="card group mt-8 flex w-full flex-wrap items-center justify-between gap-3 p-5 text-left transition-all hover:border-ink/40"
        >
          <div>
            <p className="microlabel mb-1">Looking for world news?</p>
            <p className="font-display text-lg font-semibold text-ink">
              Foreign headlines and their effect on the NSE are on the Global Factors page.
            </p>
          </div>
          <span className="link-arrow">
            Open Global Factors <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </span>
        </button>

        <p className="mt-6 text-center text-[10.5px] font-semibold tracking-[0.14em] text-faint">
          END OF FEED · SAMPLE NEWS DATA FOR LAYOUT PURPOSES
        </p>
      </div>
    </div>
  );
}
