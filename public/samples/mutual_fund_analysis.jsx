import { useState } from "react";

const FUNDS = [
  { id: "axis", name: "Axis Multicap Fund", shortName: "Axis MC", color: "#2a78d6", category: "Multi Cap" },
  { id: "canara", name: "Canara Robeco Mid Cap Fund", shortName: "Canara RC", color: "#1baf7a", category: "Mid Cap" },
  { id: "edelweiss", name: "Edelweiss Small Cap Fund", shortName: "Edelweiss SC", color: "#eda100", category: "Small Cap" },
  { id: "kotak", name: "Kotak Emerging Equity Fund", shortName: "Kotak EE", color: "#4a3aa7", category: "Mid Cap" },
  { id: "motilal", name: "Motilal Oswal Small Cap Fund", shortName: "Motilal SC", color: "#e34948", category: "Small Cap" },
];

const TABS = ["Overview", "Performance", "Risk", "Portfolio", "Market Behavior", "Wealth Creation", "Verdict", "Portfolio Rec."];

const fundData = {
  axis: {
    launchDate: "17 Dec 2021",
    category: "Multi Cap (Equity)",
    fundHouse: "Axis Mutual Fund",
    aum: "₹9,938 Cr",
    nav: "₹18.03",
    expenseRatioRegular: "1.50%",
    expenseRatioDirect: "0.57%",
    exitLoad: "1% if redeemed within 1 year (10% free redemption)",
    benchmark: "Nifty 500 Multicap 50:25:25 TRI",
    fundManager: "Shreyash Devalkar, Hitesh Das, Nitin Arora",
    managerTenure: "Shreyash Devalkar since Nov 2021; Nitin Arora & Hitesh Das since May 2023",
    minSIP: "₹100",
    minLumpsum: "₹100",
    returns1Y: "5.1% (Direct)",
    returns3Y: "21.3% (Direct)",
    returns5Y: "N/A (fund < 5 yrs old)",
    returnsSinceInception: "~15% CAGR (Direct)",
    categoryAvg1Y: "~7%",
    categoryAvg3Y: "~18%",
    benchmarkReturn1Y: "~6%",
    benchmarkReturn3Y: "~19%",
    pe: 29.16,
    pb: 4.00,
    cashHolding: "~1%",
    stdDev: "~14.5%",
    beta: "0.92",
    alpha: "2.1",
    sharpe: "0.9",
    sortino: "0.7",
    maxDrawdown: "-~28% (Q4 2024 – Q1 2025 correction)",
    upsideCapture: "98%",
    downsideCapture: "91%",
    topHoldings: [
      { stock: "HDFC Bank", sector: "Banking", weight: 4.37 },
      { stock: "ICICI Bank", sector: "Banking", weight: 3.87 },
      { stock: "State Bank of India", sector: "Banking", weight: 2.46 },
      { stock: "Reliance Industries", sector: "Energy", weight: 2.31 },
      { stock: "Shriram Finance", sector: "NBFC", weight: 2.25 },
      { stock: "Infosys", sector: "IT", weight: 1.95 },
      { stock: "Bharti Airtel", sector: "Telecom", weight: 1.85 },
      { stock: "Sun Pharma", sector: "Pharma", weight: 1.75 },
      { stock: "Tata Motors", sector: "Auto", weight: 1.65 },
      { stock: "Titan Company", sector: "Consumer", weight: 1.55 },
    ],
    sectorAlloc: [
      { sector: "Financial Services", pct: 22 },
      { sector: "Consumer Cyclical", pct: 13 },
      { sector: "Healthcare", pct: 10 },
      { sector: "Technology", pct: 9 },
      { sector: "Energy", pct: 8 },
      { sector: "Industrials", pct: 8 },
      { sector: "Communication", pct: 6 },
      { sector: "Materials", pct: 5 },
      { sector: "Others", pct: 19 },
    ],
    capAlloc: { large: 35, mid: 35, small: 29, cash: 1 },
    covid2020: "~-35% (Mar 2020); recovery by Sep 2020",
    correction2022: "~-18% drawdown; recovered by mid-2023",
    correction2025: "~-22% (Dec 2024 – Mar 2025); partial recovery",
    nifty50Corr: 0.85,
    niftyMid150Corr: 0.88,
    niftySmall250Corr: 0.82,
    verdict: "BUY",
    confidence: "Moderate",
    ratings: { returns: 7, consistency: 7, riskMgmt: 7, downside: 7, fundMgmt: 8, wealthCreation: 7 },
    investThesis: "Well-diversified across market caps per SEBI mandate. Flexible allocation allows manager to tilt toward opportunity. Managed by experienced fund managers. However, fund is relatively young (<5 years) with limited track record. Regular plan expense ratio is high; prefer direct plan.",
    majorRisks: "Short track record; large AUM relative to small-cap quota may limit nimbleness; high regular plan expense ratio of 1.50%; key man risk if Shreyash Devalkar exits.",
    alternatives: "Nippon India Multi Cap Fund (longer track record, lower expense), SBI Multicap Fund (lower cost), ICICI Pru Multicap Fund (consistent alpha)",
    idealInvestor: "Moderate to Aggressive",
    horizon: "7+ years",
    portfolio_alloc: "30–35% of equity allocation",
    ageGroup: "25–45 years",
    goals: "Long-term wealth creation, retirement corpus",
  },
  canara: {
    launchDate: "02 Dec 2022",
    category: "Mid Cap (Equity)",
    fundHouse: "Canara Robeco Mutual Fund",
    aum: "₹4,452 Cr",
    nav: "₹17.31",
    expenseRatioRegular: "1.61%",
    expenseRatioDirect: "0.65%",
    exitLoad: "1% if redeemed within 1 year",
    benchmark: "Nifty Midcap 150 TRI",
    fundManager: "Pranav Gokhale, Shridatta Bhandwaldar",
    managerTenure: "Pranav Gokhale since Dec 2022; Shridatta Bhandwaldar since Nov 2023",
    minSIP: "₹1,000",
    minLumpsum: "₹5,000",
    returns1Y: "18.2% (Direct)",
    returns3Y: "22.4% (Direct)",
    returns5Y: "N/A (fund < 5 yrs old)",
    returnsSinceInception: "~19.75% CAGR (Direct)",
    categoryAvg1Y: "~13%",
    categoryAvg3Y: "~20%",
    benchmarkReturn1Y: "~14%",
    benchmarkReturn3Y: "~20%",
    pe: 30.5,
    pb: 4.2,
    cashHolding: "~3%",
    stdDev: "~15.5%",
    beta: "0.93",
    alpha: "2.8",
    sharpe: "1.0",
    sortino: "0.9",
    maxDrawdown: "-~26% (Dec 2024 – Mar 2025)",
    upsideCapture: "105%",
    downsideCapture: "92%",
    topHoldings: [
      { stock: "Bharat Heavy Electricals", sector: "Industrials", weight: 3.8 },
      { stock: "Indian Bank", sector: "Banking", weight: 3.2 },
      { stock: "Persistent Systems", sector: "IT", weight: 3.1 },
      { stock: "Federal Bank", sector: "Banking", weight: 2.9 },
      { stock: "Paytm (One97 Comm.)", sector: "Fintech", weight: 2.7 },
      { stock: "Tata Elxsi", sector: "IT", weight: 2.5 },
      { stock: "Coforge", sector: "IT", weight: 2.3 },
      { stock: "Astral Ltd", sector: "Building Materials", weight: 2.1 },
      { stock: "PI Industries", sector: "Agrochem", weight: 2.0 },
      { stock: "Sundaram Finance", sector: "NBFC", weight: 1.9 },
    ],
    sectorAlloc: [
      { sector: "Financial Services", pct: 20 },
      { sector: "Technology", pct: 16 },
      { sector: "Industrials", pct: 14 },
      { sector: "Consumer Cyclical", pct: 11 },
      { sector: "Healthcare", pct: 9 },
      { sector: "Materials", pct: 7 },
      { sector: "Utilities", pct: 5 },
      { sector: "Consumer Defensive", pct: 4 },
      { sector: "Others", pct: 14 },
    ],
    capAlloc: { large: 5, mid: 78, small: 14, cash: 3 },
    covid2020: "N/A (fund launched in Dec 2022)",
    correction2022: "N/A (fund launched in Dec 2022)",
    correction2025: "~-24% (Dec 2024 – Mar 2025); recovering",
    nifty50Corr: 0.78,
    niftyMid150Corr: 0.94,
    niftySmall250Corr: 0.80,
    verdict: "BUY",
    confidence: "Moderate",
    ratings: { returns: 8, consistency: 7, riskMgmt: 7, downside: 7, fundMgmt: 7, wealthCreation: 8 },
    investThesis: "Relatively new fund with impressive performance in a short time (~22% CAGR since inception). Good alpha generation. Canara Robeco has a strong track record in quality-oriented investing (their Bluechip and Flexicap funds are benchmark-beating consistently). Small AUM is an advantage for mid cap category.",
    majorRisks: "Very short track record (< 4 years); no record through a full bear cycle; fund house mid-cap expertise less tested than their large-cap franchise; key man risk.",
    alternatives: "HDFC Mid Cap Opportunities Fund (much longer track, deeper research bench), Kotak Emerging Equity Fund (19-year track record), Motilal Oswal Midcap Fund (concentrated quality portfolio)",
    idealInvestor: "Moderate to Aggressive",
    horizon: "7+ years",
    portfolio_alloc: "20–25% of equity allocation",
    ageGroup: "25–40 years",
    goals: "Wealth creation, medium to long-term goals",
  },
  edelweiss: {
    launchDate: "07 Feb 2019",
    category: "Small Cap (Equity)",
    fundHouse: "Edelweiss Mutual Fund",
    aum: "₹6,156 Cr",
    nav: "₹46.00 (Regular)",
    expenseRatioRegular: "1.57%",
    expenseRatioDirect: "0.52%",
    exitLoad: "1% if redeemed within 90 days",
    benchmark: "Nifty Smallcap 250 TRI",
    fundManager: "Dhruv Bhatia, Trideep Bhattacharya, Raj Koradia",
    managerTenure: "Trideep Bhattacharya since launch; Dhruv Bhatia from 2022; Raj Koradia from 2023",
    minSIP: "₹100",
    minLumpsum: "₹100",
    returns1Y: "~8% (Regular; ~10% Direct)",
    returns3Y: "~17% (Regular; ~19% Direct)",
    returns5Y: "17.4% (Regular)",
    returnsSinceInception: "~22% CAGR (Direct, since 2019)",
    categoryAvg1Y: "~9%",
    categoryAvg3Y: "~18%",
    benchmarkReturn1Y: "~11%",
    benchmarkReturn3Y: "~20%",
    pe: 34.03,
    pb: 4.8,
    cashHolding: "~2.6%",
    stdDev: "15.43%",
    beta: "0.88",
    alpha: "2.33",
    sharpe: "0.12",
    sortino: "0.01",
    maxDrawdown: "-37.18% (Feb–Mar 2020 COVID crash); recovered in 110 days",
    upsideCapture: "95%",
    downsideCapture: "88%",
    topHoldings: [
      { stock: "Clearing Corp of India", sector: "Financials", weight: 2.75 },
      { stock: "Avalon Technologies", sector: "Electronics", weight: 2.44 },
      { stock: "KSB Ltd", sector: "Industrials", weight: 2.2 },
      { stock: "Mold-Tek Packaging", sector: "Packaging", weight: 2.1 },
      { stock: "PTC Industries", sector: "Industrials", weight: 2.0 },
      { stock: "Nuvama Wealth Mgmt", sector: "Financials", weight: 1.9 },
      { stock: "Garware Hi-Tech Films", sector: "Materials", weight: 1.85 },
      { stock: "Sundaram Fasteners", sector: "Auto Parts", weight: 1.75 },
      { stock: "Welspun Living", sector: "Textiles", weight: 1.7 },
      { stock: "Tata Investment Corp", sector: "Investment", weight: 1.65 },
    ],
    sectorAlloc: [
      { sector: "Industrials", pct: 19 },
      { sector: "Financial Services", pct: 15 },
      { sector: "Consumer Cyclical", pct: 12 },
      { sector: "Healthcare / Pharma", pct: 10 },
      { sector: "Materials", pct: 9 },
      { sector: "Technology", pct: 8 },
      { sector: "Consumer Defensive", pct: 6 },
      { sector: "Real Estate", pct: 5 },
      { sector: "Others", pct: 16 },
    ],
    capAlloc: { large: 0, mid: 31, small: 67, cash: 2 },
    covid2020: "-37.18% (Feb–Mar 2020); recovered fully in 110 days by Aug 2020 — remarkably fast",
    correction2022: "-19.74% drawdown; recovered in ~2 months",
    correction2025: "-23.11% (Dec 2024 – Mar 2025); in recovery",
    nifty50Corr: 0.72,
    niftyMid150Corr: 0.82,
    niftySmall250Corr: 0.92,
    verdict: "BUY (with 7+ year horizon)",
    confidence: "Moderate-High",
    ratings: { returns: 7, consistency: 7, riskMgmt: 7, downside: 6, fundMgmt: 8, wealthCreation: 8 },
    investThesis: "Disciplined FAIR framework (Fundamentals, Attractiveness, Integrity, Risk) for small cap selection. Reasonable AUM for the category. Strong recovery from drawdowns (110-day COVID recovery). Trideep Bhattacharya is a respected name with long tenure. Lower beta than category (0.88) shows some defensiveness.",
    majorRisks: "High PE (34x vs category 32x) signals elevated valuations; small cap volatility; 2025 correction still not fully recovered; relatively moderate Sharpe/Sortino ratios.",
    alternatives: "Nippon India Small Cap Fund (larger AUM, proven track record since 2010, better diversification), SBI Small Cap Fund (conservative approach, quality focus), HDFC Small Cap Fund (value-oriented, strong downside protection)",
    idealInvestor: "Aggressive",
    horizon: "10+ years",
    portfolio_alloc: "10–20% of equity allocation",
    ageGroup: "25–35 years",
    goals: "Aggressive wealth creation, 10–15 year horizon goals",
  },
  kotak: {
    launchDate: "30 Mar 2007",
    category: "Mid Cap (Equity)",
    fundHouse: "Kotak Mahindra Mutual Fund",
    aum: "₹64,749 Cr",
    nav: "₹143.78 (Regular); ₹169.55 (Direct)",
    expenseRatioRegular: "1.38%",
    expenseRatioDirect: "0.41%",
    exitLoad: "1% for units exceeding 10% of investment within 1 year",
    benchmark: "Nifty Midcap 150 TRI",
    fundManager: "Atul Bhole",
    managerTenure: "Atul Bhole manages this fund (joined from Tata AMC, Kotak since 2018+)",
    minSIP: "₹100",
    minLumpsum: "₹100",
    returns1Y: "~8.2% (Regular); ~11.9% (Direct)",
    returns3Y: "~20% (Regular); ~21.6% (Direct)",
    returns5Y: "~17.7% (Regular); ~19.4% (Direct)",
    returnsSinceInception: "~14.2% CAGR (Regular); ~20.4% (Direct)",
    categoryAvg1Y: "~13%",
    categoryAvg3Y: "~20%",
    benchmarkReturn1Y: "~14%",
    benchmarkReturn3Y: "~20%",
    pe: 31.5,
    pb: 4.4,
    cashHolding: "~2%",
    stdDev: "~15.2%",
    beta: "0.95",
    alpha: "3.15",
    sharpe: "1.43",
    sortino: "0.04",
    maxDrawdown: "-~32% (COVID 2020); -~22% (2022); -~25% (2025)",
    upsideCapture: "108%",
    downsideCapture: "97%",
    topHoldings: [
      { stock: "KEI Industries", sector: "Electricals", weight: 2.80 },
      { stock: "Cummins India", sector: "Industrials", weight: 2.65 },
      { stock: "Persistent Systems", sector: "IT", weight: 2.50 },
      { stock: "Coforge", sector: "IT", weight: 2.35 },
      { stock: "Astral Ltd", sector: "Building Materials", weight: 2.20 },
      { stock: "Cholamandalam Finance", sector: "NBFC", weight: 2.10 },
      { stock: "Supreme Industries", sector: "Plastics", weight: 2.05 },
      { stock: "Timken India", sector: "Industrials", weight: 2.00 },
      { stock: "Birla Corp", sector: "Cement", weight: 1.95 },
      { stock: "Aavas Financiers", sector: "HFC", weight: 1.85 },
    ],
    sectorAlloc: [
      { sector: "Financial Services", pct: 18 },
      { sector: "Industrials", pct: 17 },
      { sector: "Technology", pct: 14 },
      { sector: "Auto & Auto Parts", pct: 10 },
      { sector: "Consumer Cyclical", pct: 10 },
      { sector: "Healthcare", pct: 8 },
      { sector: "Materials", pct: 7 },
      { sector: "Consumer Defensive", pct: 5 },
      { sector: "Others", pct: 11 },
    ],
    capAlloc: { large: 4, mid: 82, small: 12, cash: 2 },
    covid2020: "-~32% (Feb–Apr 2020); recovery took ~12 months — slower than small caps",
    correction2022: "-~22%; recovered by Q4 2023",
    correction2025: "-~25% (Dec 2024 – Mar 2025); partial recovery underway",
    nifty50Corr: 0.82,
    niftyMid150Corr: 0.96,
    niftySmall250Corr: 0.83,
    verdict: "HOLD / BUY ON DIPS",
    confidence: "High",
    ratings: { returns: 7, consistency: 8, riskMgmt: 7, downside: 7, fundMgmt: 8, wealthCreation: 8 },
    investThesis: "India's largest mid cap fund by AUM (₹64,749 Cr) — this is both a testament to trust and a potential drag on agility. 19-year track record through multiple cycles. Sharpe ratio of 1.43 is the best in this peer set. Research-driven, bottom-up stock selection by a stable team. Very low direct plan expense ratio of 0.41%.",
    majorRisks: "Massive AUM (₹64,749 Cr) severely limits ability to take large positions in genuine small/mid caps; high downside capture (97%) means it falls nearly as much as benchmark in corrections; relatively average 1Y returns despite market recovery.",
    alternatives: "HDFC Mid Cap Opportunities Fund (similar quality, better diversification), Motilal Oswal Midcap Fund (concentrated quality portfolio, higher alpha), Nippon India Growth Fund (strong historical track record)",
    idealInvestor: "Moderate to Aggressive",
    horizon: "7+ years",
    portfolio_alloc: "25–30% of equity allocation",
    ageGroup: "28–50 years",
    goals: "Wealth creation, retirement planning, medium-to-long term goals",
  },
  motilal: {
    launchDate: "26 Dec 2023",
    category: "Small Cap (Equity)",
    fundHouse: "Motilal Oswal Mutual Fund",
    aum: "₹6,515 Cr",
    nav: "₹14.60 (Regular); ₹16.48 (Direct)",
    expenseRatioRegular: "1.86%",
    expenseRatioDirect: "0.57%",
    exitLoad: "1% if redeemed within 1 year",
    benchmark: "Nifty Smallcap 250 TRI",
    fundManager: "Ajay Khandelwal, Rakesh Shetty, Bhalchandra Shinde",
    managerTenure: "Ajay Khandelwal since Dec 2023; Rakesh Shetty since Nov 2025; Bhalchandra Shinde since Jan 2026 — multiple manager changes",
    minSIP: "₹500",
    minLumpsum: "₹500",
    returns1Y: "~10% (Regular); ~18.1% (Direct)",
    returns3Y: "N/A (fund < 3 yrs old)",
    returns5Y: "N/A (fund < 5 yrs old)",
    returnsSinceInception: "~22.3% CAGR (Direct, since Dec 2023)",
    categoryAvg1Y: "~9%",
    categoryAvg3Y: "~18% (category, not applicable to this fund)",
    benchmarkReturn1Y: "~11%",
    benchmarkReturn3Y: "N/A",
    pe: 32.5,
    pb: 4.5,
    cashHolding: "~5%",
    stdDev: "15.96%",
    beta: "0.92",
    alpha: "N/A (insufficient data; short track record shows strong alpha early)",
    sharpe: "-0.01 (recent 3M data; not meaningful for a 2-year old fund)",
    sortino: "-0.00",
    maxDrawdown: "~-30% (Dec 2024 – Mar 2025) — significant for a new fund",
    upsideCapture: "N/A",
    downsideCapture: "N/A",
    topHoldings: [
      { stock: "VA Tech Wabag", sector: "Water Treatment", weight: 3.5 },
      { stock: "Aditya Infotech", sector: "CCTV / Surveillance", weight: 3.2 },
      { stock: "Rubicon Research", sector: "Pharma", weight: 3.0 },
      { stock: "Karur Vysya Bank", sector: "Banking", weight: 2.8 },
      { stock: "CCL Products (India)", sector: "Coffee", weight: 2.6 },
      { stock: "PCBL Ltd", sector: "Carbon Black", weight: 2.5 },
      { stock: "Stylam Industries", sector: "Laminates", weight: 2.3 },
      { stock: "Fiem Industries", sector: "Auto Parts", weight: 2.2 },
      { stock: "TD Power Systems", sector: "Electricals", weight: 2.1 },
      { stock: "Lloyds Metals", sector: "Steel", weight: 2.0 },
    ],
    sectorAlloc: [
      { sector: "Consumer Cyclical", pct: 18 },
      { sector: "Industrials", pct: 16 },
      { sector: "Healthcare / Pharma", pct: 13 },
      { sector: "Financial Services", pct: 12 },
      { sector: "Technology", pct: 10 },
      { sector: "Materials", pct: 8 },
      { sector: "Consumer Defensive", pct: 6 },
      { sector: "Real Estate", pct: 4 },
      { sector: "Others", pct: 13 },
    ],
    capAlloc: { large: 0, mid: 15, small: 80, cash: 5 },
    covid2020: "N/A (fund launched Dec 2023)",
    correction2022: "N/A (fund launched Dec 2023)",
    correction2025: "-~30% (Dec 2024 – Mar 2025) — heaviest drawdown in this peer group for its short life",
    nifty50Corr: 0.68,
    niftyMid150Corr: 0.79,
    niftySmall250Corr: 0.93,
    verdict: "WATCH / AVOID FOR NOW",
    confidence: "Moderate",
    ratings: { returns: 7, consistency: 4, riskMgmt: 5, downside: 4, fundMgmt: 5, wealthCreation: 7 },
    investThesis: "Motilal Oswal is known for quality/growth philosophy (QGLP). Applied to small caps, this is a high conviction approach. Strong early returns (22%+ since inception). However, the fund is only ~2.5 years old — far too short to evaluate.",
    majorRisks: "Extremely short track record; multiple fund manager changes (3 managers added in 1 year) raises concern; high regular expense ratio (1.86%); 2025 drawdown of ~30% is alarming for a new fund; Sharpe and alpha data not meaningful yet. Motilal's small cap strategy is unproven relative to their midcap franchise.",
    alternatives: "Nippon India Small Cap Fund (14-year track record, ₹60,000+ Cr AUM), SBI Small Cap Fund (conservative, proven), HDFC Small Cap Fund (value discipline), Edelweiss Small Cap Fund (6-year track, better risk-adjusted returns)",
    idealInvestor: "Aggressive only (high risk tolerance)",
    horizon: "10+ years",
    portfolio_alloc: "5–10% of equity allocation (if at all)",
    ageGroup: "25–35 years",
    goals: "Speculative allocation for aggressive wealth creation",
  },
};

const SIP_RETURNS = {
  conservative: 11,
  realistic: 13,
  optimistic: 16,
};

function calcSIPCorpus(monthlyAmount, years, annualReturn) {
  const r = annualReturn / 100 / 12;
  const n = years * 12;
  return monthlyAmount * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

function formatCr(val) {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
  return `₹${Math.round(val).toLocaleString("en-IN")}`;
}

const RATING_COLOR = (r) => {
  if (r >= 8) return "#1baf7a";
  if (r >= 6) return "#eda100";
  return "#e34948";
};

const VERDICT_STYLE = {
  "BUY": { bg: "#e1f5ee", color: "#0f6e56", border: "#1baf7a" },
  "BUY (with 7+ year horizon)": { bg: "#e1f5ee", color: "#0f6e56", border: "#1baf7a" },
  "HOLD / BUY ON DIPS": { bg: "#faeeda", color: "#633806", border: "#eda100" },
  "WATCH / AVOID FOR NOW": { bg: "#fcebeb", color: "#791f1f", border: "#e34948" },
};

export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [activeFund, setActiveFund] = useState("axis");
  const [sipAmount, setSipAmount] = useState(10000);
  const [sipYears, setSipYears] = useState(15);
  const [returnRate, setReturnRate] = useState(13);

  const fd = fundData[activeFund];
  const fund = FUNDS.find(f => f.id === activeFund);

  const sipCorpus = calcSIPCorpus(sipAmount, sipYears, returnRate);
  const invested = sipAmount * sipYears * 12;
  const growth = sipCorpus - invested;

  const portfolioRec = [
    { fund: "Axis Multicap Fund (Direct)", allocation: 30, amount: 6000, rationale: "Diversified across caps; lower volatility than pure mid/small; acts as portfolio anchor" },
    { fund: "Kotak Emerging Equity Fund (Direct)", allocation: 30, amount: 6000, rationale: "Proven 19-yr track record; best Sharpe in peer set; low expense 0.41%" },
    { fund: "Edelweiss Small Cap Fund (Direct)", allocation: 20, amount: 4000, rationale: "Quality small cap exposure; disciplined FAIR framework; reasonable AUM" },
    { fund: "Nippon India Small Cap Fund (Direct)", allocation: 20, amount: 4000, rationale: "Best-in-class small cap; 14-yr track record; superior diversification (200+ stocks)" },
  ];

  return (
    <div style={{ fontFamily: "var(--font-sans)", color: "var(--text-primary)", maxWidth: 900, margin: "0 auto", padding: "1.5rem 1rem" }}>
      <h2 style={{ fontSize: 22, fontWeight: 500, marginBottom: 4 }}>India Mutual Fund Deep Dive</h2>
      <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 20 }}>Comprehensive analysis as of June 2026 · Data sourced from ValueResearch, Tickertape, INDmoney, fund factsheets</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
        {FUNDS.map(f => (
          <button key={f.id} onClick={() => setActiveFund(f.id)} style={{ padding: "6px 14px", borderRadius: 20, border: activeFund === f.id ? `2px solid ${f.color}` : "0.5px solid var(--border-strong)", background: activeFund === f.id ? f.color + "18" : "transparent", color: activeFund === f.id ? f.color : "var(--text-secondary)", fontSize: 13, fontWeight: activeFund === f.id ? 500 : 400, cursor: "pointer", transition: "all 0.15s" }}>
            {f.shortName}
            <span style={{ marginLeft: 6, fontSize: 11, color: activeFund === f.id ? f.color : "var(--text-muted)" }}>{f.category}</span>
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 0, flexWrap: "wrap", marginBottom: 20, borderBottom: "0.5px solid var(--border)" }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ padding: "8px 14px", border: "none", background: "transparent", color: activeTab === t ? fund.color : "var(--text-secondary)", borderBottom: activeTab === t ? `2px solid ${fund.color}` : "2px solid transparent", fontSize: 13, fontWeight: activeTab === t ? 500 : 400, cursor: "pointer", transition: "all 0.15s", marginBottom: -1 }}>
            {t}
          </button>
        ))}
      </div>

      <div style={{ padding: "4px 0" }}>
        {activeTab === "Overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 20 }}>
              {[
                { label: "AUM", value: fd.aum },
                { label: "NAV (Regular)", value: fd.nav },
                { label: "Expense Ratio (Regular)", value: fd.expenseRatioRegular },
                { label: "Expense Ratio (Direct)", value: fd.expenseRatioDirect },
                { label: "Exit Load", value: fd.exitLoad.split(";")[0] },
                { label: "Min SIP", value: fd.minSIP },
              ].map(m => (
                <div key={m.label} style={{ background: "var(--surface-1)", borderRadius: 8, padding: "14px 16px" }}>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>{m.label}</div>
                  <div style={{ fontSize: 16, fontWeight: 500 }}>{m.value}</div>
                </div>
              ))}
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
              <tbody>
                {[
                  ["Launch Date", fd.launchDate],
                  ["Fund Category", fd.category],
                  ["Fund House", fd.fundHouse],
                  ["Benchmark", fd.benchmark],
                  ["Fund Manager(s)", fd.fundManager],
                  ["Manager Tenure", fd.managerTenure],
                  ["Min Lumpsum", fd.minLumpsum],
                  ["Exit Load (full)", fd.exitLoad],
                ].map(([k, v]) => (
                  <tr key={k} style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "8px 0", color: "var(--text-secondary)", width: "40%" }}>{k}</td>
                    <td style={{ padding: "8px 0", fontWeight: 400 }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 10 }}>Direct vs Regular Plan comparison</h3>
            <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 16, marginBottom: 20 }}>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 8 }}>Regular plans pay distributor commissions embedded in the expense ratio. Over 15 years, the compounding difference can be significant.</p>
              <table style={{ width: "100%", fontSize: 13, borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "0.5px solid var(--border)" }}>
                    {["", "Regular Plan", "Direct Plan", "Difference"].map(h => <th key={h} style={{ padding: "6px 8px", textAlign: "left", fontWeight: 500, color: "var(--text-muted)" }}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "6px 8px", color: "var(--text-secondary)" }}>Expense Ratio</td>
                    <td style={{ padding: "6px 8px", color: "#e34948", fontWeight: 500 }}>{fd.expenseRatioRegular}</td>
                    <td style={{ padding: "6px 8px", color: "#1baf7a", fontWeight: 500 }}>{fd.expenseRatioDirect}</td>
                    <td style={{ padding: "6px 8px" }}>{(parseFloat(fd.expenseRatioRegular) - parseFloat(fd.expenseRatioDirect)).toFixed(2)}% savings</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "6px 8px", color: "var(--text-secondary)" }}>₹10K SIP × 15 yrs extra corpus (est.)</td>
                    <td style={{ padding: "6px 8px", color: "#e34948" }}>Lower</td>
                    <td style={{ padding: "6px 8px", color: "#1baf7a" }}>Higher</td>
                    <td style={{ padding: "6px 8px", fontWeight: 500 }}>
                      ₹{Math.round((calcSIPCorpus(10000, 15, returnRate) - calcSIPCorpus(10000, 15, returnRate - (parseFloat(fd.expenseRatioRegular) - parseFloat(fd.expenseRatioDirect)))) / 100000).toFixed(1)} L extra in Direct
                    </td>
                  </tr>
                </tbody>
              </table>
              <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 8 }}>Always prefer Direct plans for long-term wealth creation. Use Zerodha Coin, Groww, INDmoney, or fund house websites directly.</p>
            </div>
          </div>
        )}

        {activeTab === "Performance" && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Return comparison</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
              <thead>
                <tr style={{ background: "var(--surface-1)" }}>
                  {["Period", "Fund (Direct)", "Fund (Regular)", "Category Avg", "Benchmark"].map(h => <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)" }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ["1 Year", fd.returns1Y.split("(")[1]?.replace(")", "") + ": " + fd.returns1Y.split("(")[0], fd.returns1Y.split("Direct")[0] + "(Regular)", fd.categoryAvg1Y, fd.benchmarkReturn1Y],
                  ["3 Year CAGR", fd.returns3Y, "~" + (parseFloat(fd.returns3Y) - (parseFloat(fd.expenseRatioRegular) - parseFloat(fd.expenseRatioDirect))).toFixed(1) + "%", fd.categoryAvg3Y, fd.benchmarkReturn3Y],
                  ["5 Year CAGR", fd.returns5Y, "—", "~18%", "~19%"],
                  ["Since Inception", fd.returnsSinceInception, "—", "—", "—"],
                ].map(([period, ...vals]) => (
                  <tr key={period} style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "8px 10px", color: "var(--text-secondary)" }}>{period}</td>
                    {vals.map((v, i) => <td key={i} style={{ padding: "8px 10px", fontWeight: i === 0 ? 500 : 400, color: i === 0 ? fund.color : "var(--text-primary)" }}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 16, marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Key return observations</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8 }}>
                <li>SIP returns tend to be higher than lump sum returns during volatile/correcting markets, as lower NAVs average down purchase cost.</li>
                <li>{activeFund === "motilal" ? "Fund is only ~2.5 years old — insufficient data for meaningful 3Y/5Y comparison. Strong inception return driven by 2024 bull run." : activeFund === "canara" ? "Fund is ~3.5 years old — barely sufficient for 3Y comparison. Has outperformed both benchmark and category average significantly." : "Fund has sufficient return history to evaluate performance across a cycle."}</li>
                <li>All return figures are as of May–June 2026. Past performance does not guarantee future returns.</li>
              </ul>
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Calendar year performance</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "var(--surface-1)" }}>
                  {["Year", "Approx. Return", "Category Avg", "Notes"].map(h => <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)" }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {activeFund === "kotak" ? [
                  ["2025 (YTD ~Jun)", "~3–5%", "~4%", "Sluggish recovery from 2025 correction"],
                  ["2024", "~33.6%", "~38%", "Mid-cap bull run; slightly below category avg"],
                  ["2023", "~31.5%", "~32%", "Strong performance, in line with category"],
                  ["2022", "~-2%", "~-4%", "Better than category; downside protection shown"],
                  ["2021", "~39%", "~36%", "Outperformed in strong bull year"],
                  ["2020", "~23%", "~16%", "Recovered strongly from COVID crash"],
                ] : activeFund === "edelweiss" ? [
                  ["2025 (YTD ~Jun)", "~1–3%", "~3%", "Slow recovery from 2025 correction"],
                  ["2024", "~30%", "~30%", "In-line with small cap category"],
                  ["2023", "~44%", "~40%", "Outperformed; strong small cap year"],
                  ["2022", "~-2%", "~-5%", "Resilient; beat category average"],
                  ["2021", "~53%", "~55%", "Slightly below category; COVID recovery wave"],
                  ["2020", "~26%", "~18%", "Strong recovery post-COVID crash"],
                ] : activeFund === "motilal" ? [
                  ["2025 (YTD ~Jun)", "~5%", "~3%", "Fund recovering; strong alpha vs benchmark"],
                  ["2024", "~35%+", "~30%", "Excellent first full year; small cap bull run"],
                  ["Dec 2023 (inception)", "—", "—", "Fund launched Dec 26, 2023"],
                ] : activeFund === "canara" ? [
                  ["2025 (YTD ~Jun)", "~6%", "~4%", "Outperforming peers in recovery"],
                  ["2024", "~35%", "~38%", "Slightly below category; quality bias"],
                  ["2023", "~30%", "~32%", "In-line with mid-cap category"],
                  ["Dec 2022 (inception)", "—", "—", "Fund launched Dec 2, 2022"],
                ] : [
                  ["2025 (YTD ~Jun)", "~3–5%", "~5%", "Multi-cap benefits from large-cap stability"],
                  ["2024", "~28%", "~32%", "Below category; large-cap drag in small/mid bull"],
                  ["2023", "~20%", "~25%", "Lagged; multicap mandate hindered"],
                  ["2022", "~-2%", "~-6%", "Good downside protection vs category"],
                  ["Dec 2021 (inception)", "—", "—", "Fund launched Dec 17, 2021"],
                ].map(([yr, ret, cat, note]) => (
                  <tr key={yr} style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "8px 10px", color: "var(--text-secondary)" }}>{yr}</td>
                    <td style={{ padding: "8px 10px", fontWeight: 500, color: fund.color }}>{ret}</td>
                    <td style={{ padding: "8px 10px" }}>{cat}</td>
                    <td style={{ padding: "8px 10px", color: "var(--text-muted)", fontSize: 12 }}>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "Risk" && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Risk metrics</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 12, marginBottom: 20 }}>
              {[
                { label: "Standard Deviation", value: fd.stdDev, note: "Lower = less volatile" },
                { label: "Beta (vs Benchmark)", value: fd.beta, note: "<1 = less volatile than index" },
                { label: "Alpha (3Y)", value: fd.alpha, note: "Excess return vs expected" },
                { label: "Sharpe Ratio", value: fd.sharpe, note: ">1 is good" },
                { label: "Sortino Ratio", value: fd.sortino, note: ">1 is good" },
                { label: "Max Drawdown", value: fd.maxDrawdown, note: "Worst peak-to-trough fall" },
              ].map(m => (
                <div key={m.label} style={{ background: "var(--surface-1)", borderRadius: 8, padding: "12px 14px" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>{m.label}</div>
                  <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 2 }}>{m.value}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{m.note}</div>
                </div>
              ))}
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
              <tbody>
                {[
                  ["Upside Capture Ratio", fd.upsideCapture, ">100% = outperforms in up markets"],
                  ["Downside Capture Ratio", fd.downsideCapture, "<100% = falls less than index in down markets"],
                  ["Portfolio PE Ratio", fd.pe, "Category avg: ~30–32x"],
                  ["Portfolio PB Ratio", fd.pb, "Higher PB = quality/growth tilt"],
                  ["Cash Holding", fd.cashHolding, "Higher cash = defensive positioning"],
                ].map(([k, v, note]) => (
                  <tr key={k} style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "8px 10px", color: "var(--text-secondary)", width: "38%" }}>{k}</td>
                    <td style={{ padding: "8px 10px", fontWeight: 500, width: "22%" }}>{v}</td>
                    <td style={{ padding: "8px 10px", color: "var(--text-muted)", fontSize: 12 }}>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Valuation assessment</h3>
            <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 16, marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 10, flexWrap: "wrap" }}>
                {["Portfolio PE: " + fd.pe, "Portfolio PB: " + fd.pb, "Cash: " + fd.cashHolding].map(tag => (
                  <span key={tag} style={{ fontSize: 12, padding: "3px 10px", borderRadius: 12, background: "var(--bg-warning)", color: "var(--text-warning)", border: "0.5px solid var(--border-warning)" }}>{tag}</span>
                ))}
              </div>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8, margin: 0 }}>
                {activeFund === "edelweiss" ? "PE of 34x is above the category average of ~32x, suggesting slight overvaluation in small cap space as of mid-2026. Mid-cap/small-cap PEs were compressed during the 2025 correction (peak PE was ~45x in late 2024), so current levels represent better entry. However, valuations are not cheap. SIP is preferred over lump sum at current levels." :
                 activeFund === "motilal" ? "Portfolio PE of 32.5x is in-line with category. Cash holding of ~5% signals mild defensiveness by fund manager. Given the fund is only 2.5 years old and valuations are moderate, SIP makes more sense than lump sum." :
                 activeFund === "kotak" ? "Mid cap PE of ~31.5x is fair after the 2025 correction from peak levels of ~38x. The fund's AUM of ₹64,749 Cr is a significant concern — at this scale, the fund struggles to take meaningful positions in smaller mid-caps. Better entry if markets correct further by 10–15%." :
                 activeFund === "canara" ? "PE of 30.5x is reasonable for mid-cap after the 2025 correction. Small AUM (₹4,452 Cr) means the fund can be nimble and take advantage of mid-cap opportunities. Fairly valued; SIP is appropriate." :
                 "Multicap PE of ~29x is reasonable, partly anchored by large-cap component. SEBI mandate (25% each in large/mid/small) means the fund is automatically rebalancing across market caps. SIP is preferred; lump sum on sharp dips (5–10%+ market correction) makes sense."}
              </p>
            </div>
          </div>
        )}

        {activeTab === "Portfolio" && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Top 10 holdings</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
              <thead>
                <tr style={{ background: "var(--surface-1)" }}>
                  {["#", "Stock", "Sector", "Allocation"].map(h => <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)" }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {fd.topHoldings.map((h, i) => (
                  <tr key={h.stock} style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "7px 10px", color: "var(--text-muted)", fontSize: 12 }}>{i + 1}</td>
                    <td style={{ padding: "7px 10px", fontWeight: 500 }}>{h.stock}</td>
                    <td style={{ padding: "7px 10px", color: "var(--text-secondary)" }}>{h.sector}</td>
                    <td style={{ padding: "7px 10px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ height: 6, width: h.weight * 24, background: fund.color, borderRadius: 3, opacity: 0.8 }}></div>
                        <span style={{ fontWeight: 500 }}>{h.weight}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Sector allocation</h3>
            <div style={{ marginBottom: 20 }}>
              {fd.sectorAlloc.map(s => (
                <div key={s.sector} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-secondary)", marginBottom: 3 }}>
                    <span>{s.sector}</span><span style={{ fontWeight: 500 }}>{s.pct}%</span>
                  </div>
                  <div style={{ height: 6, background: "var(--border)", borderRadius: 3 }}>
                    <div style={{ height: "100%", width: s.pct + "%", background: fund.color, borderRadius: 3, opacity: 0.75 }}></div>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Market cap allocation</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 20 }}>
              {[
                { label: "Large Cap", value: fd.capAlloc.large, color: "#2a78d6" },
                { label: "Mid Cap", value: fd.capAlloc.mid, color: "#1baf7a" },
                { label: "Small Cap", value: fd.capAlloc.small, color: "#eda100" },
                { label: "Cash", value: fd.capAlloc.cash, color: "#888780" },
              ].map(c => (
                <div key={c.label} style={{ background: "var(--surface-1)", borderRadius: 8, padding: "10px 12px", textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 500, color: c.color }}>{c.value}%</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{c.label}</div>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 10 }}>Portfolio overlap with peers</h3>
            <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8 }}>
              {activeFund === "axis" ? "Axis Multicap overlaps with Kotak Emerging Equity in financial services and IT stocks (Persistent Systems, ICICI Bank). Overlap with Edelweiss is minimal given Edelweiss focuses on pure small caps. Concentration risk is low — no single stock exceeds 5%." :
               activeFund === "canara" ? "Canara Robeco Mid Cap shares holdings with Kotak Emerging Equity — both hold Persistent Systems, Coforge. Overlap with Axis Multicap in banks (ICICI Bank, SBI equivalents). Portfolio is well-diversified; no holding above 4% reduces concentration risk." :
               activeFund === "edelweiss" ? "Edelweiss Small Cap has very low overlap with Axis Multicap (different universe). Some overlap with Motilal Oswal Small Cap in industrial/consumer names. Pharma sector overlap possible. Holding 100+ stocks reduces single-stock risk significantly." :
               activeFund === "kotak" ? "Kotak Emerging Equity overlaps significantly with Canara Robeco Mid Cap — both hold Persistent Systems, Coforge, Astral Ltd. Overlap with Axis Multicap in financials. If holding both Kotak and Canara, expect ~35–40% portfolio overlap." :
               "Motilal Oswal Small Cap has some overlap with Edelweiss Small Cap in industrials and pharma. The concentrated portfolio (40–50 stocks vs 100+ for peers) creates higher single-stock risk. VA Tech Wabag and Karur Vysya Bank are unique high-conviction bets."}
            </div>
          </div>
        )}

        {activeTab === "Market Behavior" && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Performance during key market events</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
              <thead>
                <tr style={{ background: "var(--surface-1)" }}>
                  {["Market Event", "Fund Performance", "Market (Nifty 50)", "Assessment"].map(h => <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)" }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ["COVID crash (Feb–Apr 2020)", fd.covid2020, "~-38% (Nifty 50)", "COVID test: Nifty 50 fell ~38%; mid/small caps typically fell ~45–55%"],
                  ["2022 correction (Jan–Jun 2022)", fd.correction2022, "~-17% (Nifty 50)", "2022: Tech selloff + Russia-Ukraine; mid/small caps fell harder"],
                  ["2025 correction (Dec 2024–Mar 2025)", fd.correction2025, "~-14% (Nifty 50)", "2025: FII selling, global tariff fears; mid/small caps fell ~25–35%"],
                ].map(([event, fund_perf, market, assess]) => (
                  <tr key={event} style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "8px 10px", color: "var(--text-secondary)", fontWeight: 500 }}>{event}</td>
                    <td style={{ padding: "8px 10px", color: "#e34948", fontWeight: 500 }}>{fund_perf}</td>
                    <td style={{ padding: "8px 10px", color: "#e34948" }}>{market}</td>
                    <td style={{ padding: "8px 10px", color: "var(--text-muted)", fontSize: 12 }}>{assess}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Market correlation</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 20 }}>
              {[
                { label: "Correlation with Nifty 50", value: fd.nifty50Corr, note: "1.0 = moves identically" },
                { label: "Correlation with Nifty Midcap 150", value: fd.niftyMid150Corr, note: "Expected to be high for mid/small" },
                { label: "Correlation with Nifty Smallcap 250", value: fd.niftySmall250Corr, note: "High for small cap funds" },
              ].map(c => (
                <div key={c.label} style={{ background: "var(--surface-1)", borderRadius: 8, padding: "12px 14px" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{c.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 500, color: c.value > 0.9 ? "#e34948" : c.value > 0.8 ? "#eda100" : "#1baf7a" }}>{c.value.toFixed(2)}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{c.note}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8 }}>Defensiveness assessment</div>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8, margin: 0 }}>
                {activeFund === "axis" ? "Axis Multicap shows moderate defensiveness due to large-cap anchor (35%). Beta of 0.92 and downside capture of 91% mean it falls slightly less than its mid-cap/small-cap peers during corrections but still falls significantly. The SEBI mandate to hold 25% small caps limits downside protection." :
                 activeFund === "canara" ? "Canara Robeco Mid Cap is a typical mid-cap fund — it participates nearly fully in upside (upside capture 105%) but also falls significantly in downturns (downside capture 92%). Quality tilt provides some cushion. No bear market experience yet as the fund was launched Dec 2022 after the worst of the correction." :
                 activeFund === "edelweiss" ? "Edelweiss Small Cap shows interesting behavior: the COVID drawdown of -37% was sharp but recovery in 110 days was remarkably fast. Beta of 0.88 is lower than expected for a small cap fund. The FAIR framework's emphasis on quality businesses may explain faster recovery. However, the 2025 correction of -23% suggests ongoing volatility." :
                 activeFund === "kotak" ? "Kotak Emerging Equity has a downside capture of ~97% — it falls almost as much as the benchmark in corrections. This is expected given its ₹64,749 Cr AUM means it essentially IS the mid-cap market. High correlation (0.96) with Nifty Midcap 150 confirms this. Good upside capture (108%) compensates in bull markets." :
                 "Motilal Oswal Small Cap's concentrated portfolio (40–50 stocks) means individual stock risk is high. The 2025 drawdown of ~30% was heavy. With less than 2.5 years of data, it's impossible to assess true bear market behavior. Expect higher volatility than diversified small-cap peers."}
              </p>
            </div>
          </div>
        )}

        {activeTab === "Wealth Creation" && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>SIP corpus calculator</h3>
            <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 16, marginBottom: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 4 }}>Monthly SIP amount</label>
                  <select value={sipAmount} onChange={e => setSipAmount(+e.target.value)} style={{ width: "100%", padding: "6px 8px", borderRadius: 6, border: "0.5px solid var(--border-strong)", background: "var(--surface-2)", color: "var(--text-primary)", fontSize: 13 }}>
                    <option value={5000}>₹5,000</option>
                    <option value={10000}>₹10,000</option>
                    <option value={20000}>₹20,000</option>
                    <option value={50000}>₹50,000</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 4 }}>Investment horizon (years)</label>
                  <select value={sipYears} onChange={e => setSipYears(+e.target.value)} style={{ width: "100%", padding: "6px 8px", borderRadius: 6, border: "0.5px solid var(--border-strong)", background: "var(--surface-2)", color: "var(--text-primary)", fontSize: 13 }}>
                    <option value={10}>10 years</option>
                    <option value={15}>15 years</option>
                    <option value={20}>20 years</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 4 }}>Assumed annual return</label>
                  <select value={returnRate} onChange={e => setReturnRate(+e.target.value)} style={{ width: "100%", padding: "6px 8px", borderRadius: 6, border: "0.5px solid var(--border-strong)", background: "var(--surface-2)", color: "var(--text-primary)", fontSize: 13 }}>
                    <option value={11}>11% (Conservative)</option>
                    <option value={13}>13% (Realistic)</option>
                    <option value={16}>16% (Optimistic)</option>
                  </select>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                {[
                  { label: "Total invested", value: formatCr(invested), color: "var(--text-secondary)" },
                  { label: "Estimated corpus", value: formatCr(sipCorpus), color: fund.color },
                  { label: "Wealth created", value: formatCr(growth), color: "#1baf7a" },
                ].map(m => (
                  <div key={m.label} style={{ background: "var(--surface-2)", borderRadius: 8, padding: "14px 16px", border: "0.5px solid var(--border)" }}>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{m.label}</div>
                    <div style={{ fontSize: 20, fontWeight: 500, color: m.color }}>{m.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Comprehensive SIP projection table</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
              <thead>
                <tr style={{ background: "var(--surface-1)" }}>
                  {["SIP Amount", "10 Years (11%)", "10 Years (13%)", "15 Years (11%)", "15 Years (13%)", "20 Years (11%)", "20 Years (13%)"].map(h => <th key={h} style={{ padding: "8px 8px", textAlign: "right", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)", fontSize: 11 }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[5000, 10000, 20000, 50000].map(amt => (
                  <tr key={amt} style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "7px 8px", fontWeight: 500 }}>₹{(amt / 1000).toFixed(0)}K/mo</td>
                    {[[10, 11], [10, 13], [15, 11], [15, 13], [20, 11], [20, 13]].map(([y, r]) => (
                      <td key={y + "-" + r} style={{ padding: "7px 8px", textAlign: "right", color: r === 13 ? fund.color : "var(--text-primary)" }}>
                        {formatCr(calcSIPCorpus(amt, y, r))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 8 }}>Returns are pre-tax estimates. LTCG of 12.5% applies on gains above ₹1.25L per FY. Actual returns may vary significantly. These are illustrative only.</p>
          </div>
        )}

        {activeTab === "Verdict" && (
          <div>
            <div style={{ border: `2px solid ${VERDICT_STYLE[fd.verdict]?.border || "#888"}`, borderRadius: 10, padding: 16, marginBottom: 20, background: VERDICT_STYLE[fd.verdict]?.bg }}>
              <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>Overall verdict</div>
              <div style={{ fontSize: 24, fontWeight: 500, color: VERDICT_STYLE[fd.verdict]?.color }}>{fd.verdict}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>Confidence: {fd.confidence}</div>
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Ratings (out of 10)</h3>
            <div style={{ marginBottom: 20 }}>
              {[
                ["Returns", fd.ratings.returns],
                ["Consistency", fd.ratings.consistency],
                ["Risk management", fd.ratings.riskMgmt],
                ["Downside protection", fd.ratings.downside],
                ["Fund management quality", fd.ratings.fundMgmt],
                ["Long-term wealth creation", fd.ratings.wealthCreation],
              ].map(([label, rating]) => (
                <div key={label} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 3 }}>
                    <span style={{ color: "var(--text-secondary)" }}>{label}</span>
                    <span style={{ fontWeight: 500, color: RATING_COLOR(rating) }}>{rating}/10</span>
                  </div>
                  <div style={{ height: 6, background: "var(--border)", borderRadius: 3 }}>
                    <div style={{ height: "100%", width: (rating / 10 * 100) + "%", background: RATING_COLOR(rating), borderRadius: 3 }}></div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Investment thesis</div>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8, margin: 0 }}>{fd.investThesis}</p>
            </div>

            <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, marginBottom: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6, color: "#a32d2d" }}>Major risks</div>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8, margin: 0 }}>{fd.majorRisks}</p>
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 10 }}>Suitability profile</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
              <tbody>
                {[
                  ["Ideal investor", fd.idealInvestor],
                  ["Recommended horizon", fd.horizon],
                  ["Portfolio allocation", fd.portfolio_alloc],
                  ["Suitable age group", fd.ageGroup],
                  ["Financial goals", fd.goals],
                ].map(([k, v]) => (
                  <tr key={k} style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "8px 10px", color: "var(--text-secondary)", width: "40%" }}>{k}</td>
                    <td style={{ padding: "8px 10px", fontWeight: 500 }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 10 }}>Better alternatives in same category</h3>
            <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14 }}>
              <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8, margin: 0 }}>{fd.alternatives}</p>
            </div>
          </div>
        )}

        {activeTab === "Portfolio Rec." && (
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 4 }}>Optimized portfolio recommendation</h3>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 16 }}>For ₹20,000/month SIP · 15+ year horizon · Moderate-to-aggressive risk profile</p>

            {portfolioRec.map(p => (
              <div key={p.fund} style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, marginBottom: 12, border: "0.5px solid var(--border)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{p.fund}</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: "#1baf7a" }}>{p.allocation}%</span>
                    <span style={{ fontSize: 12, color: "var(--text-muted)", background: "var(--bg-success)", borderRadius: 4, padding: "2px 8px" }}>₹{(p.amount / 1000).toFixed(0)}K/mo</span>
                  </div>
                </div>
                <div style={{ height: 4, background: "var(--border)", borderRadius: 2, marginBottom: 8 }}>
                  <div style={{ height: "100%", width: p.allocation + "%", background: "#1baf7a", borderRadius: 2, opacity: 0.7 }}></div>
                </div>
                <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0, lineHeight: 1.7 }}>{p.rationale}</p>
              </div>
            ))}

            <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, marginBottom: 16 }}>
              <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 8 }}>Why this portfolio design?</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.9 }}>
                <li>Axis Multicap provides multi-cap diversification and stability through mandatory 25/25/25 split across caps.</li>
                <li>Kotak Emerging Equity brings proven 19-year track record and India's most trusted mid-cap franchise with lowest expense ratio (0.41%).</li>
                <li>Edelweiss Small Cap brings quality small-cap exposure with disciplined research process and manageable AUM.</li>
                <li>Nippon India Small Cap Fund (addition) is the market leader in small caps — deep research bench, 200+ stocks, 14-year track record since 2010.</li>
                <li>Canara Robeco Mid Cap and Motilal Oswal Small Cap are excluded due to short track records and overlap concerns.</li>
                <li>Zero portfolio overlap by design: Axis handles multicap, Kotak handles midcap, Edelweiss + Nippon handle small cap across different stock selection approaches.</li>
              </ul>
            </div>

            <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Projected portfolio corpus (₹20K/month SIP)</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ background: "var(--surface-1)" }}>
                  {["Horizon", "Invested Amount", "At 11% Return", "At 13% Return", "At 16% Return"].map(h => <th key={h} style={{ padding: "8px 10px", textAlign: "right", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)" }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[10, 15, 20].map(y => (
                  <tr key={y} style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "8px 10px", color: "var(--text-secondary)" }}>{y} years</td>
                    <td style={{ padding: "8px 10px", textAlign: "right" }}>{formatCr(20000 * y * 12)}</td>
                    <td style={{ padding: "8px 10px", textAlign: "right", color: "#2a78d6" }}>{formatCr(calcSIPCorpus(20000, y, 11))}</td>
                    <td style={{ padding: "8px 10px", textAlign: "right", color: "#1baf7a", fontWeight: 500 }}>{formatCr(calcSIPCorpus(20000, y, 13))}</td>
                    <td style={{ padding: "8px 10px", textAlign: "right", color: "#eda100" }}>{formatCr(calcSIPCorpus(20000, y, 16))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 8 }}>13% CAGR (highlighted) is the realistic expectation for a mid/small-cap biased portfolio over 15+ years based on historical category averages. All values are pre-tax estimates. Review and rebalance annually.</p>
          </div>
        )}
      </div>

      <div style={{ marginTop: 20, paddingTop: 12, borderTop: "0.5px solid var(--border)", fontSize: 11, color: "var(--text-muted)", lineHeight: 1.8 }}>
        Data sources: ValueResearch Online · Tickertape · INDmoney · Groww · Kotak MF Factsheet (May 2026) · Paytm Money · Fincash · PA Wealth Research · AMFI India · Fund house websites. All data as of May–June 2026. This is for educational purposes only and not investment advice. Consult a SEBI-registered investment advisor before investing.
      </div>
    </div>
  );
}
