// ─────────────────────────────────────────────────────────────
// Soko IQ · editable brand copy
// Change the words here and they update everywhere on the Home page.
// ─────────────────────────────────────────────────────────────

export const BRAND = {
  name: 'Soko IQ',
  tagline: 'Kenya Market Intelligence',
};

/** Home page hero */
export const HERO = {
  badge: 'Nairobi Securities Exchange',
  headlineLead: 'Understand your NSE investments.',
  headlineAccent: 'Connect the dots.',
  statement:
    'SokoIQ helps Kenyan retail investors see what happened, why it matters, and which companies or sectors are affected — clearly and simply.',
  ctaPrimary: 'Start understanding your investments',
  ctaSecondary: 'See how it works',
  footnote: 'Intelligence for Kenyan investors. Focused on Nairobi Securities Exchange companies. Not investment advice.',
};

/** Main objective, shown on the Home page */
export const OBJECTIVE = {
  label: 'Our main objective',
  statement:
    'To give every Kenyan investor — from the first-time saver to the seasoned fund manager — the clarity, context and confidence to make better decisions on the Nairobi Securities Exchange.',
  pillars: [
    {
      title: 'Clarity',
      body: 'Every NSE-listed counter, index and shilling rate on one clean dashboard, with no foreign noise mixed in.',
      page: 'dashboard' as const,
      cta: 'Open dashboard',
    },
    {
      title: 'Context',
      body: 'A Kenya-first news board that explains which stocks each headline lifts, and which it holds back.',
      page: 'news' as const,
      cta: 'Read the news board',
    },
    {
      title: 'Confidence',
      body: 'A dedicated Global Factors page showing how the US, UK, oil and China reach the NSE, step by step.',
      page: 'global' as const,
      cta: 'See global factors',
    },
  ],
};
