import { useEffect, useState, type FormEvent } from 'react';
import { HERO, OBJECTIVE } from '@/data/content';
import { Logo, LogoMark } from '@/components/Logo';
import { ThemeToggle } from '@/components/theme';
import Gold3D from '@/components/Gold3D';

/* ─────────────────────────────────────────────────────────────
   Soko IQ · pre-login landing page  (FRONTEND ONLY)

   Nothing here is mock data. Every place the backend must fill is a
   clearly marked slot:  data-slot="..."  +  a TODO(backend) comment.
   Hand-offs to the backend are the optional props below; leave them
   undefined and the page simply does nothing on submit.
   ───────────────────────────────────────────────────────────── */


/* ═════════════════════════════════════════════════════════════
   PRIVACY POLICY + TERMS OF SERVICE  (shown in a panel on this page)

   Write the legal text in the LEGAL object just below. Either developer can:
     - front end : type it straight into LEGAL
     - back end  : pass <Landing legalDocs={{ privacy:{...}, terms:{...} }} />
                   (same shape, e.g. from GET /api/legal). Passed docs win
                   over LEGAL for any tab that has sections.
   Leave `sections` empty and the panel shows "Content to be added".
   The "On this page" list is built automatically from the sections.
   To add a section copy one block:
     { id: 'data-we-collect', title: 'Data we collect',
       body: ['First paragraph.', 'Second paragraph.'],
       list: ['Optional bullet 1', 'Optional bullet 2'] },
   `id` must be unique, lowercase, no spaces. Legal wording should be
   written or approved by a lawyer.
   ═════════════════════════════════════════════════════════════ */
export interface LegalSection { id: string; title: string; body: string[]; list?: string[] }
export interface LegalDoc { version: string; effectiveDate: string; sections: LegalSection[] }
export type LegalKind = 'privacy' | 'terms';

export const LEGAL: Record<LegalKind, LegalDoc> = {
  privacy: { version: '', effectiveDate: '', sections: [] },
  terms: { version: '', effectiveDate: '', sections: [] },
};

const LEGAL_TABS: { id: LegalKind; label: string; intro: string }[] = [
  { id: 'privacy', label: 'Privacy Policy', intro: 'How Soko IQ collects, uses and protects your personal information.' },
  { id: 'terms', label: 'Terms of Service', intro: 'The rules for using Soko IQ.' },
];

function LegalPanel({ open, onClose, docs, onChangeTab }: {
  open: LegalKind;
  onClose: () => void;
  docs?: Partial<Record<LegalKind, LegalDoc>>;
  onChangeTab: (k: LegalKind) => void;
}) {
  const fromApi = docs?.[open];
  const doc = fromApi && fromApi.sections.length ? fromApi : LEGAL[open];
  const meta = LEGAL_TABS.find((t) => t.id === open)!;
  const empty = doc.sections.length === 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  const jump = (id: string) => document.getElementById(`legal-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6" onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={meta.label}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-line bg-bg sm:rounded-md"
      >
        <div className="flex items-center justify-between gap-3 border-b hairline px-5 py-3 md:px-7">
          <div className="flex gap-2" role="tablist" aria-label="Legal documents">
            {LEGAL_TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={open === t.id} aria-pressed={open === t.id} onClick={() => onChangeTab(t.id)} className="chip">
                {t.label}
              </button>
            ))}
          </div>
          <button onClick={onClose} aria-label="Close" className="btn btn-ghost !min-h-[38px] !px-3">Close ✕</button>
        </div>

        <div className="overflow-y-auto px-5 py-7 md:px-8 md:py-9">
          <p className="microlabel !text-ink">Legal</p>
          <span className="gold-rule mt-3" />
          <h2 className="font-display mt-4 text-[30px] font-medium leading-[1.1] text-ink md:text-[40px]">{meta.label}</h2>
          <p className="mt-2 max-w-2xl text-[14px] leading-[1.7] text-dim">{meta.intro}</p>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-[12px] text-faint">
            <span>Effective date: {doc.effectiveDate || '—'}</span>
            <span>Version: {doc.version || '—'}</span>
          </div>

          <div className="mt-7 grid gap-8 border-t hairline pt-7 md:grid-cols-[210px_minmax(0,1fr)] md:gap-10">
            <aside>
              <p className="microlabel mb-3">On this page</p>
              <ol className="space-y-2 border-l hairline pl-4">
                {empty
                  ? [1, 2, 3, 4].map((n) => <li key={n} className="text-[13px] text-faint">Section {n}</li>)
                  : doc.sections.map((s) => (
                      <li key={s.id}>
                        <button onClick={() => jump(s.id)} className="text-left text-[13px] text-dim hover:text-ink">{s.title}</button>
                      </li>
                    ))}
              </ol>
            </aside>
            <div className="space-y-9">
              {empty ? (
                <div className="card flex min-h-[200px] flex-col items-center justify-center gap-2 border-dashed p-8 text-center">
                  <span className="microlabel">Content to be added</span>
                  <span className="max-w-md text-[13px] leading-relaxed text-faint">Add the text to LEGAL in Landing.tsx, or supply it from the backend.</span>
                </div>
              ) : (
                doc.sections.map((s) => (
                  <section key={s.id} id={`legal-${s.id}`}>
                    <h3 className="font-display text-2xl font-medium text-ink">{s.title}</h3>
                    {s.body.map((p, i) => <p key={i} className="mt-3 text-[14.5px] leading-[1.8] text-dim">{p}</p>)}
                    {s.list && <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[14.5px] leading-[1.8] text-dim">{s.list.map((li, i) => <li key={i}>{li}</li>)}</ul>}
                  </section>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface LoginPayload { email: string; password: string }
export interface SignupPayload { name: string; email: string; password: string }

export interface LandingProps {
  /** Optional legal text from the backend (same shape as LEGAL above) */
  legalDocs?: Partial<Record<LegalKind, LegalDoc>>;
  /** TODO(backend): call your auth endpoint; resolve to proceed, throw/reject to show an error */
  onLogin?: (p: LoginPayload) => void | Promise<void>;
  /** TODO(backend): call your registration endpoint */
  onSignup?: (p: SignupPayload) => void | Promise<void>;
  /** TODO(backend): optional password-reset flow */
  onForgotPassword?: (email: string) => void | Promise<void>;
  /** TODO(backend): show an error message returned by the server */
  error?: string;
  /** TODO(backend): true while a request is in flight */
  busy?: boolean;
}

const HOW = [
  { n: '01', t: 'See what happened', b: 'Every headline from the Kenyan market, in plain language.' },
  { n: '02', t: 'Understand why it matters', b: 'A short explanation of how the news moves prices.' },
  { n: '03', t: 'Know who is affected', b: 'The NSE companies and sectors each story touches.' },
];

/** Empty, labelled boxes the backend will fill (market snapshot) */
const SNAPSHOT_SLOTS = ['NASI', 'N20', 'N25', 'USD/KES'];

const field =
  'w-full border border-line bg-bg px-3.5 py-3 text-[14px] text-ink placeholder:text-faint focus:border-ink focus:outline-none';

export default function Landing({ legalDocs, onLogin, onSignup, onForgotPassword, error, busy }: LandingProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [legalOpen, setLegalOpen] = useState<LegalKind | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'login') void onLogin?.({ email, password });
    else void onSignup?.({ name, email, password });
  };

  const openAuth = (m: 'login' | 'signup') => {
    setMode(m);
    document.getElementById('access')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* header */}
      <header className="sticky top-0 z-50 border-b hairline bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-3 px-5 md:h-[76px] md:px-8">
          <span className="hidden sm:inline-flex"><Logo size={40} /></span>
          <span className="inline-flex items-center gap-2 whitespace-nowrap sm:hidden">
            <LogoMark size={30} />
            <span className="font-display text-xl font-medium text-ink">Soko<span className="text-gold"> IQ</span></span>
          </span>
          <nav className="ml-auto mr-4 hidden items-center gap-7 md:flex" aria-label="Sections">
            {[['About', 'about'], ['Reviews', 'reviews']].map(([l, id]) => (
              <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })} className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-dim hover:text-ink">{l}</button>
            ))}
          </nav>
          <div className="flex items-center gap-1.5 md:gap-3">
            <button onClick={() => openAuth('login')} className="btn btn-ghost !min-h-[40px] whitespace-nowrap !px-3 sm:!px-4">Log in</button>
            <button onClick={() => openAuth('signup')} className="btn btn-primary !min-h-[40px] whitespace-nowrap !px-3 sm:!px-4">Sign up</button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* hero */}
        <section className="mx-auto max-w-[1280px] px-3 pt-3 md:px-8 md:pt-6">
          <div className="stage relative overflow-hidden">
            <div className="relative grid lg:min-h-[540px] lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 md:px-14 md:py-12">
                <p className="mb-5 inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-panel/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-dim">
                  {HERO.badge}
                </p>
                <h1 className="font-display text-[40px] font-medium leading-[1.04] text-ink sm:text-[52px] lg:text-[60px]">
                  {HERO.headlineLead}
                  <br />
                  <span className="hero-title-fade italic">{HERO.headlineAccent}</span>
                </h1>
                <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-dim">{HERO.statement}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={() => openAuth('signup')} className="btn btn-primary">Create your account</button>
                  <button onClick={() => openAuth('login')} className="btn btn-ghost">Log in</button>
                </div>
                <p className="mt-8 max-w-md border-t border-line pt-5 text-[11px] leading-relaxed tracking-wide text-faint">{HERO.footnote}</p>
              </div>
              <div className="relative min-h-[320px] lg:min-h-0" aria-hidden>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_52%_46%_at_50%_52%,rgb(198_163_102/0.2),transparent_72%)]" />
                <div className="float-y absolute inset-y-6 left-1/2 aspect-[720/860] -translate-x-1/2 md:inset-y-8">
                  <Gold3D className="h-full w-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* market snapshot — SLOTS ONLY */}
        <section className="mt-6 border-y hairline md:mt-8" aria-label="Market snapshot">
          {/* TODO(backend): render public, delayed index values here (no login needed). Keep the four tiles, or replace. */}
          <div className="mx-auto grid max-w-[1280px] grid-cols-2 lg:grid-cols-4">
            {SNAPSHOT_SLOTS.map((s, i) => (
              <div
                key={s}
                data-slot={`snapshot-${s}`}
                className={`flex flex-col gap-3 px-5 py-5 md:px-8 ${i % 2 === 1 ? 'border-l hairline' : ''} ${i > 0 ? 'lg:border-l hairline' : ''} ${i > 1 ? 'border-t hairline lg:border-t-0' : ''}`}
              >
                <span className="microlabel !text-ink">{s}</span>
                <span className="font-display text-[26px] font-medium text-faint md:text-3xl" data-slot-value>—</span>
                <span className="text-[11px] text-faint" data-slot-change>Value from backend</span>
              </div>
            ))}
          </div>
        </section>

        {/* how it works */}
        <section className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-16">
          <div className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-16">
            <div>
              <p className="microlabel !text-ink">How it works</p>
              <span className="gold-rule mt-4" />
            </div>
            <h2 className="font-display max-w-2xl text-[28px] font-medium leading-[1.2] text-ink md:text-[36px]">One headline, three answers.</h2>
          </div>
          <div className="mt-8 grid border-t hairline md:grid-cols-3">
            {HOW.map((h, i) => (
              <div key={h.n} className={`flex flex-col gap-3 py-6 md:px-8 md:py-7 ${i > 0 ? 'border-t hairline md:border-l md:border-t-0' : 'md:pl-0'}`}>
                <span className="font-display text-sm italic text-faint">{h.n}</span>
                <h3 className="font-display text-2xl font-medium text-ink">{h.t}</h3>
                <p className="text-[14px] leading-[1.75] text-dim">{h.b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* about: what it does / where info comes from / where it is shown */}
        <section id="about" className="border-t hairline">
          <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-16">
            <div className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-16">
              <div>
                <p className="microlabel !text-ink">About the platform</p>
                <span className="gold-rule mt-4" />
              </div>
              <div>
                <h2 className="font-display max-w-2xl text-[28px] font-medium leading-[1.2] text-ink md:text-[36px]">
                  Welcome to Soko IQ, market news made clear.
                </h2>
                <p className="mt-4 max-w-2xl text-[14.5px] leading-[1.75] text-dim">
                  Soko IQ is a web platform for Kenyan retail investors. It follows companies listed on the Nairobi
                  Securities Exchange (NSE), explains each news story in plain language, and shows which stocks and
                  sectors it affects. A separate page shows how events abroad, such as US interest rates or oil
                  prices, can reach the NSE.
                </p>
              </div>
            </div>

            <div className="mt-8 grid border-t hairline md:grid-cols-3">
              {[
                { k: 'What it does', t: 'Explains the market', b: 'Turns headlines into three answers: what happened, why it matters, and who is affected. It informs; it does not tell you what to buy or sell.' },
                { k: 'Where the information comes from', t: 'Our sources', b: null },
                { k: 'Where it is displayed', t: 'On the web, for Kenya', b: 'Shown on this website, on phones and computers, with prices in Kenyan shillings (KES). Inside the platform you will find the Dashboard, the News Board and Global Factors.' },
              ].map((c, i) => (
                <div key={c.k} className={`flex flex-col gap-3 py-6 md:px-8 md:py-7 ${i > 0 ? 'border-t hairline md:border-l md:border-t-0' : 'md:pl-0'}`}>
                  <span className="microlabel">{c.k}</span>
                  <h3 className="font-display text-2xl font-medium text-ink">{c.t}</h3>
                  {c.b ? (
                    <p className="text-[14px] leading-[1.75] text-dim">{c.b}</p>
                  ) : (
                    <>
                      {/* TODO(backend/legal): replace this list with the REAL data providers once licensed.
                          One <li> per source: provider name, what it supplies, and delay (e.g. "15 min delayed"). */}
                      <ul data-slot="data-sources" className="space-y-2.5">
                        {['Market prices and indices', 'Shilling exchange rates', 'News and headlines', 'Global indicators'].map((x) => (
                          <li key={x} data-slot-source className="border-b hairline pb-2.5 last:border-0">
                            <span className="block text-[13.5px] font-semibold text-ink">{x}</span>
                            <span className="block text-[12px] text-faint">Provider name and delay from backend</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* objective + pillars */}
        <section className="border-t hairline">
          <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-16">
            <div className="grid gap-4 lg:grid-cols-[220px_1fr] lg:gap-16">
              <div>
                <p className="microlabel !text-ink">{OBJECTIVE.label}</p>
                <span className="gold-rule mt-4" />
              </div>
              <p className="font-display max-w-3xl text-[24px] leading-[1.3] text-ink md:text-[32px] md:leading-[1.28]">{OBJECTIVE.statement}</p>
            </div>
            <div className="mt-8 grid border-t hairline md:grid-cols-3">
              {OBJECTIVE.pillars.map((p, i) => (
                <div key={p.title} className={`flex flex-col gap-3 py-6 md:px-8 md:py-7 ${i > 0 ? 'border-t hairline md:border-l md:border-t-0' : 'md:pl-0'}`}>
                  <span className="font-display text-sm italic text-faint">0{i + 1}</span>
                  <h3 className="font-display text-3xl font-medium text-ink">{p.title}</h3>
                  <p className="text-[14px] leading-[1.75] text-dim">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* latest headlines — SLOT ONLY */}
        <section className="border-t hairline">
          <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-16">
            <p className="microlabel !text-ink">Latest from the market</p>
            <span className="gold-rule mb-6 mt-4" />
            {/* TODO(backend): render 3 public headlines (id, category, headline, time, image?) inside this list. */}
            <ul data-slot="public-headlines" className="grid gap-4 md:grid-cols-3">
              {[0, 1, 2].map((k) => (
                <li key={k} data-slot={`headline-${k}`} className="card flex min-h-[170px] flex-col justify-between p-5">
                  <span className="tag w-fit" data-slot-category>Category</span>
                  <span className="font-display text-xl leading-snug text-faint" data-slot-headline>Headline from backend</span>
                  <span className="font-num text-[11.5px] text-faint" data-slot-time>--:--</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* reviews — SLOT ONLY */}
        <section id="reviews" className="border-t hairline">
          <div className="mx-auto max-w-[1280px] px-5 py-12 md:px-8 md:py-16">
            <p className="microlabel !text-ink">What investors say</p>
            <span className="gold-rule mb-6 mt-4" />
            {/*
              NOTE TO BACKEND DEVELOPER: REVIEWS SLOT
              Purpose: show real reviews/testimonials from verified Soko IQ users.
              Fetch approved reviews from your API (e.g. GET /api/reviews?limit=6) and render one card
              per review inside <ul data-slot="reviews"> with these fields:
                 id, authorName, authorRole (optional, e.g. "Retail investor, Nairobi"),
                 rating (1-5, optional), text, date.
              Rules: only show reviews that are real and approved by a moderator. Do NOT seed fake ones.
              Hide this whole section if the API returns an empty list.
              The dashed box below is a placeholder; delete it when the data is wired in.
            */}
            <ul data-slot="reviews" className="grid gap-4 md:grid-cols-3">
              <li className="card col-span-full flex min-h-[150px] flex-col items-center justify-center gap-2 border-dashed p-6 text-center md:col-span-3">
                <span className="microlabel">Reviews slot</span>
                <span className="max-w-xl text-[13px] leading-relaxed text-faint">
                  Backend: user reviews are displayed here. Each review needs name, role (optional), rating (optional),
                  text and date. Only real, approved reviews.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* access */}
        <section id="access" className="scroll-mt-24 border-t hairline bg-panel2/40">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1fr_440px] lg:gap-16">
            <div>
              <p className="microlabel !text-ink">Get started</p>
              <span className="gold-rule mt-4" />
              <h2 className="font-display mt-5 max-w-lg text-[28px] font-medium leading-[1.2] text-ink md:text-[36px]">Sign in to your NSE dashboard.</h2>
              <p className="mt-4 max-w-md text-[14.5px] leading-[1.75] text-dim">
                Live NSE counters, the News Board and the Global Factors page open as soon as you are signed in.
              </p>
            </div>

            <div className="card p-6 md:p-7">
              <div className="mb-5 flex gap-2" role="tablist">
                <button role="tab" aria-selected={mode === 'login'} aria-pressed={mode === 'login'} onClick={() => setMode('login')} className="chip flex-1 justify-center">Log in</button>
                <button role="tab" aria-selected={mode === 'signup'} aria-pressed={mode === 'signup'} onClick={() => setMode('signup')} className="chip flex-1 justify-center">Sign up</button>
              </div>

              {/* TODO(backend): field names below are the contract: name, email, password */}
              <form onSubmit={submit} data-slot={mode === 'login' ? 'login-form' : 'signup-form'} className="space-y-3.5" noValidate>
                {mode === 'signup' && (
                  <label className="block">
                    <span className="microlabel mb-1.5 block">Full name</span>
                    <input className={field} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                  </label>
                )}
                <label className="block">
                  <span className="microlabel mb-1.5 block">Email</span>
                  <input className={field} type="email" name="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </label>
                <label className="block">
                  <span className="microlabel mb-1.5 block">Password</span>
                  <input className={field} type="password" name="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                </label>

                {/* TODO(backend): server error message appears here */}
                <p role="alert" data-slot="auth-error" className="min-h-[18px] text-[12.5px] text-down">{error}</p>

                <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-60">
                  {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
                </button>

                {mode === 'signup' && (
                  <p className="text-[11.5px] leading-relaxed text-faint">
                    By creating an account you agree to our{' '}
                    <button type="button" onClick={() => setLegalOpen('terms')} className="underline underline-offset-2 hover:text-ink">Terms of Service</button>{' '}
                    and{' '}
                    <button type="button" onClick={() => setLegalOpen('privacy')} className="underline underline-offset-2 hover:text-ink">Privacy Policy</button>.
                    {/* TODO(backend): if consent must be recorded, add a required checkbox and send it with the signup payload */}
                  </p>
                )}

                {mode === 'login' && (
                  <button type="button" onClick={() => void onForgotPassword?.(email)} className="link-arrow !text-[11px]">
                    Forgot password?
                  </button>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t hairline bg-bg">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-7 md:flex-row md:items-center md:justify-between md:px-8">
          <Logo size={36} />
          <p className="max-w-xl text-[11.5px] leading-relaxed text-faint">
            Soko IQ provides market information, not investment advice. Focused on Nairobi Securities Exchange companies.
          </p>
          <div className="flex gap-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-dim">
            <button onClick={() => setLegalOpen('privacy')} className="hover:text-ink">Privacy Policy</button>
            <button onClick={() => setLegalOpen('terms')} className="hover:text-ink">Terms of Service</button>
          </div>
        </div>
      </footer>
      {legalOpen && (
        <LegalPanel open={legalOpen} onClose={() => setLegalOpen(null)} docs={legalDocs} onChangeTab={setLegalOpen} />
      )}
    </div>
  );
}
