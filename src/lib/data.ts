// Dummy data for the Sarmaya dashboard clone.
// All figures are illustrative placeholders (PKR), not real account data.
// Totals are internally consistent: holdings -> allocation -> portfolio totals.

export type Trend = "up" | "down";

export interface PortfolioSummary {
  totalValue: number;
  investedAmount: number;
  totalGain: number;
  totalGainPct: number;
  todayChange: number;
  todayChangePct: number;
  availableCash: number;
  xirr: number; // annualised return %
}

export const portfolio: PortfolioSummary = {
  totalValue: 4_725_140,
  investedAmount: 4_007_340,
  totalGain: 592_800,
  totalGainPct: 14.79,
  todayChange: 13_700,
  todayChangePct: 0.29,
  availableCash: 125_000,
  xirr: 17.8,
};

export const portfolioInsights = {
  dividendYield: 4.2, // %
  riskLevel: "Moderate" as const,
  diversificationScore: 78, // out of 100
  monthlyIncome: 11_240, // avg PKR dividends/month
};

export interface AllocationSlice {
  label: string;
  value: number; // PKR
  pct: number; // share of portfolio
  color: string; // hex for the donut/legend
}

export const allocation: AllocationSlice[] = [
  { label: "Equity Funds", value: 1_928_779, pct: 40.8, color: "#0f7a43" },
  { label: "Income Funds", value: 1_114_021, pct: 23.6, color: "#1f8f53" },
  { label: "Money Market", value: 1_071_362, pct: 22.7, color: "#38a268" },
  { label: "Stocks", value: 485_976, pct: 10.3, color: "#cda434" },
  { label: "Cash", value: 125_000, pct: 2.6, color: "#a3d6b8" },
];

export interface SectorSlice {
  label: string;
  pct: number;
  color: string;
}

// Equity exposure (funds + direct stocks) broken down by PSX sector.
export const sectorAllocation: SectorSlice[] = [
  { label: "Commercial Banks", pct: 26, color: "#1f4fe0" },
  { label: "Cement & Materials", pct: 19, color: "#16a34a" },
  { label: "Oil & Gas", pct: 17, color: "#f59e0b" },
  { label: "Fertilizer", pct: 13, color: "#8b5cf6" },
  { label: "Technology", pct: 11, color: "#06b6d4" },
  { label: "Power & Energy", pct: 8, color: "#ec4899" },
  { label: "Other", pct: 6, color: "#94a3b8" },
];

export interface Holding {
  symbol: string;
  name: string;
  type: "Mutual Fund" | "Stock";
  category: string;
  units: number;
  avgCost: number; // per unit/share
  price: number; // current NAV / market price
  marketValue: number;
  gain: number;
  gainPct: number;
  dayChangePct: number;
}

export const holdings: Holding[] = [
  {
    symbol: "MIF",
    name: "Meezan Islamic Fund",
    type: "Mutual Fund",
    category: "Equity",
    units: 18_420.55,
    avgCost: 62.4,
    price: 78.95,
    marketValue: 1_454_302,
    gain: 304_795,
    gainPct: 26.51,
    dayChangePct: 0.62,
  },
  {
    symbol: "AMMF",
    name: "Al Meezan Money Market Fund",
    type: "Mutual Fund",
    category: "Money Market",
    units: 19_640.0,
    avgCost: 51.1,
    price: 54.55,
    marketValue: 1_071_362,
    gain: 67_758,
    gainPct: 6.75,
    dayChangePct: 0.05,
  },
  {
    symbol: "ABLIF",
    name: "ABL Income Fund",
    type: "Mutual Fund",
    category: "Income",
    units: 70_310.0,
    avgCost: 10.0,
    price: 10.97,
    marketValue: 771_301,
    gain: 68_201,
    gainPct: 9.7,
    dayChangePct: 0.02,
  },
  {
    symbol: "NBPSF",
    name: "NBP Stock Fund",
    type: "Mutual Fund",
    category: "Equity",
    units: 33_180.2,
    avgCost: 12.85,
    price: 14.3,
    marketValue: 474_477,
    gain: 48_162,
    gainPct: 11.28,
    dayChangePct: -0.31,
  },
  {
    symbol: "UGIF",
    name: "UBL Growth & Income Fund",
    type: "Mutual Fund",
    category: "Income",
    units: 2_800.0,
    avgCost: 110.0,
    price: 122.4,
    marketValue: 342_720,
    gain: 34_720,
    gainPct: 11.27,
    dayChangePct: 0.21,
  },
  {
    symbol: "LUCK",
    name: "Lucky Cement Ltd",
    type: "Stock",
    category: "Cement",
    units: 180,
    avgCost: 720.5,
    price: 935.4,
    marketValue: 168_372,
    gain: 38_682,
    gainPct: 29.83,
    dayChangePct: 1.42,
  },
  {
    symbol: "OGDC",
    name: "Oil & Gas Dev. Co.",
    type: "Stock",
    category: "Energy",
    units: 600,
    avgCost: 118.2,
    price: 145.55,
    marketValue: 87_330,
    gain: 16_410,
    gainPct: 23.14,
    dayChangePct: 0.74,
  },
  {
    symbol: "SYS",
    name: "Systems Ltd",
    type: "Stock",
    category: "Technology",
    units: 220,
    avgCost: 410.0,
    price: 396.2,
    marketValue: 87_164,
    gain: -3_036,
    gainPct: -3.37,
    dayChangePct: -0.88,
  },
  {
    symbol: "MEBL",
    name: "Meezan Bank Ltd",
    type: "Stock",
    category: "Banking",
    units: 300,
    avgCost: 240.0,
    price: 268.5,
    marketValue: 80_550,
    gain: 8_550,
    gainPct: 11.88,
    dayChangePct: 1.18,
  },
  {
    symbol: "ENGRO",
    name: "Engro Corporation",
    type: "Stock",
    category: "Conglomerate",
    units: 200,
    avgCost: 270.0,
    price: 312.8,
    marketValue: 62_560,
    gain: 8_560,
    gainPct: 15.85,
    dayChangePct: 2.05,
  },
];

export type Range = "1M" | "3M" | "6M" | "1Y" | "ALL";

// Portfolio value over time for each range (oldest -> newest), in PKR.
export const performance: Record<Range, { label: string; value: number }[]> = {
  "1M": [
    { label: "Wk 1", value: 4_585_000 },
    { label: "Wk 2", value: 4_548_000 },
    { label: "Wk 3", value: 4_662_000 },
    { label: "Wk 4", value: 4_725_140 },
  ],
  "3M": [
    { label: "Apr", value: 4_360_000 },
    { label: "Apr", value: 4_430_000 },
    { label: "May", value: 4_405_000 },
    { label: "May", value: 4_580_000 },
    { label: "Jun", value: 4_662_000 },
    { label: "Jun", value: 4_725_140 },
  ],
  "6M": [
    { label: "Jan", value: 4_010_000 },
    { label: "Feb", value: 4_140_000 },
    { label: "Mar", value: 4_080_000 },
    { label: "Apr", value: 4_360_000 },
    { label: "May", value: 4_580_000 },
    { label: "Jun", value: 4_725_140 },
  ],
  "1Y": [
    { label: "Jul", value: 3_650_000 },
    { label: "Aug", value: 3_720_000 },
    { label: "Sep", value: 3_810_000 },
    { label: "Oct", value: 3_760_000 },
    { label: "Nov", value: 3_900_000 },
    { label: "Dec", value: 3_980_000 },
    { label: "Jan", value: 4_010_000 },
    { label: "Feb", value: 4_140_000 },
    { label: "Mar", value: 4_240_000 },
    { label: "Apr", value: 4_360_000 },
    { label: "May", value: 4_580_000 },
    { label: "Jun", value: 4_725_140 },
  ],
  ALL: [
    { label: "2022", value: 1_500_000 },
    { label: "2023", value: 2_450_000 },
    { label: "2024", value: 3_280_000 },
    { label: "2025", value: 4_100_000 },
    { label: "2026", value: 4_725_140 },
  ],
};

export interface Transaction {
  id: string;
  date: string; // ISO
  type: "Buy" | "Sell" | "Dividend" | "Deposit";
  asset: string;
  symbol: string;
  units: number | null;
  amount: number;
  status: "Completed" | "Pending" | "Processing";
}

export const transactions: Transaction[] = [
  { id: "TXN-90412", date: "2026-06-14", type: "Buy", asset: "Meezan Islamic Fund", symbol: "MIF", units: 1_240.5, amount: 97_937, status: "Completed" },
  { id: "TXN-90405", date: "2026-06-13", type: "Buy", asset: "Engro Corporation", symbol: "ENGRO", units: 50, amount: 15_640, status: "Completed" },
  { id: "TXN-90388", date: "2026-06-10", type: "Dividend", asset: "ABL Income Fund", symbol: "ABLIF", units: null, amount: 8_420, status: "Completed" },
  { id: "TXN-90372", date: "2026-06-08", type: "Buy", asset: "Meezan Bank Ltd", symbol: "MEBL", units: 100, amount: 26_850, status: "Completed" },
  { id: "TXN-90355", date: "2026-06-05", type: "Buy", asset: "Lucky Cement Ltd", symbol: "LUCK", units: 30, amount: 28_062, status: "Completed" },
  { id: "TXN-90341", date: "2026-06-02", type: "Deposit", asset: "Wallet Top-up", symbol: "—", units: null, amount: 150_000, status: "Completed" },
  { id: "TXN-90299", date: "2026-05-28", type: "Sell", asset: "Systems Ltd", symbol: "SYS", units: 40, amount: 15_848, status: "Completed" },
  { id: "TXN-90276", date: "2026-05-24", type: "Dividend", asset: "UBL Growth & Income", symbol: "UGIF", units: null, amount: 6_180, status: "Completed" },
  { id: "TXN-90255", date: "2026-05-21", type: "Buy", asset: "Al Meezan Money Market", symbol: "AMMF", units: 3_500, amount: 190_925, status: "Completed" },
  { id: "TXN-90240", date: "2026-05-19", type: "Buy", asset: "NBP Stock Fund", symbol: "NBPSF", units: 5_000, amount: 71_500, status: "Pending" },
  { id: "TXN-90218", date: "2026-05-15", type: "Deposit", asset: "Wallet Top-up", symbol: "—", units: null, amount: 100_000, status: "Completed" },
  { id: "TXN-90201", date: "2026-05-12", type: "Dividend", asset: "Meezan Islamic Fund", symbol: "MIF", units: null, amount: 12_650, status: "Completed" },
  { id: "TXN-90188", date: "2026-05-08", type: "Buy", asset: "Oil & Gas Dev. Co.", symbol: "OGDC", units: 200, amount: 29_110, status: "Completed" },
  { id: "TXN-90155", date: "2026-05-03", type: "Sell", asset: "Lucky Cement Ltd", symbol: "LUCK", units: 20, amount: 18_708, status: "Completed" },
];

export interface MarketRow {
  symbol: string;
  name: string;
  price: number;
  changePct: number;
  category: string;
}

export const marketIndices = [
  { name: "KSE-100", value: 118_420.55, changePct: 0.84 },
  { name: "KSE-30", value: 36_980.2, changePct: 0.61 },
  { name: "KMI-30", value: 191_540.8, changePct: 1.12 },
  { name: "USD / PKR", value: 278.45, changePct: -0.18 },
];

export const topStocks: MarketRow[] = [
  { symbol: "LUCK", name: "Lucky Cement", price: 935.4, changePct: 1.42, category: "Cement" },
  { symbol: "OGDC", name: "Oil & Gas Dev.", price: 145.55, changePct: 0.74, category: "Energy" },
  { symbol: "ENGRO", name: "Engro Corp", price: 312.8, changePct: 2.05, category: "Conglomerate" },
  { symbol: "HBL", name: "Habib Bank", price: 142.9, changePct: -0.62, category: "Banking" },
  { symbol: "SYS", name: "Systems Ltd", price: 396.2, changePct: -0.88, category: "Technology" },
  { symbol: "MEBL", name: "Meezan Bank", price: 268.5, changePct: 1.18, category: "Banking" },
];

export const topFunds: MarketRow[] = [
  { symbol: "MIF", name: "Meezan Islamic Fund", price: 78.95, changePct: 0.62, category: "Equity" },
  { symbol: "AMMF", name: "Al Meezan Money Market", price: 54.55, changePct: 0.05, category: "Money Market" },
  { symbol: "NBPSF", name: "NBP Stock Fund", price: 14.3, changePct: -0.31, category: "Equity" },
  { symbol: "ABLIF", name: "ABL Income Fund", price: 10.97, changePct: 0.02, category: "Income" },
  { symbol: "UGIF", name: "UBL Growth & Income", price: 122.4, changePct: 0.21, category: "Aggressive" },
];

export const commodities: MarketRow[] = [
  { symbol: "GOLD", name: "Gold (per tola)", price: 248_500, changePct: 0.45, category: "Metals" },
  { symbol: "SILVER", name: "Silver (per tola)", price: 2_980, changePct: 0.82, category: "Metals" },
  { symbol: "WTI", name: "Crude Oil (WTI)", price: 78.2, changePct: -1.1, category: "Energy" },
  { symbol: "BRENT", name: "Brent Crude", price: 82.65, changePct: -0.94, category: "Energy" },
];

export const forex: MarketRow[] = [
  { symbol: "USD", name: "US Dollar", price: 278.45, changePct: -0.18, category: "USD/PKR" },
  { symbol: "EUR", name: "Euro", price: 302.1, changePct: 0.12, category: "EUR/PKR" },
  { symbol: "GBP", name: "British Pound", price: 354.8, changePct: 0.22, category: "GBP/PKR" },
  { symbol: "SAR", name: "Saudi Riyal", price: 74.25, changePct: -0.05, category: "SAR/PKR" },
  { symbol: "AED", name: "UAE Dirham", price: 75.8, changePct: -0.03, category: "AED/PKR" },
];

export const topGainers: MarketRow[] = [
  { symbol: "POWER", name: "Power Cement", price: 12.85, changePct: 9.8, category: "Cement" },
  { symbol: "AVN", name: "Avanceon Ltd", price: 86.4, changePct: 8.42, category: "Technology" },
  { symbol: "TRG", name: "TRG Pakistan", price: 64.2, changePct: 7.21, category: "Technology" },
  { symbol: "PSO", name: "Pakistan State Oil", price: 318.9, changePct: 5.94, category: "Energy" },
  { symbol: "FFC", name: "Fauji Fertilizer", price: 412.5, changePct: 4.63, category: "Fertilizer" },
];

export const topLosers: MarketRow[] = [
  { symbol: "PIBTL", name: "Pak Intl. Bulk Term.", price: 8.35, changePct: -6.28, category: "Transport" },
  { symbol: "KEL", name: "K-Electric", price: 4.62, changePct: -3.84, category: "Power" },
  { symbol: "TPLP", name: "TPL Properties", price: 11.9, changePct: -3.18, category: "Real Estate" },
  { symbol: "GGL", name: "Ghani Global", price: 18.7, changePct: -2.71, category: "Glass" },
  { symbol: "CNERGY", name: "Cnergyico PK", price: 5.18, changePct: -2.45, category: "Energy" },
];

export const watchlist: MarketRow[] = [
  { symbol: "MARI", name: "Mari Petroleum", price: 612.4, changePct: 1.86, category: "Energy" },
  { symbol: "FFC", name: "Fauji Fertilizer", price: 412.5, changePct: 4.63, category: "Fertilizer" },
  { symbol: "PSO", name: "Pakistan State Oil", price: 318.9, changePct: 5.94, category: "Energy" },
  { symbol: "TRG", name: "TRG Pakistan", price: 64.2, changePct: 7.21, category: "Technology" },
  { symbol: "COLG", name: "Colgate Palmolive", price: 1_240.0, changePct: -0.42, category: "Consumer" },
];

export interface NewsItem {
  id: string;
  source: string;
  time: string; // relative
  title: string;
  tag: "Markets" | "Funds" | "Economy" | "Company";
}

export const news: NewsItem[] = [
  { id: "n1", source: "Business Recorder", time: "32m ago", title: "KSE-100 crosses 118,000 as foreign buying continues for a third session", tag: "Markets" },
  { id: "n2", source: "Dawn Business", time: "1h ago", title: "SBP holds policy rate at 11%, signals room for further easing", tag: "Economy" },
  { id: "n3", source: "Mettis Global", time: "2h ago", title: "Meezan Islamic Fund posts 26% return over trailing 12 months", tag: "Funds" },
  { id: "n4", source: "Profit", time: "4h ago", title: "Lucky Cement announces capacity expansion at Pezu plant", tag: "Company" },
  { id: "n5", source: "The News", time: "6h ago", title: "Cement sector volumes up 14% YoY on robust local dispatches", tag: "Markets" },
  { id: "n6", source: "Bloomberg", time: "8h ago", title: "Rupee strengthens to 278.45 against dollar in interbank market", tag: "Economy" },
];

// Monthly dividends/payouts received (PKR) — last 6 months for the income chart.
export const dividendHistory: { month: string; amount: number }[] = [
  { month: "Jan", amount: 8_900 },
  { month: "Feb", amount: 10_400 },
  { month: "Mar", amount: 9_600 },
  { month: "Apr", amount: 13_200 },
  { month: "May", amount: 18_830 },
  { month: "Jun", amount: 8_420 },
];

export interface SIPPlan {
  fund: string;
  symbol: string;
  amount: number; // per cycle, PKR
  frequency: "Monthly" | "Weekly";
  nextDate: string; // ISO
  active: boolean;
}

export const sipPlans: SIPPlan[] = [
  { fund: "Meezan Islamic Fund", symbol: "MIF", amount: 25_000, frequency: "Monthly", nextDate: "2026-07-01", active: true },
  { fund: "Al Meezan Money Market", symbol: "AMMF", amount: 15_000, frequency: "Monthly", nextDate: "2026-07-01", active: true },
  { fund: "ABL Income Fund", symbol: "ABLIF", amount: 10_000, frequency: "Monthly", nextDate: "2026-07-05", active: true },
  { fund: "NBP Stock Fund", symbol: "NBPSF", amount: 5_000, frequency: "Weekly", nextDate: "2026-06-23", active: false },
];

export interface Goal {
  name: string;
  target: number;
  current: number;
  color: string;
}

export const goals: Goal[] = [
  { name: "Retirement", target: 10_000_000, current: 4_725_140, color: "#1f4fe0" },
  { name: "House Down Payment", target: 5_000_000, current: 1_950_000, color: "#16a34a" },
  { name: "Emergency Fund", target: 1_500_000, current: 1_280_000, color: "#f59e0b" },
  { name: "Children's Education", target: 8_000_000, current: 2_140_000, color: "#8b5cf6" },
];

// ---------------------------------------------------------------------------
// Research data — stock & fund universe, sectors, payouts, economy, crypto,
// and content (articles/webinars/trainings/plans/property). All illustrative.
// ---------------------------------------------------------------------------

// Scrolling ticker shown at the top of the home page.
export interface TickerItem {
  symbol: string;
  price: number;
  changePct: number;
}

export const tickerStocks: TickerItem[] = [
  { symbol: "APL", price: 105.7, changePct: 5.94 },
  { symbol: "ATLH", price: 541.75, changePct: 1.69 },
  { symbol: "ATRL", price: 1725.66, changePct: -0.62 },
  { symbol: "BAFL", price: 894.62, changePct: 2.22 },
  { symbol: "BAHL", price: 60.98, changePct: 1.4 },
  { symbol: "BNWM", price: 177.4, changePct: 4.75 },
  { symbol: "BOP", price: 68, changePct: -2.22 },
];

export interface StockRow {
  symbol: string;
  name: string;
  sector: string;
  price: number;
  changePct: number;
  marketCap: number; // millions PKR
  pe: number; // 0 = N/A (loss-making)
  dividendYield: number; // %
  week52ChangePct: number;
  avgVolume: number; // thousands of shares
  eps: number;
  high52: number;
  low52: number;
}

export const stockUniverse: StockRow[] = [
  { symbol: "HBL", name: "Habib Bank Ltd", sector: "Commercial Banks", price: 142.9, changePct: -0.62, marketCap: 209000, pe: 4.8, dividendYield: 8.4, week52ChangePct: 12.5, avgVolume: 3200, eps: 29.8, high52: 168.9, low52: 98.4 },
  { symbol: "MEBL", name: "Meezan Bank Ltd", sector: "Commercial Banks", price: 268.5, changePct: 1.18, marketCap: 480000, pe: 6.2, dividendYield: 7.1, week52ChangePct: 34.2, avgVolume: 2100, eps: 43.3, high52: 290, low52: 175 },
  { symbol: "UBL", name: "United Bank Ltd", sector: "Commercial Banks", price: 345.2, changePct: 0.42, marketCap: 422000, pe: 5.1, dividendYield: 9.2, week52ChangePct: 28.7, avgVolume: 1800, eps: 67.7, high52: 380, low52: 215 },
  { symbol: "MCB", name: "MCB Bank Ltd", sector: "Commercial Banks", price: 285.6, changePct: -0.31, marketCap: 338000, pe: 5.6, dividendYield: 9.8, week52ChangePct: 18.4, avgVolume: 1100, eps: 51.0, high52: 310, low52: 210 },
  { symbol: "BAHL", name: "Bank Al Habib Ltd", sector: "Commercial Banks", price: 138.4, changePct: 0.74, marketCap: 153000, pe: 4.2, dividendYield: 7.6, week52ChangePct: 22.1, avgVolume: 900, eps: 33.0, high52: 150, low52: 95 },
  { symbol: "LUCK", name: "Lucky Cement Ltd", sector: "Cement", price: 935.4, changePct: 1.42, marketCap: 305000, pe: 9.1, dividendYield: 1.8, week52ChangePct: 41.3, avgVolume: 1400, eps: 102.8, high52: 1040, low52: 620 },
  { symbol: "DGKC", name: "D.G. Khan Cement", sector: "Cement", price: 118.7, changePct: 2.1, marketCap: 52000, pe: 11.4, dividendYield: 0.0, week52ChangePct: 36.5, avgVolume: 2600, eps: 10.4, high52: 135, low52: 72 },
  { symbol: "MLCF", name: "Maple Leaf Cement", sector: "Cement", price: 58.3, changePct: 1.6, marketCap: 64000, pe: 7.8, dividendYield: 1.2, week52ChangePct: 29.8, avgVolume: 4100, eps: 7.5, high52: 66, low52: 38 },
  { symbol: "FCCL", name: "Fauji Cement Co.", sector: "Cement", price: 32.6, changePct: 0.9, marketCap: 80000, pe: 8.2, dividendYield: 2.4, week52ChangePct: 24.0, avgVolume: 5200, eps: 4.0, high52: 38, low52: 22 },
  { symbol: "OGDC", name: "Oil & Gas Dev. Co.", sector: "Oil & Gas", price: 145.55, changePct: 0.74, marketCap: 626000, pe: 3.4, dividendYield: 6.9, week52ChangePct: 25.6, avgVolume: 4800, eps: 42.8, high52: 165, low52: 110 },
  { symbol: "PPL", name: "Pakistan Petroleum", sector: "Oil & Gas", price: 118.2, changePct: 1.1, marketCap: 321000, pe: 3.1, dividendYield: 5.2, week52ChangePct: 22.4, avgVolume: 6100, eps: 38.1, high52: 135, low52: 88 },
  { symbol: "POL", name: "Pakistan Oilfields", sector: "Oil & Gas", price: 612.4, changePct: 1.86, marketCap: 174000, pe: 5.7, dividendYield: 8.1, week52ChangePct: 19.3, avgVolume: 420, eps: 107.4, high52: 680, low52: 480 },
  { symbol: "PSO", name: "Pakistan State Oil", sector: "Oil & Gas Marketing", price: 318.9, changePct: 5.94, marketCap: 150000, pe: 4.6, dividendYield: 3.4, week52ChangePct: 44.7, avgVolume: 3900, eps: 69.3, high52: 340, low52: 165 },
  { symbol: "MARI", name: "Mari Petroleum", sector: "Oil & Gas", price: 2985.0, changePct: 2.2, marketCap: 398000, pe: 7.2, dividendYield: 3.8, week52ChangePct: 31.2, avgVolume: 210, eps: 414.6, high52: 3300, low52: 2100 },
  { symbol: "FFC", name: "Fauji Fertilizer Co.", sector: "Fertilizer", price: 412.5, changePct: 4.63, marketCap: 524000, pe: 8.3, dividendYield: 6.2, week52ChangePct: 38.9, avgVolume: 2400, eps: 49.7, high52: 450, low52: 280 },
  { symbol: "EFERT", name: "Engro Fertilizers", sector: "Fertilizer", price: 198.6, changePct: 1.2, marketCap: 265000, pe: 7.1, dividendYield: 7.8, week52ChangePct: 27.5, avgVolume: 1600, eps: 28.0, high52: 215, low52: 140 },
  { symbol: "ENGRO", name: "Engro Corporation", sector: "Conglomerate", price: 312.8, changePct: 2.05, marketCap: 180000, pe: 6.4, dividendYield: 9.1, week52ChangePct: 21.7, avgVolume: 1300, eps: 48.9, high52: 340, low52: 240 },
  { symbol: "SYS", name: "Systems Ltd", sector: "Technology", price: 396.2, changePct: -0.88, marketCap: 116000, pe: 18.4, dividendYield: 1.5, week52ChangePct: -8.4, avgVolume: 1900, eps: 21.5, high52: 520, low52: 360 },
  { symbol: "TRG", name: "TRG Pakistan", sector: "Technology", price: 64.2, changePct: 7.21, marketCap: 35000, pe: 0, dividendYield: 0.0, week52ChangePct: 12.3, avgVolume: 8400, eps: -2.1, high52: 88, low52: 45 },
  { symbol: "AVN", name: "Avanceon Ltd", sector: "Technology", price: 86.4, changePct: 8.42, marketCap: 25000, pe: 12.1, dividendYield: 2.0, week52ChangePct: 15.6, avgVolume: 1200, eps: 7.1, high52: 98, low52: 58 },
  { symbol: "NETSOL", name: "NetSol Technologies", sector: "Technology", price: 142.8, changePct: 3.2, marketCap: 12800, pe: 9.8, dividendYield: 0.0, week52ChangePct: 41.2, avgVolume: 2800, eps: 14.6, high52: 165, low52: 78 },
  { symbol: "HUBC", name: "Hub Power Co.", sector: "Power Generation", price: 138.6, changePct: 0.4, marketCap: 179000, pe: 3.8, dividendYield: 8.6, week52ChangePct: 16.8, avgVolume: 2200, eps: 36.5, high52: 155, low52: 95 },
  { symbol: "KEL", name: "K-Electric Ltd", sector: "Power Generation", price: 4.62, changePct: -3.84, marketCap: 127000, pe: 6.5, dividendYield: 0.0, week52ChangePct: 9.2, avgVolume: 24000, eps: 0.71, high52: 5.8, low52: 3.6 },
  { symbol: "COLG", name: "Colgate Palmolive", sector: "Food & Personal Care", price: 1240.0, changePct: -0.42, marketCap: 75000, pe: 22.4, dividendYield: 1.1, week52ChangePct: 6.8, avgVolume: 60, eps: 55.4, high52: 1400, low52: 980 },
];

export const stockMap: Record<string, StockRow> = Object.fromEntries(
  stockUniverse.map((s) => [s.symbol, s])
);

export interface FundRow {
  symbol: string;
  name: string;
  category: string;
  nav: number;
  changePct: number;
  return1Y: number;
  return3Y: number;
  aum: number; // millions PKR
  risk: "Low" | "Medium" | "High";
  expenseRatio: number;
}

export const fundUniverse: FundRow[] = [
  { symbol: "MIF", name: "Meezan Islamic Fund", category: "Equity", nav: 78.95, changePct: 0.62, return1Y: 26.5, return3Y: 19.8, aum: 62400, risk: "High", expenseRatio: 2.0 },
  { symbol: "AMMF", name: "Al Meezan Money Market", category: "Money Market", nav: 54.55, changePct: 0.05, return1Y: 18.9, return3Y: 16.2, aum: 145000, risk: "Low", expenseRatio: 0.8 },
  { symbol: "NBPSF", name: "NBP Stock Fund", category: "Equity", nav: 14.3, changePct: -0.31, return1Y: 31.2, return3Y: 14.5, aum: 9800, risk: "High", expenseRatio: 2.2 },
  { symbol: "ABLIF", name: "ABL Income Fund", category: "Income", nav: 10.97, changePct: 0.02, return1Y: 19.4, return3Y: 15.1, aum: 28600, risk: "Medium", expenseRatio: 1.2 },
  { symbol: "UGIF", name: "UBL Growth & Income", category: "Aggressive Income", nav: 122.4, changePct: 0.21, return1Y: 21.3, return3Y: 16.8, aum: 18200, risk: "Medium", expenseRatio: 1.5 },
  { symbol: "ABLCF", name: "ABL Cash Fund", category: "Money Market", nav: 11.02, changePct: 0.04, return1Y: 19.2, return3Y: 16.0, aum: 54300, risk: "Low", expenseRatio: 0.7 },
  { symbol: "HBLEF", name: "HBL Equity Fund", category: "Equity", nav: 165.2, changePct: 0.5, return1Y: 28.7, return3Y: 13.9, aum: 6500, risk: "High", expenseRatio: 2.1 },
  { symbol: "MSF", name: "Meezan Sovereign Fund", category: "Income", nav: 52.8, changePct: 0.06, return1Y: 18.5, return3Y: 14.8, aum: 33200, risk: "Low", expenseRatio: 0.9 },
  { symbol: "AGIF", name: "Alfalah GHP Income", category: "Income", nav: 108.4, changePct: 0.05, return1Y: 19.8, return3Y: 15.3, aum: 9100, risk: "Medium", expenseRatio: 1.2 },
  { symbol: "ALHIF", name: "Al Habib Income Fund", category: "Income", nav: 105.6, changePct: 0.03, return1Y: 20.1, return3Y: 15.6, aum: 12400, risk: "Medium", expenseRatio: 1.1 },
];

export const fundMap: Record<string, FundRow> = Object.fromEntries(
  fundUniverse.map((f) => [f.symbol, f])
);

export interface SectorPerf {
  sector: string;
  changePct: number;
  marketCapBn: number; // billions PKR
  volumeMn: number; // million shares
  advancers: number;
  decliners: number;
}

export const sectorPerformance: SectorPerf[] = [
  { sector: "Commercial Banks", changePct: 0.84, marketCapBn: 3120, volumeMn: 42.1, advancers: 12, decliners: 8 },
  { sector: "Oil & Gas Exploration", changePct: 1.1, marketCapBn: 1980, volumeMn: 31.6, advancers: 3, decliners: 1 },
  { sector: "Cement", changePct: 1.92, marketCapBn: 980, volumeMn: 58.4, advancers: 14, decliners: 4 },
  { sector: "Fertilizer", changePct: 1.35, marketCapBn: 1240, volumeMn: 22.8, advancers: 5, decliners: 2 },
  { sector: "Oil & Gas Marketing", changePct: 2.45, marketCapBn: 420, volumeMn: 18.2, advancers: 6, decliners: 1 },
  { sector: "Technology & Comm.", changePct: 2.1, marketCapBn: 360, volumeMn: 64.9, advancers: 9, decliners: 3 },
  { sector: "Power Generation", changePct: 0.4, marketCapBn: 540, volumeMn: 38.5, advancers: 4, decliners: 4 },
  { sector: "Automobile", changePct: 0.95, marketCapBn: 310, volumeMn: 6.1, advancers: 7, decliners: 2 },
  { sector: "Chemicals", changePct: -0.3, marketCapBn: 280, volumeMn: 9.4, advancers: 3, decliners: 6 },
  { sector: "Textile Composite", changePct: 0.55, marketCapBn: 220, volumeMn: 14.7, advancers: 10, decliners: 9 },
  { sector: "Pharmaceuticals", changePct: -0.62, marketCapBn: 190, volumeMn: 4.2, advancers: 2, decliners: 5 },
  { sector: "Food & Personal Care", changePct: 0.18, marketCapBn: 410, volumeMn: 2.1, advancers: 4, decliners: 3 },
];

export interface Payout {
  symbol: string;
  name: string;
  type: "Cash Dividend" | "Bonus" | "Right";
  ratio: string;
  announced: string;
  exDate: string;
  status: "Upcoming" | "Announced";
}

export const payouts: Payout[] = [
  { symbol: "FFC", name: "Fauji Fertilizer", type: "Cash Dividend", ratio: "SAR 12.00 (120%)", announced: "2026-06-10", exDate: "2026-06-25", status: "Upcoming" },
  { symbol: "MEBL", name: "Meezan Bank", type: "Cash Dividend", ratio: "SAR 7.00 (70%)", announced: "2026-06-09", exDate: "2026-06-24", status: "Upcoming" },
  { symbol: "LUCK", name: "Lucky Cement", type: "Bonus", ratio: "15% Bonus", announced: "2026-06-08", exDate: "2026-06-23", status: "Upcoming" },
  { symbol: "OGDC", name: "Oil & Gas Dev.", type: "Cash Dividend", ratio: "SAR 3.50 (35%)", announced: "2026-06-05", exDate: "2026-06-20", status: "Announced" },
  { symbol: "UBL", name: "United Bank", type: "Cash Dividend", ratio: "SAR 11.00 (110%)", announced: "2026-06-04", exDate: "2026-06-19", status: "Announced" },
  { symbol: "HUBC", name: "Hub Power", type: "Cash Dividend", ratio: "SAR 6.00 (60%)", announced: "2026-06-02", exDate: "2026-06-17", status: "Announced" },
  { symbol: "ENGRO", name: "Engro Corp", type: "Right", ratio: "20% Right @ SAR 250", announced: "2026-05-30", exDate: "2026-06-16", status: "Announced" },
  { symbol: "POL", name: "Pakistan Oilfields", type: "Cash Dividend", ratio: "SAR 35.00 (350%)", announced: "2026-05-28", exDate: "2026-06-14", status: "Announced" },
];

export interface EconomyIndicator {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
  note: string;
}

export const economyIndicators: EconomyIndicator[] = [
  { label: "SBP Policy Rate", value: "11.00%", delta: "-100 bps", trend: "down", note: "Last MPC: eased" },
  { label: "CPI Inflation (YoY)", value: "4.1%", delta: "-0.6 pp", trend: "down", note: "Headline, latest month" },
  { label: "FX Reserves (SBP)", value: "$13.2B", delta: "+$0.4B", trend: "up", note: "Import cover ~2.4m" },
  { label: "GDP Growth", value: "2.7%", delta: "+0.3 pp", trend: "up", note: "Provisional, FY" },
  { label: "USD / PKR", value: "278.45", delta: "-0.18%", trend: "down", note: "Interbank close" },
  { label: "6M KIBOR", value: "11.62%", delta: "-18 bps", trend: "down", note: "Benchmark rate" },
  { label: "Workers' Remittances", value: "$3.1B", delta: "+9.4% YoY", trend: "up", note: "Monthly inflow" },
  { label: "Current Account", value: "+$0.30B", delta: "Surplus", trend: "up", note: "Monthly balance" },
  { label: "Trade Deficit", value: "$2.10B", delta: "-4.1% MoM", trend: "down", note: "Goods balance" },
  { label: "Large-Scale Mfg", value: "+1.8%", delta: "YoY", trend: "up", note: "LSM index" },
];

// Live-style FX & commodity rates (PKR) shown in the home page rates section.
export interface RateItem {
  pair: string;
  price: number;
  change: number;
  changePct: number;
}

export const fxRates: RateItem[] = [
  { pair: "AED/PKR", price: 75.74, change: 0.04, changePct: 0.05 },
  { pair: "AUD/PKR", price: 196.24, change: -0.44, changePct: -0.22 },
  { pair: "BHD/PKR", price: 737.5, change: -0.05, changePct: -0.01 },
  { pair: "CAD/PKR", price: 198.59, change: -0.17, changePct: -0.09 },
  { pair: "CHF/PKR", price: 349.78, change: -0.25, changePct: -0.07 },
  { pair: "DKK/PKR", price: 43.09, change: -0.02, changePct: -0.04 },
  { pair: "EGP/PKR", price: 5.5, change: 0, changePct: -0.04 },
  { pair: "EUR/PKR", price: 322.23, change: -0.13, changePct: -0.04 },
  { pair: "GBP/PKR", price: 372.83, change: -0.19, changePct: -0.05 },
  { pair: "HKD/PKR", price: 35.53, change: 0.03, changePct: 0.08 },
  { pair: "INR/PKR", price: 2.94, change: 0.01, changePct: 0.21 },
  { pair: "JPY/PKR", price: 1.73, change: 0, changePct: 0.11 },
  { pair: "KWD/PKR", price: 902.06, change: -1.05, changePct: -0.12 },
  { pair: "MYR/PKR", price: 68.46, change: -0.17, changePct: -0.24 },
  { pair: "NZD/PKR", price: 161.65, change: -0.26, changePct: -0.16 },
  { pair: "OMR/PKR", price: 722.35, change: -0.05, changePct: -0.01 },
  { pair: "QAR/PKR", price: 76.38, change: 0, changePct: 0.01 },
  { pair: "SAR/PKR", price: 74.13, change: 0.04, changePct: 0.05 },
  { pair: "SGD/PKR", price: 216.81, change: -0.01, changePct: 0.0 },
  { pair: "THB/PKR", price: 8.55, change: 0.01, changePct: 0.11 },
  { pair: "TWD/PKR", price: 8.8, change: -0.01, changePct: -0.09 },
  { pair: "USD/PKR", price: 278.19, change: 0.16, changePct: 0.06 },
  { pair: "ZAR/PKR", price: 17.17, change: -0.01, changePct: -0.04 },
];

export const commodityRates: RateItem[] = [
  { pair: "GOLD", price: 458000, change: 0, changePct: 0 },
  { pair: "GOLD-22K", price: 419833, change: 0, changePct: 0 },
  { pair: "XAG", price: 6794, change: 0, changePct: 0 },
  { pair: "XPD", price: 129558, change: 0, changePct: 0 },
];

export const cryptoRows: MarketRow[] = [
  { symbol: "BTC", name: "Bitcoin", price: 64250.0, changePct: 1.92, category: "Layer 1" },
  { symbol: "ETH", name: "Ethereum", price: 3420.5, changePct: 2.45, category: "Layer 1" },
  { symbol: "BNB", name: "BNB", price: 585.2, changePct: 0.84, category: "Exchange" },
  { symbol: "SOL", name: "Solana", price: 148.9, changePct: 4.12, category: "Layer 1" },
  { symbol: "XRP", name: "XRP", price: 0.62, changePct: -1.34, category: "Payments" },
  { symbol: "ADA", name: "Cardano", price: 0.45, changePct: -0.92, category: "Layer 1" },
  { symbol: "DOGE", name: "Dogecoin", price: 0.16, changePct: 3.28, category: "Meme" },
  { symbol: "TON", name: "Toncoin", price: 7.15, changePct: 1.05, category: "Layer 1" },
];

export interface Article {
  id: string;
  title: string;
  author: string;
  category: string;
  readTime: string;
}

export const articles: Article[] = [
  { id: "a1", title: "How to read a balance sheet before you invest", author: "Sarmaaya Desk", category: "Fundamentals", readTime: "7 min" },
  { id: "a2", title: "Money market vs income funds: where to park cash", author: "Ayesha K.", category: "Mutual Funds", readTime: "5 min" },
  { id: "a3", title: "Understanding KIBOR and what rate cuts mean for you", author: "Sarmaaya Desk", category: "Economy", readTime: "6 min" },
  { id: "a4", title: "Building your first PKR 1 million portfolio", author: "Hamza R.", category: "Investing", readTime: "9 min" },
  { id: "a5", title: "Dividend investing on the PSX: a starter guide", author: "Sarmaaya Desk", category: "Stocks", readTime: "8 min" },
  { id: "a6", title: "Risk, drawdowns and position sizing explained", author: "Bilal A.", category: "Trading", readTime: "10 min" },
];

export interface Webinar {
  id: string;
  title: string;
  speaker: string;
  date: string;
  duration: string;
  status: "Upcoming" | "Recorded";
}

export const webinars: Webinar[] = [
  { id: "w1", title: "PSX Outlook 2026: sectors to watch", speaker: "Research Team", date: "2026-06-22", duration: "60 min", status: "Upcoming" },
  { id: "w2", title: "Mutual fund selection masterclass", speaker: "Ayesha Khan", date: "2026-06-28", duration: "45 min", status: "Upcoming" },
  { id: "w3", title: "Reading financial statements", speaker: "Hamza Raza", date: "2026-05-30", duration: "75 min", status: "Recorded" },
  { id: "w4", title: "Technical analysis fundamentals", speaker: "Bilal Ahmed", date: "2026-05-18", duration: "90 min", status: "Recorded" },
  { id: "w5", title: "Tax planning for investors", speaker: "Guest CA", date: "2026-05-05", duration: "60 min", status: "Recorded" },
];

export interface Training {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced" | "All levels";
  lessons: number;
  hours: number;
  price: number;
  rating: number;
}

export const trainings: Training[] = [
  { id: "t1", title: "Trading Mastery 3.0", level: "Advanced", lessons: 42, hours: 28, price: 24999, rating: 4.8 },
  { id: "t2", title: "Investment Mastery 3.0", level: "Intermediate", lessons: 36, hours: 24, price: 19999, rating: 4.9 },
  { id: "t3", title: "Forex Fundamentals", level: "Beginner", lessons: 24, hours: 16, price: 12999, rating: 4.6 },
  { id: "t4", title: "Money Mindset", level: "All levels", lessons: 18, hours: 10, price: 7999, rating: 4.7 },
  { id: "t5", title: "Crypto Fundamentals", level: "Beginner", lessons: 20, hours: 12, price: 9999, rating: 4.5 },
  { id: "t6", title: "Financial Literacy for Kids", level: "Beginner", lessons: 15, hours: 8, price: 4999, rating: 4.9 },
];

// Detailed training programmes shown on the home page + /trainings.
export interface TrainingCourse {
  id: string;
  title: string;
  tagline: string;
  registration: string;
  nextBatch: string;
  trainer: string;
  priceUsd: number;
  earlyBird: string[];
  students: string;
}

export const trainingCourses: TrainingCourse[] = [
  {
    id: "tm3",
    title: "Trading Mastery 3.0",
    tagline:
      "Trade like a Pro: Crush the Markets with Insider Strategies and Dominate the Game.",
    registration: "17th April – 3rd July, 2026",
    nextBatch: "10th July, 2026",
    trainer: "Syed Muhammad Faraz",
    priceUsd: 999,
    earlyBird: [
      "Six month Sarmaaya Prem worth SAR 72,000",
      "Money Mindset Training worth 99 USD!",
    ],
    students: "1200+",
  },
  {
    id: "im3",
    title: "Investment Mastery 3.0",
    tagline:
      "Dominate Stock Market, Mutual Funds, and GOLD for Generational Wealth.",
    registration: "17th April – 30th June, 2026",
    nextBatch: "8th July, 2026",
    trainer: "Ammar Yaseen",
    priceUsd: 749,
    earlyBird: [
      "Six month Sarmaaya Prem worth SAR 72,000",
      "Money Mindset Training worth 99 USD!",
    ],
    students: "1200+",
  },
  {
    id: "fx",
    title: "Forex Fundamentals",
    tagline:
      "The most complicated market made easy! Understand the concepts and smart money movement.",
    registration: "17th April – 22nd June, 2026",
    nextBatch: "29th June, 2026",
    trainer: "Ammar Yaseen",
    priceUsd: 749,
    earlyBird: ["6-Month Forex DB worth 300 USD", "Money Mindset worth 99 USD!"],
    students: "1200+",
  },
];

// Pricing plans. `monthly` is PKR/mo; `custom` = enterprise (Contact Sales).
// Every plan includes the common features; `extras` are tier-specific.
export const commonPlanFeatures = [
  "Real-time Market Data",
  "Historical Financials & Ratios",
  "Advanced Charting Tools",
  "Sector & Industry Analysis",
  "Early Access to Beta Features",
  "Calculator Tools",
];

export interface PlanTier {
  id: string;
  name: string;
  tag?: string;
  description: string;
  monthly: number | null; // null = custom pricing
  custom?: boolean;
  extras: string[];
  highlighted?: boolean;
  ctas: { label: string; primary?: boolean }[];
}

export const planTiers: PlanTier[] = [
  {
    id: "free",
    name: "Free",
    description: "For beginners exploring the basics of investing.",
    monthly: 0,
    extras: [],
    ctas: [{ label: "Get Started", primary: true }],
  },
  {
    id: "pro",
    name: "Pro",
    tag: "Most Popular",
    description: "For active investors looking for more insights and control.",
    monthly: 3200,
    highlighted: true,
    extras: [
      "3 portfolios",
      "Up to SAR 10.00M",
      "3-year holding analytics",
      "3 watchlists",
      "3 alerts",
      "Automated Payouts",
      "Holding Notifications",
      "Manual Payout",
      "Tax Deductions",
      "Manual Deductions",
    ],
    ctas: [{ label: "Start 30-day free trial" }, { label: "Buy Now", primary: true }],
  },
  {
    id: "premium",
    name: "Premium",
    description: "For experienced investors needing advanced tools and data.",
    monthly: 4800,
    extras: [
      "Everything in Pro Plan",
      "5 portfolios",
      "Up to SAR 20M",
      "5-year holding analytics",
      "5 watchlists",
      "5 alerts",
    ],
    ctas: [{ label: "Start 30-day free trial" }, { label: "Buy Now", primary: true }],
  },
  {
    id: "elite",
    name: "Elite",
    tag: "Alumni Only",
    description: "For experienced investors needing advanced tools and data.",
    monthly: 2400,
    extras: [
      "Everything in Pro Plan",
      "5 portfolios",
      "Up to SAR 50M",
      "10-year holding analytics",
      "10 watchlists",
      "10 alerts",
    ],
    ctas: [{ label: "Start 30-day free trial" }, { label: "Buy Now", primary: true }],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description:
      "For large-scale investors or businesses requiring full customization and support.",
    monthly: null,
    custom: true,
    extras: [
      "Everything in Premium Plan",
      "Unlimited portfolios",
      "Up to SAR 100B",
      "All-year holding analytics",
      "10 watchlists",
      "Unlimited alerts",
    ],
    ctas: [{ label: "Contact Sales", primary: true }],
  },
];

export const planCompareColumns = ["Free", "Pro", "Premium", "Elite", "Enterprise"];

export interface CompareRow {
  label: string;
  values: (string | boolean)[]; // aligned to planCompareColumns
}

export const planCompare: CompareRow[] = [
  { label: "No Ads", values: [false, true, true, true, true] },
  { label: "Delayed data", values: ["15 min delay", "No delay", "No delay", "No delay", "No delay"] },
  { label: "Historic Data", values: ["1 year", "5 years", "5 years", "5 years", "5 years"] },
  { label: "Number of Portfolios", values: ["0", "3", "5", "5", "10"] },
  { label: "Investment", values: ["0", "Up to 10M cash", "Up to 20M cash", "Up to 50M cash", "Up to 100B cash"] },
  { label: "Automated Payout", values: [false, true, true, true, true] },
  { label: "Holding Analytics", values: ["—", "Up to 3 years", "Up to 5 years", "Up to 5 years", "All years"] },
  { label: "Manual Payouts Entry", values: [false, true, true, true, true] },
  { label: "Automated Tax Deduction", values: [false, true, true, true, true] },
  { label: "Watchlists", values: ["0", "3", "5", "10", "10"] },
  { label: "Alerts", values: ["0", "3", "5", "10", "Unlimited"] },
];

export interface Property {
  id: string;
  name: string;
  city: string;
  developer: string;
  priceFrom: number;
  type: string;
  status: "Pre-launch" | "Selling" | "Ready";
}

export const property: Property[] = [
  { id: "p1", name: "Gulberg Heights", city: "Lahore", developer: "Sarmaya Developments", priceFrom: 12_500_000, type: "Apartments", status: "Selling" },
  { id: "p2", name: "Seaview Residency", city: "Karachi", developer: "Coastal Estates", priceFrom: 22_000_000, type: "Apartments", status: "Pre-launch" },
  { id: "p3", name: "Capital Smart Villas", city: "Islamabad", developer: "Smart City", priceFrom: 35_000_000, type: "Villas", status: "Selling" },
  { id: "p4", name: "Bahria Commercial", city: "Rawalpindi", developer: "Bahria Town", priceFrom: 18_000_000, type: "Commercial", status: "Ready" },
];

// Comprehensive ratios table shown on the company (stock) detail page.
// Columns: Vs Industry / Vs History (0-5 gauge), TTM, then 5 fiscal years.
// `years` aligns to ratioYearColumns. null = not available (rendered as "—").
// Illustrative values for the demo.
export const ratioYearColumns = [2025, 2024, 2023, 2022, 2021];

export interface CompanyRatio {
  label: string;
  vsIndustry: number | null; // 0-5 gauge
  vsHistory: number | null; // 0-5 gauge
  ttm: number | null;
  years: (number | null)[]; // aligned to ratioYearColumns
}

const N = null;

export const companyRatios: CompanyRatio[] = [
  { label: "Asset Turnover", vsIndustry: 2.2, vsHistory: 2.2, ttm: 2.09, years: [1.78, N, N, N, N] },
  { label: "Basic EPS", vsIndustry: 2.2, vsHistory: 2.2, ttm: 1.28, years: [0.74, 1.75, 3.35, 6.68, 3.07] },
  { label: "Book Value Per Share", vsIndustry: 2.5, vsHistory: N, ttm: 11.52, years: [15.54, N, N, N, N] },
  { label: "Cash Conversion Cycle", vsIndustry: 2.2, vsHistory: 2.2, ttm: 55.51, years: [53.68, N, N, N, N] },
  { label: "Cash Flow Per Share", vsIndustry: 2.2, vsHistory: 2.2, ttm: -5.56, years: [-0.75, N, N, N, N] },
  { label: "Equity to Assets (%)", vsIndustry: 2.2, vsHistory: 2.2, ttm: 46.45, years: [48.86, N, N, N, N] },
  { label: "Equity YoY Growth", vsIndustry: 2.5, vsHistory: N, ttm: -24.44, years: [4.99, N, N, N, N] },
  { label: "Common Shares Outstanding", vsIndustry: 2.5, vsHistory: N, ttm: 1514.21, years: [1514.21, N, N, N, N] },
  { label: "Cost of Goods Sold to Sales", vsIndustry: 2.2, vsHistory: 2.2, ttm: 94.39, years: [96.34, N, N, N, N] },
  { label: "Current Ratio", vsIndustry: 2.2, vsHistory: 2.2, ttm: 1.77, years: [1.61, N, N, N, N] },
  { label: "Days of Payables Outstanding", vsIndustry: 2.2, vsHistory: 2.2, ttm: 10.05, years: [38.43, N, N, N, N] },
  { label: "Days Sales in Inventory", vsIndustry: 2.2, vsHistory: 2.2, ttm: 42.87, years: [48.23, N, N, N, N] },
  { label: "Days Sales Outstanding", vsIndustry: 2.2, vsHistory: 2.2, ttm: 44.83, years: [43.88, N, N, N, N] },
  { label: "Debt to Equity", vsIndustry: 2.2, vsHistory: 2.2, ttm: 30.23, years: [4.75, N, N, N, N] },
  { label: "Dividend Payout Ratio", vsIndustry: 2.2, vsHistory: 2.2, ttm: 392, years: [0, N, N, N, N] },
  { label: "Dividend Yield (%)", vsIndustry: 2.5, vsHistory: 2.5, ttm: 17.53, years: [0, N, N, N, N] },
  { label: "Dividends Per Share", vsIndustry: 2.5, vsHistory: 2.5, ttm: 5, years: [0, N, N, N, N] },
  { label: "Interest Coverage", vsIndustry: 2.2, vsHistory: 2.2, ttm: 12.12, years: [8.36, N, N, N, N] },
  { label: "EBITDA Margin", vsIndustry: 2.2, vsHistory: 2.2, ttm: 5.98, years: [4.11, N, N, N, N] },
  { label: "Enterprise Value", vsIndustry: 2.5, vsHistory: N, ttm: 46581.29, years: [37034.61, N, N, N, N] },
  { label: "Enterprise Value to EBITDA", vsIndustry: 2.2, vsHistory: 2.2, ttm: 9.71, years: [11.15, N, N, N, N] },
  { label: "Enterprise Value to Sales", vsIndustry: 2.2, vsHistory: 2.2, ttm: 0.58, years: [0.46, N, N, N, N] },
  { label: "EPS Basic YoY Growth", vsIndustry: N, vsHistory: N, ttm: -19.77, years: [-57.65, N, N, N, N] },
  { label: "Float Shares", vsIndustry: 2.5, vsHistory: 2.5, ttm: 0, years: [0, N, N, N, N] },
  { label: "Gross Income Margin", vsIndustry: 2.2, vsHistory: 2.2, ttm: 5.61, years: [3.66, N, N, N, N] },
  { label: "Interest Rate - Effective", vsIndustry: 2.2, vsHistory: 2.2, ttm: 5.06, years: [18.82, N, N, N, N] },
  { label: "Inventory Turnover", vsIndustry: 2.2, vsHistory: 2.2, ttm: 8.52, years: [7.57, N, N, N, N] },
  { label: "Invested Assets to Liabilities", vsIndustry: 2.5, vsHistory: 2.5, ttm: 0, years: [0, N, N, N, N] },
  { label: "Net Income Margin", vsIndustry: 2.2, vsHistory: 2.2, ttm: 2.41, years: [1.38, N, N, N, N] },
  { label: "Operating Margin", vsIndustry: 2.2, vsHistory: 2.2, ttm: 4.02, years: [2.17, N, N, N, N] },
  { label: "Price to Book Value", vsIndustry: 2.2, vsHistory: 2.2, ttm: 2.48, years: [1.88, N, N, N, N] },
  { label: "Price to Earnings", vsIndustry: 2.2, vsHistory: 2.2, ttm: 22.36, years: [39.49, 11.98, 8.05, 3.88, 4.46] },
  { label: "Dividends Per Share, 1 Year Growth", vsIndustry: 2.5, vsHistory: 2.5, ttm: 233.33, years: [0, N, N, N, N] },
  { label: "Price to Free Cash Flow", vsIndustry: 2.2, vsHistory: 2.2, ttm: -5.13, years: [0, N, N, N, N] },
  { label: "Price to Sales", vsIndustry: 2.2, vsHistory: 2.2, ttm: 0.54, years: [0.55, N, N, N, N] },
  { label: "Price to Tangible Book Value", vsIndustry: 2.2, vsHistory: 2.2, ttm: 2.48, years: [1.88, N, N, N, N] },
  { label: "Quick Ratio", vsIndustry: 1.1, vsHistory: 2.5, ttm: 1.13, years: [1.13, N, N, N, N] },
  { label: "Return on Average Assets", vsIndustry: 2.2, vsHistory: 2.2, ttm: 5.03, years: [N, N, N, N, N] },
  { label: "Return on Average Invested Capital", vsIndustry: 2.2, vsHistory: 2.2, ttm: 8.68, years: [4.84, N, N, N, N] },
  { label: "Return on Average Total Capital", vsIndustry: 2.2, vsHistory: 2.2, ttm: 13.88, years: [7.33, N, N, N, N] },
  { label: "Return on Average Total Equity", vsIndustry: 2.2, vsHistory: 2.2, ttm: 9.54, years: [4.87, N, N, N, N] },
  { label: "Return on Common Equity", vsIndustry: 2.2, vsHistory: 2.2, ttm: 9.54, years: [4.87, N, N, N, N] },
  { label: "Sales to Inventory Turnover", vsIndustry: 2.2, vsHistory: 2.2, ttm: 9.02, years: [7.86, N, N, N, N] },
  { label: "Tax Rate", vsIndustry: 2.5, vsHistory: N, ttm: 38.95, years: [39.12, N, N, N, N] },
  { label: "Total Capital Expenditures to Sales", vsIndustry: 2.2, vsHistory: 2.2, ttm: 1.28, years: [1.05, N, N, N, N] },
  { label: "Debt to Asset", vsIndustry: 2.2, vsHistory: 2.2, ttm: 14.04, years: [2.32, N, N, N, N] },
  { label: "Debt to Capital", vsIndustry: 2.5, vsHistory: N, ttm: 23.22, years: [4.53, N, N, N, N] },
  { label: "Net Sales YoY Growth", vsIndustry: N, vsHistory: N, ttm: -18.54, years: [-25.98, N, N, N, N] },
  { label: "Earning Yield", vsIndustry: 2.5, vsHistory: 2.5, ttm: 4.47, years: [0, N, N, N, N] },
  { label: "Cash Flow Return on Invested Capital", vsIndustry: 2.5, vsHistory: 2.5, ttm: 0.73, years: [0, N, N, N, N] },
  { label: "Graham Value", vsIndustry: 2.5, vsHistory: 2.5, ttm: 55.3, years: [0, N, N, N, N] },
  { label: "Free Cash Flow per Sales", vsIndustry: 2.5, vsHistory: 2.5, ttm: -0.11, years: [0, N, N, N, N] },
  { label: "Cash to Debt Ratio", vsIndustry: 2.5, vsHistory: 2.5, ttm: 0.36, years: [0, N, N, N, N] },
  { label: "Cash per Share", vsIndustry: 2.5, vsHistory: 2.5, ttm: 1.24, years: [0, N, N, N, N] },
  { label: "Free Cash Flow per CFO", vsIndustry: 2.5, vsHistory: 2.5, ttm: -51.99, years: [0, N, N, N, N] },
];
