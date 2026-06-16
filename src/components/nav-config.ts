// Navigation tree shared by the desktop Navbar, the mobile drawer, and the
// footer. Tools columns are derived from the calculator registry so they can
// never drift from the actual /calculator/[slug] routes.

import { calculatorsByCategory } from "@/lib/calculators";

export interface NavLink {
  label: string;
  href: string;
  badge?: string;
}

export interface MegaColumn {
  title: string;
  links: NavLink[];
}

export interface NavItem {
  label: string;
  href?: string;
  columns?: MegaColumn[];
}

const calcLinks = (category: Parameters<typeof calculatorsByCategory>[0]): NavLink[] =>
  calculatorsByCategory(category).map((c) => ({
    label: c.title.replace(/ Calculator$/, ""),
    href: `/calculator/${c.slug}`,
  }));

export const topNav: NavItem[] = [
  {
    label: "Markets",
    columns: [
      {
        title: "Stocks",
        links: [
          { label: "All Stocks", href: "/stocks" },
          { label: "Stock Screener", href: "/stocks/screener" },
          { label: "Compare Stocks", href: "/stocks/compare" },
          { label: "Sectors", href: "/sectors" },
        ],
      },
      {
        title: "Mutual Funds",
        links: [
          { label: "All Funds", href: "/mutual-funds" },
          { label: "Fund Screener", href: "/mutual-funds/screener" },
          { label: "Compare Funds", href: "/mutual-funds/compare" },
        ],
      },
      {
        title: "Markets",
        links: [
          { label: "Indices & Overview", href: "/markets" },
          { label: "Commodities", href: "/markets" },
          { label: "Forex", href: "/markets" },
          { label: "Crypto", href: "/crypto" },
        ],
      },
      {
        title: "Data",
        links: [
          { label: "Payouts", href: "/payouts" },
          { label: "Economy", href: "/economy" },
        ],
      },
    ],
  },
  {
    label: "Tools",
    columns: [
      { title: "General", links: calcLinks("General") },
      {
        title: "Stocks",
        links: [
          ...calcLinks("Stocks"),
          { label: "Compare Stocks", href: "/stocks/compare" },
          { label: "Stock Screener", href: "/stocks/screener" },
        ],
      },
      { title: "Forex", links: calcLinks("Forex") },
      {
        title: "Crypto & Economy",
        links: [
          ...calcLinks("Crypto"),
          ...calcLinks("Economy"),
          { label: "All Tools →", href: "/tools" },
        ],
      },
    ],
  },
  {
    label: "Explore",
    columns: [
      {
        title: "Learn",
        links: [
          { label: "News", href: "/explore" },
          { label: "Articles", href: "/explore" },
          { label: "Webinars", href: "/webinars" },
          { label: "Trainings", href: "/trainings" },
        ],
      },
      {
        title: "Sarmaya",
        links: [
          { label: "Plans", href: "/plans" },
          { label: "Property", href: "/property" },
          { label: "Portfolio", href: "/portfolio" },
        ],
      },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
];
