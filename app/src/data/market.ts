// ─────────────────────────────────────────────────────────────
// Soko IQ · market data layer
//
//  • Everything exported in the "KENYA" block is shown on Home,
//    Dashboard and News Board — NSE-listed stocks, NSE indices
//    and shilling pairs only.
//  • Everything in the "GLOBAL" block is shown ONLY on the
//    Global Factors page, as outside forces that move the NSE.
//
// All figures are simulated sample data. Replace these constants
// + the useLiveTick hook with a real market-data API when wiring
// the backend.
// ─────────────────────────────────────────────────────────────

export interface Stock {
  symbol: string;
  name: string;
  exchange: string;
  sector: string;
  currency: string;
  price: number;
  prevClose: number;
  history: number[];
  volume: string;
  marketCap: string;
}

export interface FxPair {
  pair: string;
  name: string;
  rate: number;
  changePct: number;
  history: number[];
  decimals: number;
}

export interface MarketIndex {
  name: string;
  short: string;
  value: number;
  changePct: number;
  history: number[];
}

export type Impact = 'positive' | 'negative' | 'neutral';

export interface NewsItem {
  id: string;
  time: string;
  category: string;
  headline: string;
  summary: string;
  source: string;
  tickers: string[];
  impact: Impact;
}

// deterministic pseudo-random walk so charts look real but stable
function walk(seed: number, points: number, start: number, vol: number): number[] {
  let s = seed;
  let v = start;
  const out: number[] = [];
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  for (let i = 0; i < points; i++) {
    v += (rnd() - 0.485) * vol * start;
    v = Math.max(v, start * 0.25);
    out.push(Number(v.toFixed(4)));
  }
  out.push(start); // end at "current" price
  return out;
}

export function changePctOf(s: { price: number; prevClose: number }): number {
  return ((s.price - s.prevClose) / s.prevClose) * 100;
}

// ═════════════════════════════════════════════════════════════
//  KENYA
// ═════════════════════════════════════════════════════════════

export const INDICES: MarketIndex[] = [
  { name: 'NSE All Share Index', short: 'NASI', value: 112.48, changePct: 0.62, history: walk(11, 48, 112.48, 0.004) },
  { name: 'NSE 20 Share Index', short: 'N20', value: 2486.3, changePct: 0.41, history: walk(17, 48, 2486.3, 0.004) },
  { name: 'NSE 25 Share Index', short: 'N25', value: 4021.75, changePct: 0.55, history: walk(19, 48, 4021.75, 0.004) },
];

const nse = (
  symbol: string, name: string, sector: string, price: number, prevClose: number,
  seed: number, vol: number, volume: string, marketCap: string,
): Stock => ({
  symbol, name, exchange: 'NSE', sector, currency: 'KES', price, prevClose,
  history: walk(seed, 60, price, vol), volume, marketCap,
});

export const STOCKS: Stock[] = [
  nse('SCOM', 'Safaricom PLC', 'Telecom', 18.45, 18.10, 101, 0.008, '12.4M', '739B'),
  nse('EQTY', 'Equity Group Holdings', 'Banking', 47.80, 48.25, 113, 0.009, '3.1M', '180B'),
  nse('KCB', 'KCB Group', 'Banking', 41.25, 40.90, 127, 0.010, '2.8M', '132B'),
  nse('COOP', 'Co-operative Bank', 'Banking', 15.20, 15.05, 131, 0.009, '2.2M', '89B'),
  nse('ABSA', 'Absa Bank Kenya', 'Banking', 18.90, 18.75, 137, 0.007, '0.9M', '103B'),
  nse('NCBA', 'NCBA Group', 'Banking', 46.50, 46.90, 149, 0.008, '0.5M', '77B'),
  nse('SCBK', 'Standard Chartered Kenya', 'Banking', 285.00, 283.25, 157, 0.006, '0.1M', '107B'),
  nse('SBIC', 'Stanbic Holdings', 'Banking', 178.00, 179.50, 167, 0.006, '0.1M', '70B'),
  nse('DTK', 'Diamond Trust Bank', 'Banking', 88.50, 87.75, 173, 0.007, '0.2M', '25B'),
  nse('EABL', 'East African Breweries', 'Consumer', 162.00, 162.75, 139, 0.006, '0.4M', '128B'),
  nse('BAT', 'BAT Kenya', 'Consumer', 410.00, 408.00, 181, 0.005, '0.05M', '41B'),
  nse('KEGN', 'KenGen', 'Energy', 6.35, 6.20, 193, 0.012, '5.6M', '42B'),
  nse('KPLC', 'Kenya Power & Lighting', 'Energy', 12.90, 13.10, 197, 0.012, '1.7M', '25B'),
];

export const SECTORS = ['All', ...Array.from(new Set(STOCKS.map((s) => s.sector)))];

export const FX_PAIRS: FxPair[] = [
  { pair: 'USD/KES', name: 'US Dollar / Kenyan Shilling', rate: 129.35, changePct: -0.18, decimals: 2, history: walk(307, 48, 129.35, 0.002) },
  { pair: 'EUR/KES', name: 'Euro / Kenyan Shilling', rate: 140.25, changePct: 0.06, decimals: 2, history: walk(311, 48, 140.25, 0.002) },
  { pair: 'GBP/KES', name: 'Pound Sterling / Kenyan Shilling', rate: 167.78, changePct: -0.07, decimals: 2, history: walk(313, 48, 167.78, 0.002) },
  { pair: 'CNY/KES', name: 'Chinese Yuan / Kenyan Shilling', rate: 17.86, changePct: -0.12, decimals: 2, history: walk(317, 48, 17.86, 0.0015) },
  { pair: 'UGX/KES', name: 'Ugandan Shilling / Kenyan Shilling (×100)', rate: 3.52, changePct: 0.03, decimals: 2, history: walk(331, 48, 3.52, 0.0015) },
];

export const NEWS: NewsItem[] = [
  {
    id: 'k1', time: '09:42', category: 'POLICY',
    headline: 'Central Bank of Kenya holds benchmark rate, signals cautious easing path',
    summary: 'The MPC kept the policy rate unchanged, citing anchored inflation and a stabilising shilling. Bank and telecom counters on the NSE reacted positively to the dovish tone.',
    source: 'CBK Desk', tickers: ['SCOM', 'EQTY', 'KCB'], impact: 'positive',
  },
  {
    id: 'k2', time: '09:18', category: 'EARNINGS',
    headline: 'Safaricom M-Pesa revenue climbs double digits in H1 results',
    summary: 'Fintech and mobile-money income drove group service revenue higher; management reiterated full-year guidance and announced an expanded Ethiopia rollout.',
    source: 'NSE Wire', tickers: ['SCOM'], impact: 'positive',
  },
  {
    id: 'k3', time: '08:57', category: 'FX',
    headline: 'Shilling firms to three-month high on strong diaspora remittances',
    summary: 'Record remittance inflows and improved tea export receipts strengthened the KES, easing importer demand pressure in the interbank market.',
    source: 'FX Desk', tickers: ['USD/KES', 'EQTY'], impact: 'neutral',
  },
  {
    id: 'k4', time: '08:31', category: 'EARNINGS',
    headline: 'Equity Group posts higher half-year profit on regional banking growth',
    summary: 'Subsidiaries in the DRC, Uganda and Rwanda lifted non-funded income, while the Kenyan lending book grew modestly. Cost-to-income improved on digital channel migration.',
    source: 'NSE Wire', tickers: ['EQTY'], impact: 'positive',
  },
  {
    id: 'k5', time: '08:04', category: 'DIVIDEND',
    headline: 'KCB Group lifts interim dividend as net interest income rises',
    summary: 'The lender raised its payout after a stronger interest-rate spread, though provisions for stressed corporate accounts remain elevated.',
    source: 'NSE Wire', tickers: ['KCB'], impact: 'positive',
  },
  {
    id: 'k6', time: '07:46', category: 'TAX',
    headline: 'Treasury floats excise changes on spirits; brewers brace for volume impact',
    summary: 'Proposed adjustments to excise duty on alcohol could squeeze margins at East African Breweries if passed through to consumers, analysts warn.',
    source: 'Budget Desk', tickers: ['EABL'], impact: 'negative',
  },
  {
    id: 'k7', time: '07:22', category: 'ENERGY',
    headline: 'KenGen signs new geothermal power purchase agreement',
    summary: 'The agreement adds baseload capacity to the national grid and supports the company\'s medium-term earnings visibility.',
    source: 'Energy Desk', tickers: ['KEGN', 'KPLC'], impact: 'positive',
  },
  {
    id: 'k8', time: '06:58', category: 'BONDS',
    headline: 'Infrastructure bond tap oversubscribed; yields ease at the auction',
    summary: 'Strong demand from pension funds and banks pushed yields lower, a mild positive for bank balance sheets holding government paper.',
    source: 'Treasury Desk', tickers: ['KCB', 'COOP', 'NCBA'], impact: 'neutral',
  },
  {
    id: 'k9', time: '06:35', category: 'AGRICULTURE',
    headline: 'Mombasa tea auction prices rise as export demand recovers',
    summary: 'Firmer prices at the weekly auction support export earnings and rural liquidity — an indirect tailwind for retail banking and consumer counters.',
    source: 'Commodity Desk', tickers: ['EQTY', 'EABL'], impact: 'positive',
  },
  {
    id: 'k10', time: '06:12', category: 'MARKETS',
    headline: 'NSE turnover hits a quarterly high as retail investors return',
    summary: 'Mobile-led onboarding pushed active retail accounts higher; liquidity improved across blue-chip counters, with Safaricom leading volumes.',
    source: 'Market Wire', tickers: ['SCOM', 'KCB', 'EQTY'], impact: 'positive',
  },
];

// ═════════════════════════════════════════════════════════════
//  GLOBAL — external factors that influence the NSE
//  (shown only on the "Global Factors" page)
// ═════════════════════════════════════════════════════════════

export type GlobalRole = 'Parent company' | 'Regional peer' | 'Global barometer';

export interface ForeignStock extends Stock {
  role: GlobalRole;
  /** NSE tickers this stock tends to influence */
  affects: string[];
  /** Plain-language reason for the link */
  why: string;
}

const fs = (
  symbol: string, name: string, exchange: string, sector: string, currency: string,
  price: number, prevClose: number, seed: number, vol: number, volume: string, marketCap: string,
  role: GlobalRole, affects: string[], why: string,
): ForeignStock => ({
  symbol, name, exchange, sector, currency, price, prevClose,
  history: walk(seed, 60, price, vol), volume, marketCap, role, affects, why,
});

export const FOREIGN_STOCKS: ForeignStock[] = [
  fs('DGE', 'Diageo plc', 'LSE', 'Consumer', 'GBp', 2140, 2118, 401, 0.006, '4.1M', '£48B',
    'Parent company', ['EABL'],
    'Diageo holds a controlling stake in East African Breweries. Its global guidance, brand spend and dividend stance flow straight into EABL sentiment.'),
  fs('VOD', 'Vodafone Group', 'LSE', 'Telecom', 'GBp', 71.8, 71.2, 409, 0.008, '62M', '£18B',
    'Parent company', ['SCOM'],
    'Vodafone is a shareholder in Safaricom, directly and through Vodacom. Its portfolio decisions and Africa strategy shape how the market prices SCOM.'),
  fs('VCOM', 'Vodacom Group', 'JSE', 'Telecom', 'ZAR', 118.4, 117.2, 419, 0.007, '1.4M', 'R200B',
    'Parent company', ['SCOM'],
    'Vodacom owns a large stake in Safaricom. Its dividends and East Africa commentary are read across to SCOM.'),
  fs('STAN', 'Standard Chartered plc', 'LSE', 'Banking', 'GBp', 1105, 1098, 421, 0.007, '3.8M', '£27B',
    'Parent company', ['SCBK'],
    'Standard Chartered PLC controls StanChart Kenya. Group capital plans, Africa strategy and dividend flows affect the local listing.'),
  fs('BTI', 'British American Tobacco', 'LSE', 'Consumer', 'GBp', 3310, 3295, 431, 0.005, '3.0M', '£73B',
    'Parent company', ['BAT'],
    'BAT p.l.c. is the majority owner of BAT Kenya. Regulation, pricing power and group payout policy are the key read-throughs.'),
  fs('SBK', 'Standard Bank Group', 'JSE', 'Banking', 'ZAR', 224.6, 222.9, 433, 0.007, '4.6M', 'R370B',
    'Parent company', ['SBIC'],
    'Standard Bank Group owns Stanbic Holdings in Kenya. Its pan-African earnings commentary is a lead indicator for Stanbic.'),
  fs('ABG', 'Absa Group', 'JSE', 'Banking', 'ZAR', 205.3, 203.8, 439, 0.007, '2.1M', 'R175B',
    'Parent company', ['ABSA'],
    'Absa Group is the parent of Absa Bank Kenya. Group results and regional capital allocation guide the local share.'),
  fs('MTN', 'MTN Group', 'JSE', 'Telecom', 'ZAR', 152.4, 150.9, 223, 0.008, '1.9M', 'R284B',
    'Regional peer', ['SCOM'],
    'The largest African mobile peer. Its fintech growth and tariff moves set the valuation yardstick for Safaricom and M-Pesa.'),
  fs('JPM', 'JPMorgan Chase', 'NYSE', 'Banking', 'USD', 224.8, 222.15, 211, 0.005, '9.3M', '$635B',
    'Global barometer', ['EQTY', 'KCB', 'COOP'],
    'A read on global bank sentiment and risk appetite. Risk-off episodes tend to drain foreign money from frontier-market banks like Kenya\'s.'),
  fs('AAPL', 'Apple Inc.', 'NASDAQ', 'Tech', 'USD', 232.87, 230.1, 151, 0.007, '48.2M', '$3.55T',
    'Global barometer', ['SCOM'],
    'A bellwether for global tech and consumer demand; strength signals risk-on flows, helpful for emerging-market telecom and fintech names.'),
  fs('MSFT', 'Microsoft Corp.', 'NASDAQ', 'Tech', 'USD', 428.15, 430.02, 163, 0.006, '21.7M', '$3.18T',
    'Global barometer', ['SCOM'],
    'Cloud and AI spending trends set the tone for global growth stocks and, by extension, investor appetite for frontier markets.'),
  fs('NVDA', 'NVIDIA Corp.', 'NASDAQ', 'Semis', 'USD', 138.25, 134.8, 179, 0.014, '212M', '$3.39T',
    'Global barometer', ['EQTY', 'KCB'],
    'The loudest signal of global risk-on / risk-off. Sharp moves here usually coincide with capital shifting in or out of emerging markets.'),
  fs('TSLA', 'Tesla Inc.', 'NASDAQ', 'Auto', 'USD', 248.5, 252.3, 191, 0.016, '98.5M', '$795B',
    'Global barometer', ['KPLC'],
    'A proxy for EV adoption and battery-metals demand — relevant to Kenya\'s green-energy story and grid demand outlook.'),
];

export interface GlobalIndicator {
  short: string;
  name: string;
  value: number;
  changePct: number;
  decimals: number;
  unit?: string;
  history: number[];
  /** one-line link to Kenya */
  kenya: string;
}

export const GLOBAL_INDICATORS: GlobalIndicator[] = [
  { short: 'DXY', name: 'US Dollar Index', value: 104.2, changePct: 0.15, decimals: 2, history: walk(501, 48, 104.2, 0.0015),
    kenya: 'A stronger dollar weakens the shilling and raises the cost of imports and dollar debt.' },
  { short: 'US10Y', name: 'US 10-yr Treasury yield', value: 4.31, changePct: 0.9, decimals: 2, unit: '%', history: walk(503, 48, 4.31, 0.004),
    kenya: 'Higher US yields pull investors out of frontier markets and lift Kenya\'s Eurobond yields.' },
  { short: 'BRENT', name: 'Brent crude (USD/bbl)', value: 78.4, changePct: -0.62, decimals: 2, history: walk(507, 48, 78.4, 0.006),
    kenya: 'Kenya imports all of its refined fuel; cheaper oil eases inflation and the import bill.' },
  { short: 'GOLD', name: 'Gold spot (USD/oz)', value: 2688.4, changePct: 0.53, decimals: 1, history: walk(337, 48, 2688.4, 0.002),
    kenya: 'Rising gold signals global risk aversion, which usually means weaker flows into the NSE.' },
  { short: 'SPX', name: 'S&P 500', value: 5847.21, changePct: 0.38, decimals: 2, history: walk(23, 48, 5847.21, 0.003),
    kenya: 'Global equity mood. Risk-on weeks tend to see foreign buying return to Nairobi.' },
  { short: 'NDX', name: 'Nasdaq 100', value: 20934.55, changePct: -0.21, decimals: 2, history: walk(37, 48, 20934.55, 0.004),
    kenya: 'Tech-led swings set the tone for risk appetite across emerging and frontier markets.' },
  { short: 'UKX', name: 'FTSE 100', value: 8312.09, changePct: 0.14, decimals: 2, history: walk(51, 48, 8312.09, 0.002),
    kenya: 'Home of Diageo, Vodafone, StanChart and BAT — parents of key NSE-listed companies.' },
  { short: 'EUR/USD', name: 'Euro / US Dollar', value: 1.0842, changePct: 0.24, decimals: 4, history: walk(311, 48, 1.0842, 0.0015),
    kenya: 'Euro strength supports Kenya\'s flower and horticulture export earnings.' },
];

export interface Channel {
  id: string;
  title: string;
  tag: string;
  summary: string;
  /** step-by-step chain from the world event to the NSE */
  chain: string[];
  affects: string[];
  direction: 'positive' | 'negative' | 'mixed';
  watch: string;
}

export const CHANNELS: Channel[] = [
  {
    id: 'rates', title: 'US interest rates & the dollar', tag: 'CAPITAL FLOWS',
    summary: 'When US rates stay high, global money prefers safe dollar assets. Frontier markets like Kenya see foreign investors sell and the shilling come under pressure.',
    chain: ['US Fed holds / hikes rates', 'Dollar strengthens, US yields rise', 'Foreign funds trim NSE & Eurobond holdings', 'KES weakens; banks & telecom fall'],
    affects: ['EQTY', 'KCB', 'SCOM', 'USD/KES'], direction: 'negative', watch: 'DXY · US10Y',
  },
  {
    id: 'oil', title: 'Oil & fuel prices', tag: 'INFLATION',
    summary: 'Kenya imports all of its refined petroleum. Dearer crude lifts pump prices, inflation and the dollar import bill — all of which feed back into rates and company margins.',
    chain: ['Brent crude rises', 'Pump prices & transport costs climb', 'Inflation rises; CBK delays easing', 'Margins & consumer spending squeezed'],
    affects: ['KPLC', 'EABL', 'NCBA'], direction: 'negative', watch: 'BRENT',
  },
  {
    id: 'parents', title: 'Parent-company results', tag: 'OWNERSHIP LINKS',
    summary: 'Many NSE giants are majority-owned from abroad. Their parents\' earnings, dividends and strategy announcements can move the local share before local news does.',
    chain: ['Parent reports results abroad', 'Dividend & Africa-strategy signals', 'Local investors re-rate the subsidiary', 'NSE share price reacts'],
    affects: ['EABL', 'SCOM', 'SCBK', 'BAT', 'SBIC', 'ABSA'], direction: 'mixed', watch: 'DGE · VOD · STAN · BTI',
  },
  {
    id: 'remit', title: 'Diaspora remittances', tag: 'FOREIGN EXCHANGE',
    summary: 'Kenyans abroad send home billions of dollars a year, one of the country\'s biggest dollar inflows. A healthy US/UK jobs market means a firmer shilling and more deposits for banks.',
    chain: ['US / UK labour market strengthens', 'Remittance inflows rise', 'More dollars supply the market; KES firms', 'Bank deposits & transfer volumes grow'],
    affects: ['EQTY', 'KCB', 'COOP', 'SCOM'], direction: 'positive', watch: 'USD/KES · S&P 500',
  },
  {
    id: 'risk', title: 'Global risk appetite & Eurobonds', tag: 'SENTIMENT',
    summary: 'When global investors turn cautious, they shed frontier-market bonds and shares first. Kenya\'s dollar bonds and the NSE are quick to feel it — and recover when sentiment turns.',
    chain: ['Geopolitical / market shock abroad', 'Investors reduce emerging-market exposure', 'Kenya Eurobond yields jump', 'NSE sees foreign selling'],
    affects: ['EQTY', 'KCB', 'NASI'], direction: 'negative', watch: 'GOLD · NDX · SPX',
  },
  {
    id: 'trade', title: 'Export demand & trade policy', tag: 'TRADE',
    summary: 'Tea, coffee, flowers and avocados are paid for in foreign currency. Demand in Europe, the Middle East and China — and tariff or trade-pact decisions — decides how many dollars arrive.',
    chain: ['Overseas demand / tariffs change', 'Export prices & volumes move', 'Dollar earnings rise or fall', 'KES & rural-linked banks follow'],
    affects: ['EQTY', 'KCB', 'EABL'], direction: 'mixed', watch: 'EUR/USD · CNY/KES',
  },
];

export interface GlobalNewsItem {
  id: string;
  time: string;
  region: string;
  headline: string;
  summary: string;
  source: string;
  /** how the global event reaches Kenya */
  kenyaEffect: string;
  affects: string[];
  impact: Impact;
}

export const GLOBAL_NEWS: GlobalNewsItem[] = [
  {
    id: 'g1', time: '08:57', region: 'UNITED STATES',
    headline: 'US core inflation prints hotter than forecast, rate-cut bets trimmed',
    summary: 'Core CPI rose above consensus, pushing treasury yields higher and pressuring growth stocks.',
    source: 'Macro Watch',
    kenyaEffect: 'Higher-for-longer US rates draw money away from frontier markets. Expect pressure on the shilling and foreign selling in NSE banks.',
    affects: ['EQTY', 'KCB', 'USD/KES'], impact: 'negative',
  },
  {
    id: 'g2', time: '06:35', region: 'OPEC+',
    headline: 'Oil steadies after OPEC+ signals output discipline through Q2',
    summary: 'Brent held near recent ranges as the cartel reaffirmed voluntary cuts, calming fears of a supply glut.',
    source: 'Energy Desk',
    kenyaEffect: 'Stable crude keeps Kenya\'s fuel import bill predictable, easing inflation worries and supporting a gradual CBK rate path.',
    affects: ['KPLC', 'EABL', 'NCBA'], impact: 'neutral',
  },
  {
    id: 'g3', time: '09:42', region: 'UNITED STATES',
    headline: 'NVIDIA beats data-center revenue estimates, raises full-year guidance',
    summary: 'Data-center sales grew well above consensus as hyperscaler demand for AI accelerators outstrips supply.',
    source: 'Market Wire',
    kenyaEffect: 'A strong tech print lifts global risk appetite. Risk-on weeks often bring foreign buyers back to emerging and frontier markets, including the NSE.',
    affects: ['SCOM', 'EQTY'], impact: 'positive',
  },
  {
    id: 'g4', time: '08:31', region: 'GLOBAL',
    headline: 'Gold extends record run as investors hedge geopolitical risk',
    summary: 'Spot gold touched another all-time high with safe-haven flows accelerating amid escalating trade rhetoric.',
    source: 'Commodity Desk',
    kenyaEffect: 'A rush to safe havens usually means money leaving riskier markets — a headwind for foreign participation on the NSE.',
    affects: ['NASI', 'KCB'], impact: 'negative',
  },
  {
    id: 'g5', time: '07:46', region: 'UNITED KINGDOM',
    headline: 'Diageo reaffirms outlook, flags Africa as a growth region',
    summary: 'The spirits giant held its guidance and singled out African markets for volume growth.',
    source: 'London Desk',
    kenyaEffect: 'Diageo is the controlling shareholder of East African Breweries. A confident parent supports EABL sentiment and dividend expectations.',
    affects: ['EABL'], impact: 'positive',
  },
  {
    id: 'g6', time: '07:10', region: 'SOUTH AFRICA',
    headline: 'Vodacom lifts guidance on East Africa data growth',
    summary: 'Data revenue growth beat expectations, with East African operations a highlight.',
    source: 'JSE Wire',
    kenyaEffect: 'Vodacom\'s stake in Safaricom means its upbeat commentary is read across directly to SCOM.',
    affects: ['SCOM'], impact: 'positive',
  },
  {
    id: 'g7', time: '06:12', region: 'UNITED STATES',
    headline: 'JPMorgan kicks off bank earnings with record markets revenue',
    summary: 'Trading desks posted their strongest quarter on record, lifting expectations for the wider banking sector.',
    source: 'Market Wire',
    kenyaEffect: 'Healthy global banks signal ample liquidity and appetite for risk — mildly supportive for flows into Kenyan bank stocks.',
    affects: ['EQTY', 'KCB', 'COOP'], impact: 'positive',
  },
  {
    id: 'g8', time: '05:40', region: 'EUROPEAN UNION',
    headline: 'EU consumer confidence improves, supporting import demand',
    summary: 'Survey data showed the strongest household outlook in over a year.',
    source: 'Brussels Desk',
    kenyaEffect: 'Europe buys much of Kenya\'s cut flowers, tea and vegetables. Firmer demand there boosts dollar and euro inflows to exporters and their banks.',
    affects: ['EQTY', 'KCB', 'EUR/KES'], impact: 'positive',
  },
];
