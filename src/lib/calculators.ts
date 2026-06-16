// Calculator registry. Each entry is a self-contained config: input fields +
// a pure compute() returning formatted result rows. The UI ([CalculatorRunner])
// renders any calculator generically from this registry. All select options
// carry numeric string values so compute() always receives numbers.

import { formatPKR, formatNumber } from "./format";

export type FieldType = "number" | "currency" | "percent" | "select";

export interface CalcField {
  name: string;
  label: string;
  type: FieldType;
  default: number;
  suffix?: string;
  help?: string;
  step?: number;
  options?: { label: string; value: number }[];
}

export interface CalcResult {
  label: string;
  value: string;
  highlight?: boolean;
  tone?: "positive" | "negative";
  hint?: string;
}

export type CalcCategory =
  | "General"
  | "Stocks"
  | "Forex"
  | "Crypto"
  | "Economy";

export interface Calculator {
  slug: string;
  title: string;
  category: CalcCategory;
  description: string;
  fields: CalcField[];
  compute: (v: Record<string, number>) => CalcResult[];
  note?: string;
}

const pct = (n: number, signed = false) =>
  `${signed && n > 0 ? "+" : ""}${n.toFixed(2)}%`;

export const calculators: Calculator[] = [
  // ---------------------------------------------------------------- General
  {
    slug: "cagr",
    title: "CAGR Calculator",
    category: "General",
    description:
      "Compound Annual Growth Rate — the smoothed yearly return between a starting and ending value.",
    fields: [
      { name: "begin", label: "Initial value", type: "currency", default: 100000 },
      { name: "end", label: "Final value", type: "currency", default: 200000 },
      { name: "years", label: "Period", type: "number", default: 5, suffix: "years" },
    ],
    compute: ({ begin, end, years }) => {
      const cagr = years > 0 && begin > 0 ? (Math.pow(end / begin, 1 / years) - 1) * 100 : 0;
      const totalGrowth = begin > 0 ? ((end - begin) / begin) * 100 : 0;
      return [
        { label: "CAGR", value: pct(cagr), highlight: true, tone: cagr >= 0 ? "positive" : "negative" },
        { label: "Total growth", value: pct(totalGrowth) },
        { label: "Absolute gain", value: formatPKR(end - begin) },
      ];
    },
  },
  {
    slug: "sip",
    title: "SIP Calculator",
    category: "General",
    description:
      "Estimate the future value of a Systematic Investment Plan with regular monthly contributions.",
    fields: [
      { name: "monthly", label: "Monthly investment", type: "currency", default: 25000 },
      { name: "years", label: "Period", type: "number", default: 10, suffix: "years" },
      { name: "rate", label: "Expected annual return", type: "percent", default: 12 },
    ],
    compute: ({ monthly, years, rate }) => {
      const n = years * 12;
      const r = rate / 100 / 12;
      const fv = r === 0 ? monthly * n : monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      const invested = monthly * n;
      return [
        { label: "Future value", value: formatPKR(fv), highlight: true, tone: "positive" },
        { label: "Total invested", value: formatPKR(invested) },
        { label: "Estimated returns", value: formatPKR(fv - invested), tone: "positive" },
      ];
    },
  },
  {
    slug: "compounding",
    title: "Compound Interest Calculator",
    category: "General",
    description: "Grow a lump sum with interest compounding at your chosen frequency.",
    fields: [
      { name: "principal", label: "Principal", type: "currency", default: 100000 },
      { name: "rate", label: "Annual interest rate", type: "percent", default: 10 },
      { name: "years", label: "Period", type: "number", default: 5, suffix: "years" },
      {
        name: "freq",
        label: "Compounding frequency",
        type: "select",
        default: 1,
        options: [
          { label: "Annually", value: 1 },
          { label: "Semi-annually", value: 2 },
          { label: "Quarterly", value: 4 },
          { label: "Monthly", value: 12 },
          { label: "Daily", value: 365 },
        ],
      },
    ],
    compute: ({ principal, rate, years, freq }) => {
      const a = principal * Math.pow(1 + rate / 100 / freq, freq * years);
      return [
        { label: "Maturity value", value: formatPKR(a), highlight: true, tone: "positive" },
        { label: "Interest earned", value: formatPKR(a - principal), tone: "positive" },
      ];
    },
  },
  {
    slug: "inflation",
    title: "Inflation Calculator",
    category: "Economy",
    description: "See how inflation erodes purchasing power over time.",
    fields: [
      { name: "amount", label: "Amount today", type: "currency", default: 100000 },
      { name: "rate", label: "Inflation rate", type: "percent", default: 8 },
      { name: "years", label: "Period", type: "number", default: 10, suffix: "years" },
    ],
    compute: ({ amount, rate, years }) => {
      const futureCost = amount * Math.pow(1 + rate / 100, years);
      const power = amount / Math.pow(1 + rate / 100, years);
      return [
        { label: "Future cost of today's basket", value: formatPKR(futureCost), highlight: true, tone: "negative" },
        { label: "Today's amount, future value", value: formatPKR(power) },
        { label: "Purchasing power lost", value: formatPKR(amount - power), tone: "negative" },
      ];
    },
  },
  {
    slug: "real-return",
    title: "Real Return Calculator",
    category: "Economy",
    description: "Inflation-adjusted (real) return from a nominal return.",
    fields: [
      { name: "nominal", label: "Nominal return", type: "percent", default: 12 },
      { name: "inflation", label: "Inflation rate", type: "percent", default: 8 },
    ],
    compute: ({ nominal, inflation }) => {
      const real = ((1 + nominal / 100) / (1 + inflation / 100) - 1) * 100;
      return [
        { label: "Real return", value: pct(real), highlight: true, tone: real >= 0 ? "positive" : "negative" },
        { label: "Inflation drag", value: pct(nominal - real) },
      ];
    },
  },
  {
    slug: "depreciation",
    title: "Depreciation Calculator",
    category: "General",
    description: "Straight-line depreciation of an asset over its useful life.",
    fields: [
      { name: "cost", label: "Asset cost", type: "currency", default: 1000000 },
      { name: "salvage", label: "Salvage value", type: "currency", default: 100000 },
      { name: "life", label: "Useful life", type: "number", default: 5, suffix: "years" },
    ],
    compute: ({ cost, salvage, life }) => {
      const annual = life > 0 ? (cost - salvage) / life : 0;
      return [
        { label: "Annual depreciation", value: formatPKR(annual), highlight: true },
        { label: "Total depreciation", value: formatPKR(cost - salvage) },
        { label: "Monthly depreciation", value: formatPKR(annual / 12) },
      ];
    },
  },
  {
    slug: "x-rate",
    title: "Currency Exchange (X-Rate)",
    category: "General",
    description: "Convert between currencies using indicative PKR rates.",
    fields: [
      { name: "amount", label: "Amount", type: "number", default: 1000 },
      {
        name: "from",
        label: "From",
        type: "select",
        default: 278.45,
        options: [
          { label: "USD", value: 278.45 },
          { label: "EUR", value: 302.1 },
          { label: "GBP", value: 354.8 },
          { label: "SAR", value: 74.25 },
          { label: "AED", value: 75.8 },
          { label: "PKR", value: 1 },
        ],
      },
      {
        name: "to",
        label: "To",
        type: "select",
        default: 1,
        options: [
          { label: "PKR", value: 1 },
          { label: "USD", value: 278.45 },
          { label: "EUR", value: 302.1 },
          { label: "GBP", value: 354.8 },
          { label: "SAR", value: 74.25 },
          { label: "AED", value: 75.8 },
        ],
      },
    ],
    compute: ({ amount, from, to }) => {
      const inPkr = amount * from;
      const converted = to > 0 ? inPkr / to : 0;
      return [
        { label: "Converted amount", value: formatNumber(converted, 2), highlight: true },
        { label: "Value in PKR", value: formatPKR(inPkr) },
        { label: "Exchange rate", value: `${formatNumber(from / to, 4)}` },
      ];
    },
    note: "Rates are indicative placeholders, not live market rates.",
  },
  {
    slug: "deduction",
    title: "Deduction Calculator",
    category: "General",
    description: "Compute a withholding/tax deduction and the net amount.",
    fields: [
      { name: "amount", label: "Gross amount", type: "currency", default: 100000 },
      { name: "rate", label: "Deduction rate", type: "percent", default: 15 },
    ],
    compute: ({ amount, rate }) => {
      const deduction = (amount * rate) / 100;
      return [
        { label: "Deduction", value: formatPKR(deduction), tone: "negative" },
        { label: "Net amount", value: formatPKR(amount - deduction), highlight: true },
      ];
    },
  },
  {
    slug: "zakat",
    title: "Zakat Calculator",
    category: "General",
    description: "Zakat is 2.5% of net zakatable wealth held for one lunar year.",
    fields: [
      { name: "cash", label: "Cash & bank", type: "currency", default: 500000 },
      { name: "gold", label: "Gold & silver value", type: "currency", default: 300000 },
      { name: "investments", label: "Investments", type: "currency", default: 1000000 },
      { name: "liabilities", label: "Liabilities owed", type: "currency", default: 200000 },
    ],
    compute: ({ cash, gold, investments, liabilities }) => {
      const net = Math.max(0, cash + gold + investments - liabilities);
      return [
        { label: "Zakatable wealth", value: formatPKR(net) },
        { label: "Zakat due (2.5%)", value: formatPKR(net * 0.025), highlight: true },
      ];
    },
  },
  {
    slug: "salary-tax",
    title: "Salary Tax Calculator",
    category: "General",
    description: "Estimated income tax on salary using Pakistan's salaried slabs.",
    fields: [{ name: "monthly", label: "Monthly salary", type: "currency", default: 200000 }],
    compute: ({ monthly }) => {
      const annual = monthly * 12;
      let tax = 0;
      if (annual <= 600000) tax = 0;
      else if (annual <= 1200000) tax = (annual - 600000) * 0.05;
      else if (annual <= 2200000) tax = 30000 + (annual - 1200000) * 0.15;
      else if (annual <= 3200000) tax = 180000 + (annual - 2200000) * 0.25;
      else if (annual <= 4100000) tax = 430000 + (annual - 3200000) * 0.3;
      else tax = 700000 + (annual - 4100000) * 0.35;
      const eff = annual > 0 ? (tax / annual) * 100 : 0;
      return [
        { label: "Annual tax", value: formatPKR(tax), tone: "negative" },
        { label: "Monthly tax", value: formatPKR(tax / 12), tone: "negative" },
        { label: "Annual take-home", value: formatPKR(annual - tax), highlight: true },
        { label: "Monthly take-home", value: formatPKR((annual - tax) / 12) },
        { label: "Effective tax rate", value: pct(eff) },
      ];
    },
    note: "Indicative slabs for illustration; verify against current FBR rates.",
  },
  {
    slug: "apna-ghar",
    title: "Apna Ghar (Home Affordability)",
    category: "General",
    description: "How much home you can afford based on income and a mortgage.",
    fields: [
      { name: "income", label: "Monthly income", type: "currency", default: 250000 },
      { name: "emis", label: "Existing monthly EMIs", type: "currency", default: 0 },
      { name: "down", label: "Down payment", type: "currency", default: 2000000 },
      { name: "rate", label: "Financing rate", type: "percent", default: 20 },
      { name: "tenure", label: "Tenure", type: "number", default: 20, suffix: "years" },
    ],
    compute: ({ income, emis, down, rate, tenure }) => {
      const maxEmi = Math.max(0, income * 0.4 - emis);
      const r = rate / 100 / 12;
      const n = tenure * 12;
      const loan = r === 0 ? maxEmi * n : (maxEmi * (1 - Math.pow(1 + r, -n))) / r;
      return [
        { label: "Max monthly installment", value: formatPKR(maxEmi) },
        { label: "Eligible loan", value: formatPKR(loan) },
        { label: "Affordable home price", value: formatPKR(loan + down), highlight: true, tone: "positive" },
      ];
    },
  },

  // ----------------------------------------------------------------- Stocks
  {
    slug: "roi",
    title: "ROI Calculator",
    category: "Stocks",
    description: "Return on investment, total and annualised.",
    fields: [
      { name: "invested", label: "Amount invested", type: "currency", default: 100000 },
      { name: "final", label: "Final value", type: "currency", default: 130000 },
      { name: "years", label: "Holding period", type: "number", default: 1, suffix: "years" },
    ],
    compute: ({ invested, final, years }) => {
      const roi = invested > 0 ? ((final - invested) / invested) * 100 : 0;
      const ann = years > 0 && invested > 0 ? (Math.pow(final / invested, 1 / years) - 1) * 100 : roi;
      return [
        { label: "Net profit", value: formatPKR(final - invested), tone: final >= invested ? "positive" : "negative" },
        { label: "ROI", value: pct(roi), highlight: true, tone: roi >= 0 ? "positive" : "negative" },
        { label: "Annualised ROI", value: pct(ann) },
      ];
    },
  },
  {
    slug: "dcf-calculator",
    title: "DCF Calculator",
    category: "Stocks",
    description: "Discounted cash flow intrinsic value with a terminal value.",
    fields: [
      { name: "fcf", label: "Current free cash flow", type: "currency", default: 1000000 },
      { name: "growth", label: "FCF growth rate", type: "percent", default: 10 },
      { name: "discount", label: "Discount rate", type: "percent", default: 15 },
      { name: "years", label: "Projection years", type: "number", default: 5 },
      { name: "terminal", label: "Terminal growth", type: "percent", default: 3 },
      { name: "shares", label: "Shares outstanding", type: "number", default: 1000000 },
    ],
    compute: ({ fcf, growth, discount, years, terminal, shares }) => {
      const g = growth / 100;
      const d = discount / 100;
      const tg = terminal / 100;
      let pv = 0;
      let last = fcf;
      for (let i = 1; i <= years; i++) {
        last = fcf * Math.pow(1 + g, i);
        pv += last / Math.pow(1 + d, i);
      }
      const terminalVal = d > tg ? (last * (1 + tg)) / (d - tg) : 0;
      const pvTerminal = terminalVal / Math.pow(1 + d, years);
      const ev = pv + pvTerminal;
      return [
        { label: "PV of cash flows", value: formatPKR(pv) },
        { label: "Terminal value (PV)", value: formatPKR(pvTerminal) },
        { label: "Intrinsic value", value: formatPKR(ev), highlight: true },
        { label: "Value per share", value: formatPKR(shares > 0 ? ev / shares : 0), tone: "positive" },
      ];
    },
  },
  {
    slug: "projected-fcf-calculator",
    title: "Projected FCF Calculator",
    category: "Stocks",
    description: "Project free cash flow forward at a constant growth rate.",
    fields: [
      { name: "fcf", label: "Current FCF", type: "currency", default: 1000000 },
      { name: "growth", label: "Growth rate", type: "percent", default: 12 },
      { name: "years", label: "Years", type: "number", default: 5 },
    ],
    compute: ({ fcf, growth, years }) => {
      const g = growth / 100;
      let cumulative = 0;
      let last = fcf;
      for (let i = 1; i <= years; i++) {
        last = fcf * Math.pow(1 + g, i);
        cumulative += last;
      }
      return [
        { label: `Year ${years} FCF`, value: formatPKR(last), highlight: true },
        { label: "Cumulative projected FCF", value: formatPKR(cumulative), tone: "positive" },
      ];
    },
  },
  {
    slug: "peter-lynch-value",
    title: "Peter Lynch Fair Value",
    category: "Stocks",
    description: "Fair value where a fair P/E equals growth rate plus dividend yield.",
    fields: [
      { name: "eps", label: "EPS", type: "number", default: 10 },
      { name: "growth", label: "Earnings growth", type: "percent", default: 15 },
      { name: "dividend", label: "Dividend yield", type: "percent", default: 4 },
      { name: "price", label: "Current price", type: "currency", default: 120 },
    ],
    compute: ({ eps, growth, dividend, price }) => {
      const fairPE = growth + dividend;
      const fair = fairPE * eps;
      const upside = price > 0 ? ((fair - price) / price) * 100 : 0;
      return [
        { label: "Fair P/E", value: formatNumber(fairPE, 1) },
        { label: "Fair value / share", value: formatPKR(fair), highlight: true },
        { label: "Upside vs price", value: pct(upside, true), tone: upside >= 0 ? "positive" : "negative" },
        { label: "Verdict", value: upside >= 0 ? "Undervalued" : "Overvalued" },
      ];
    },
  },

  // ------------------------------------------------------------------ Forex
  {
    slug: "pivot-point",
    title: "Pivot Point Calculator",
    category: "Forex",
    description: "Classic floor-trader pivot, support and resistance levels.",
    fields: [
      { name: "high", label: "High", type: "number", default: 110 },
      { name: "low", label: "Low", type: "number", default: 95 },
      { name: "close", label: "Close", type: "number", default: 105 },
    ],
    compute: ({ high, low, close }) => {
      const p = (high + low + close) / 3;
      const r1 = 2 * p - low;
      const s1 = 2 * p - high;
      const r2 = p + (high - low);
      const s2 = p - (high - low);
      const r3 = high + 2 * (p - low);
      const s3 = low - 2 * (high - p);
      const f = (n: number) => formatNumber(n, 2);
      return [
        { label: "Pivot (P)", value: f(p), highlight: true },
        { label: "Resistance R1 / R2 / R3", value: `${f(r1)} · ${f(r2)} · ${f(r3)}`, tone: "positive" },
        { label: "Support S1 / S2 / S3", value: `${f(s1)} · ${f(s2)} · ${f(s3)}`, tone: "negative" },
      ];
    },
  },
  {
    slug: "position-size-pip",
    title: "Position Size (Pip)",
    category: "Forex",
    description: "Lot size from account risk and a stop-loss measured in pips.",
    fields: [
      { name: "balance", label: "Account balance", type: "currency", default: 1000000 },
      { name: "risk", label: "Risk per trade", type: "percent", default: 2 },
      { name: "stopPips", label: "Stop loss", type: "number", default: 50, suffix: "pips" },
      { name: "pipValue", label: "Pip value per lot", type: "number", default: 10 },
    ],
    compute: ({ balance, risk, stopPips, pipValue }) => {
      const riskAmount = (balance * risk) / 100;
      const lots = stopPips * pipValue > 0 ? riskAmount / (stopPips * pipValue) : 0;
      return [
        { label: "Risk amount", value: formatPKR(riskAmount), tone: "negative" },
        { label: "Lot size", value: formatNumber(lots, 2), highlight: true },
        { label: "Units", value: formatNumber(lots * 100000, 0) },
      ];
    },
  },
  {
    slug: "position-size-price",
    title: "Position Size (Price)",
    category: "Forex",
    description: "Share/contract size from risk and a price-based stop loss.",
    fields: [
      { name: "balance", label: "Account balance", type: "currency", default: 1000000 },
      { name: "risk", label: "Risk per trade", type: "percent", default: 2 },
      { name: "entry", label: "Entry price", type: "number", default: 100 },
      { name: "stop", label: "Stop-loss price", type: "number", default: 95 },
    ],
    compute: ({ balance, risk, entry, stop }) => {
      const riskAmount = (balance * risk) / 100;
      const perUnit = Math.abs(entry - stop);
      const units = perUnit > 0 ? riskAmount / perUnit : 0;
      return [
        { label: "Risk amount", value: formatPKR(riskAmount), tone: "negative" },
        { label: "Risk per unit", value: formatNumber(perUnit, 2) },
        { label: "Position size (units)", value: formatNumber(units, 0), highlight: true },
        { label: "Position value", value: formatPKR(units * entry) },
      ];
    },
  },
  {
    slug: "position-size-psx",
    title: "Position Size (PSX)",
    category: "Forex",
    description: "Shares to buy on PSX from your capital, risk % and stop loss.",
    fields: [
      { name: "capital", label: "Capital", type: "currency", default: 1000000 },
      { name: "risk", label: "Risk per trade", type: "percent", default: 1 },
      { name: "entry", label: "Entry price", type: "number", default: 100 },
      { name: "stop", label: "Stop-loss price", type: "number", default: 92 },
    ],
    compute: ({ capital, risk, entry, stop }) => {
      const riskAmount = (capital * risk) / 100;
      const perShare = Math.abs(entry - stop);
      const shares = perShare > 0 ? Math.floor(riskAmount / perShare) : 0;
      const value = shares * entry;
      return [
        { label: "Risk amount", value: formatPKR(riskAmount), tone: "negative" },
        { label: "Shares", value: formatNumber(shares, 0), highlight: true },
        { label: "Position value", value: formatPKR(value) },
        { label: "% of capital", value: pct(capital > 0 ? (value / capital) * 100 : 0) },
      ];
    },
  },
  {
    slug: "profit",
    title: "Profit Calculator",
    category: "Forex",
    description: "Net profit/loss on a trade after fees.",
    fields: [
      { name: "entry", label: "Entry price", type: "number", default: 100 },
      { name: "exit", label: "Exit price", type: "number", default: 110 },
      { name: "qty", label: "Quantity", type: "number", default: 1000 },
      { name: "fees", label: "Fees (round-trip)", type: "percent", default: 0.15 },
    ],
    compute: ({ entry, exit, qty, fees }) => {
      const gross = (exit - entry) * qty;
      const fee = ((entry + exit) * qty * fees) / 100;
      const net = gross - fee;
      const roi = entry * qty > 0 ? (net / (entry * qty)) * 100 : 0;
      return [
        { label: "Gross P/L", value: formatPKR(gross), tone: gross >= 0 ? "positive" : "negative" },
        { label: "Fees", value: formatPKR(fee), tone: "negative" },
        { label: "Net P/L", value: formatPKR(net), highlight: true, tone: net >= 0 ? "positive" : "negative" },
        { label: "Return", value: pct(roi, true) },
      ];
    },
  },
  {
    slug: "margin",
    title: "Margin Calculator",
    category: "Forex",
    description: "Required margin for a leveraged position.",
    fields: [
      { name: "notional", label: "Position size (notional)", type: "currency", default: 1000000 },
      { name: "leverage", label: "Leverage (x)", type: "number", default: 10 },
    ],
    compute: ({ notional, leverage }) => {
      const margin = leverage > 0 ? notional / leverage : 0;
      return [
        { label: "Required margin", value: formatPKR(margin), highlight: true },
        { label: "Margin requirement", value: pct(leverage > 0 ? 100 / leverage : 0) },
      ];
    },
  },
  {
    slug: "drawdown",
    title: "Drawdown Calculator",
    category: "Forex",
    description: "Peak-to-trough drawdown and the gain needed to recover.",
    fields: [
      { name: "peak", label: "Peak value", type: "currency", default: 1000000 },
      { name: "trough", label: "Trough value", type: "currency", default: 750000 },
    ],
    compute: ({ peak, trough }) => {
      const dd = peak > 0 ? ((peak - trough) / peak) * 100 : 0;
      const recover = trough > 0 ? (peak / trough - 1) * 100 : 0;
      return [
        { label: "Drawdown", value: pct(dd), highlight: true, tone: "negative" },
        { label: "Loss amount", value: formatPKR(peak - trough), tone: "negative" },
        { label: "Gain needed to recover", value: pct(recover), tone: "positive" },
      ];
    },
  },
  {
    slug: "rebate",
    title: "Rebate Calculator",
    category: "Forex",
    description: "Total cashback/rebate from traded volume.",
    fields: [
      { name: "lots", label: "Lots traded", type: "number", default: 100 },
      { name: "perLot", label: "Rebate per lot", type: "currency", default: 500 },
    ],
    compute: ({ lots, perLot }) => [
      { label: "Total rebate", value: formatPKR(lots * perLot), highlight: true, tone: "positive" },
    ],
  },
  {
    slug: "leverage",
    title: "Leverage Calculator",
    category: "Forex",
    description: "Effective leverage from your equity and position size.",
    fields: [
      { name: "equity", label: "Account equity", type: "currency", default: 100000 },
      { name: "position", label: "Position size", type: "currency", default: 1000000 },
    ],
    compute: ({ equity, position }) => {
      const lev = equity > 0 ? position / equity : 0;
      return [
        { label: "Leverage", value: `${formatNumber(lev, 1)} : 1`, highlight: true },
        { label: "Margin requirement", value: pct(position > 0 ? (equity / position) * 100 : 0) },
      ];
    },
  },
  {
    slug: "pip-value",
    title: "Pip Value Calculator",
    category: "Forex",
    description: "Value of one pip for a given lot size and exchange rate.",
    fields: [
      { name: "lotSize", label: "Lot size (units)", type: "number", default: 100000 },
      {
        name: "pip",
        label: "Pip decimal",
        type: "select",
        default: 0.0001,
        options: [
          { label: "0.0001 (standard)", value: 0.0001 },
          { label: "0.01 (JPY pairs)", value: 0.01 },
        ],
      },
      { name: "rate", label: "Quote → account rate", type: "number", default: 1, step: 0.0001 },
    ],
    compute: ({ lotSize, pip, rate }) => {
      const quote = pip * lotSize;
      const account = rate > 0 ? quote / rate : quote;
      return [
        { label: "Pip value (quote ccy)", value: formatNumber(quote, 2), highlight: true },
        { label: "Pip value (account ccy)", value: formatNumber(account, 2) },
      ];
    },
  },

  // ----------------------------------------------------------------- Crypto
  {
    slug: "crypto-profit",
    title: "Crypto Profit Calculator",
    category: "Crypto",
    description: "Profit/loss on a crypto trade after fees.",
    fields: [
      { name: "buy", label: "Buy price", type: "number", default: 30000 },
      { name: "sell", label: "Sell price", type: "number", default: 45000 },
      { name: "qty", label: "Quantity", type: "number", default: 0.5, step: 0.0001 },
      { name: "fees", label: "Fees (round-trip)", type: "percent", default: 0.2 },
    ],
    compute: ({ buy, sell, qty, fees }) => {
      const invested = buy * qty;
      const gross = (sell - buy) * qty;
      const fee = ((buy + sell) * qty * fees) / 100;
      const net = gross - fee;
      const roi = invested > 0 ? (net / invested) * 100 : 0;
      return [
        { label: "Invested", value: formatNumber(invested, 2) },
        { label: "Gross P/L", value: formatNumber(gross, 2), tone: gross >= 0 ? "positive" : "negative" },
        { label: "Net P/L", value: formatNumber(net, 2), highlight: true, tone: net >= 0 ? "positive" : "negative" },
        { label: "ROI", value: pct(roi, true) },
      ];
    },
    note: "Amounts are in the quote currency (e.g. USD), not PKR.",
  },
  {
    slug: "crypto-position",
    title: "Crypto Position Size",
    category: "Crypto",
    description: "Position size from capital, risk % and a stop loss.",
    fields: [
      { name: "capital", label: "Capital", type: "number", default: 10000 },
      { name: "risk", label: "Risk per trade", type: "percent", default: 2 },
      { name: "entry", label: "Entry price", type: "number", default: 30000 },
      { name: "stop", label: "Stop-loss price", type: "number", default: 28000 },
    ],
    compute: ({ capital, risk, entry, stop }) => {
      const riskAmount = (capital * risk) / 100;
      const perUnit = Math.abs(entry - stop);
      const units = perUnit > 0 ? riskAmount / perUnit : 0;
      return [
        { label: "Risk amount", value: formatNumber(riskAmount, 2), tone: "negative" },
        { label: "Position size (coins)", value: formatNumber(units, 4), highlight: true },
        { label: "Position value", value: formatNumber(units * entry, 2) },
      ];
    },
  },
];

export const calculatorMap: Record<string, Calculator> = Object.fromEntries(
  calculators.map((c) => [c.slug, c])
);

export const calculatorCategories: CalcCategory[] = [
  "General",
  "Stocks",
  "Forex",
  "Crypto",
  "Economy",
];

export function calculatorsByCategory(category: CalcCategory): Calculator[] {
  return calculators.filter((c) => c.category === category);
}
