import { useState } from 'react';
import type { PageId } from '@/types';
import Landing from '@/sections/Landing';
import Home from '@/sections/Home';
import Dashboard from '@/sections/Dashboard';
import NewsBoard from '@/sections/NewsBoard';
import GlobalFactors from '@/sections/GlobalFactors';
import { Logo, LogoMark } from '@/components/Logo';
import { ThemeToggle } from '@/components/theme';

const NAV: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'news', label: 'News Board' },
  { id: 'global', label: 'Global Factors' },
];

export default function App() {
  const [page, setPage] = useState<PageId>('landing');

  const go = (p: PageId) => {
    setPage(p);
    window.scrollTo({ top: 0 });
  };

  // TODO(backend): pass real handlers; on success call go('home'). Until then the landing page is display-only.
  if (page === 'landing') return <Landing />;

  return (
    <div className="flex min-h-screen flex-col">
      {/* ── navigation ────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b hairline bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 px-5 md:h-[76px] md:flex-nowrap md:px-8">
          <button
            onClick={() => go('home')}
            className="flex min-h-[60px] items-center text-left"
            aria-label="Soko IQ home"
          >
            <span className="hidden sm:inline-flex">
              <Logo size={40} />
            </span>
            <span className="inline-flex items-center gap-2.5 sm:hidden">
              <LogoMark size={34} />
              <span className="font-display text-xl font-medium text-ink">
                Soko<span className="text-gold"> IQ</span>
              </span>
            </span>
          </button>

          <div className="order-3 -mx-5 w-[calc(100%+2.5rem)] overflow-x-auto border-t hairline px-5 md:order-none md:mx-0 md:w-auto md:border-0 md:px-0">
            <nav className="flex items-stretch gap-7" aria-label="Primary">
              {NAV.map((n) => {
                const active = page === n.id;
                return (
                  <button
                    key={n.id}
                    onClick={() => go(n.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`min-h-[48px] shrink-0 whitespace-nowrap border-b-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] transition-colors md:min-h-[76px] ${
                      active
                        ? 'border-ink text-ink'
                        : 'border-transparent text-dim hover:text-ink'
                    }`}
                  >
                    {n.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <ThemeToggle />
        </div>
      </header>

      {/* ── page layouts ──────────────────────────────── */}
      <main className="flex-1">
        {page === 'home' && <Home go={go} />}
        {page === 'dashboard' && <Dashboard go={go} />}
        {page === 'news' && <NewsBoard go={go} />}
        {page === 'global' && <GlobalFactors go={go} />}
      </main>

      {/* ── footer ────────────────────────────────────── */}
      <footer className="border-t hairline bg-bg">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-7 md:flex-row md:items-center md:justify-between md:px-8">
          <Logo size={36} />
          <p className="max-w-xl text-[11.5px] leading-relaxed text-faint">
            All prices, charts and news shown are simulated sample data for layout purposes.
            Connect a live NSE data feed to populate real values. Soko IQ provides market
            information, not investment advice.
          </p>

        </div>
      </footer>
    </div>
  );
}
