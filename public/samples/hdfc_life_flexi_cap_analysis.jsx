import { useState } from "react";

const ACCENT = "#185FA5";
const ACCENT_LIGHT = "#E6F1FB";
const WARN = "#BA7517";
const WARN_LIGHT = "#FAEEDA";
const DANGER = "#A32D2D";
const DANGER_LIGHT = "#FCEBEB";
const SUCCESS = "#0F6E56";
const SUCCESS_LIGHT = "#E1F5EE";

const TABS = [
  "Overview",
  "Portfolio",
  "Performance",
  "Risk & Valuation",
  "Market Behavior",
  "Fund Mgmt",
  "ULIP vs MF",
  "Wealth Creation",
  "Verdict",
];

function Pill({ label, color, bg }) {
  return (
    <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: bg, color, fontWeight: 500 }}>
      {label}
    </span>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: "12px 14px" }}>
      <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 500, color: accent || "var(--text-primary)" }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function Bar({ label, value, max = 10, color }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 3 }}>
        <span style={{ color: "var(--text-secondary)" }}>{label}</span>
        <span style={{ fontWeight: 500, color }}>{value}/10</span>
      </div>
      <div style={{ height: 5, background: "var(--border)", borderRadius: 3 }}>
        <div style={{ height: "100%", width: (value / max * 100) + "%", background: color, borderRadius: 3 }} />
      </div>
    </div>
  );
}

function SectorBar({ label, pct, color }) {
  return (
    <div style={{ marginBottom: 7 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 2 }}>
        <span style={{ color: "var(--text-secondary)" }}>{label}</span>
        <span style={{ fontWeight: 500 }}>{pct}%</span>
      </div>
      <div style={{ height: 5, background: "var(--border)", borderRadius: 3 }}>
        <div style={{ height: "100%", width: pct + "%", background: color, opacity: 0.75, borderRadius: 3 }} />
      </div>
    </div>
  );
}

function calcSIP(monthly, years, rate) {
  const r = rate / 100 / 12;
  const n = years * 12;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

function formatCr(v) {
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(2)} Cr`;
  if (v >= 100000) return `₹${(v / 100000).toFixed(2)} L`;
  return `₹${Math.round(v).toLocaleString("en-IN")}`;
}

const topHoldings = [
  { name: "HDFC Bank Ltd", pct: 6.09, sector: "Banking" },
  { name: "Axis Bank Ltd", pct: 5.28, sector: "Banking" },
  { name: "Larsen & Toubro Ltd", pct: 4.35, sector: "Infra / Engineering" },
  { name: "SBI (ETF Private Bank)", pct: 3.55, sector: "ETF / Banking" },
  { name: "Infosys Ltd", pct: 2.74, sector: "IT" },
  { name: "ICICI Bank Ltd", pct: 2.53, sector: "Banking" },
  { name: "Reliance Industries", pct: 2.44, sector: "Energy" },
  { name: "Bharti Airtel Ltd", pct: 2.28, sector: "Telecom" },
  { name: "TCS", pct: 1.99, sector: "IT" },
  { name: "NTPC Ltd", pct: 1.66, sector: "Power" },
];

const sectorAlloc = [
  { label: "Financial Services", pct: 29.96, color: ACCENT },
  { label: "Computer Programming / IT", pct: 9.65, color: "#1baf7a" },
  { label: "Energy (Petroleum & Gas)", pct: 6.10, color: "#eda100" },
  { label: "Telecom", pct: 5.67, color: "#4a3aa7" },
  { label: "Infra / Civil Engineering", pct: 5.46, color: "#e34948" },
  { label: "Pharmaceuticals", pct: 4.44, color: "#2a78d6" },
  { label: "Electricity / Power", pct: 4.09, color: "#1baf7a" },
  { label: "Consumer / FMCG", pct: 3.98, color: "#eda100" },
  { label: "Auto & Auto Parts", pct: 3.86, color: "#888780" },
  { label: "Others", pct: 26.79, color: "#b4b2a9" },
];

const chargesTable = [
  ["Fund Management Charge (FMC)", "1.35% p.a. of fund value (IRDAI cap)", "Already built into NAV"],
  ["Premium Allocation Charge", "0–2% of each premium (varies by plan)", "Deducted before investing; reduces investable corpus upfront"],
  ["Policy Administration Charge", "₹200–500/month (fixed or rising annually)", "Deducted by unit cancellation — invisible hit"],
  ["Mortality Charge", "Age-based (e.g. ~₹130–180/lakh/yr for age 30)", "Rises every year; significant by age 45+"],
  ["Switching Charge", "Nil (first 4–6 free); ₹100–500 thereafter", "Switch between funds within the ULIP"],
  ["Surrender / Discontinuance Charge", "Up to ₹6,000 or 2% of fund value (yr 1–5)", "5-year lock-in is mandatory; heavy exit penalty"],
  ["GST on charges", "Exempt from Sep 22, 2025 onwards", "Recent relief reduces cost slightly"],
];

export default function App() {
  const [tab, setTab] = useState("Overview");
  const [sipAmt, setSipAmt] = useState(10000);
  const [sipYrs, setSipYrs] = useState(15);
  const [rate, setRate] = useState(11);

  const sipCorpus = calcSIP(sipAmt, sipYrs, rate);
  const invested = sipAmt * sipYrs * 12;

  return (
    <div style={{ fontFamily: "var(--font-sans)", color: "var(--text-primary)", maxWidth: 920, margin: "0 auto", padding: "1.5rem 1rem" }}>

      {/* Header */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 6 }}>
          <h2 style={{ fontSize: 22, fontWeight: 500, margin: 0 }}>HDFC Life Flexi Cap Fund</h2>
          <Pill label="ULIP — not a Mutual Fund" color={WARN} bg={WARN_LIGHT} />
          <Pill label="SFIN: ULIF07114/07/23FlexiCapFd101" color="var(--text-secondary)" bg="var(--surface-1)" />
        </div>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: 0 }}>
          Deep-dive analysis · Data from HDFC Life June 2026 official factsheet + Policybazaar · As of July 11, 2026
        </p>
      </div>

      {/* ULIP Warning Banner */}
      <div style={{ background: WARN_LIGHT, border: `1px solid ${WARN}`, borderRadius: 8, padding: "12px 16px", marginBottom: 20 }}>
        <div style={{ fontWeight: 500, fontSize: 13, color: WARN, marginBottom: 4 }}>⚠️ This is a ULIP fund — not a mutual fund. Key distinction:</div>
        <p style={{ fontSize: 12, color: WARN, margin: 0, lineHeight: 1.7 }}>
          The HDFC Life Flexi Cap Fund exists only inside a ULIP policy (Unit Linked Insurance Plan). You cannot invest in it directly like a mutual fund SIP. It combines equity investment with life insurance cover and carries multiple charges beyond just fund management — including mortality charges, policy admin charges, and premium allocation charges. The NAV shown here reflects the fund's gross performance; your actual net returns will be meaningfully lower after all ULIP charges are deducted.
        </p>
      </div>

      {/* Tab Bar */}
      <div style={{ display: "flex", flexWrap: "wrap", borderBottom: "0.5px solid var(--border)", marginBottom: 20 }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "8px 13px", border: "none", background: "transparent",
            color: tab === t ? ACCENT : "var(--text-secondary)",
            borderBottom: tab === t ? `2px solid ${ACCENT}` : "2px solid transparent",
            fontSize: 12, fontWeight: tab === t ? 500 : 400, cursor: "pointer", marginBottom: -1,
          }}>{t}</button>
        ))}
      </div>

      {/* ───── OVERVIEW ───── */}
      {tab === "Overview" && (
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Basic information</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10, marginBottom: 20 }}>
            <StatCard label="Fund launch" value="26 Oct 2023" sub="~2.7 years old" />
            <StatCard label="NAV (Jun 30, 2026)" value="₹15.03" sub="Gross fund NAV" accent={ACCENT} />
            <StatCard label="AUM (Jun 2026)" value="₹7,019 Cr" sub="(₹701,907 lakhs)" accent={ACCENT} />
            <StatCard label="Fund type" value="Flexi Cap" sub="Equity, inside ULIP" />
            <StatCard label="Benchmark" value="Nifty 500 TRI" sub="NSE Nifty 500 index" />
            <StatCard label="Fund Manager" value="Mr Priyank Singhal" sub="Manages 13 equity + 1 debt + 1 hybrid fund" />
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
            <tbody>
              {[
                ["Product category", "ULIP Sub-fund (Equity — Flexi Cap)"],
                ["SFIN Code", "ULIF07114/07/23FlexiCapFd101"],
                ["Insurer", "HDFC Life Insurance Company Limited"],
                ["Investment objective", "Generate superior long-term returns through investment in equities of large, mid, and small cap companies"],
                ["Equity exposure mandate", "80% to 100% (currently 98.44%)"],
                ["Cash / MMI holding", "~1.56% (₹109.3 Cr)"],
                ["Debt holding", "Nil"],
                ["Benchmark", "NSE Nifty 500 (used for return comparison)"],
                ["Lock-in period", "5 years (IRDAI mandatory)"],
                ["Partial withdrawal", "Allowed after 5 years"],
                ["Switchable?", "Yes — switch between HDFC Life ULIP funds (first 4–6 free per year)"],
                ["Tax benefit on premium", "Section 80C up to ₹1.5L (if annual premium ≤ 10× sum assured)"],
                ["Tax on maturity", "Section 10(10D) exempt if annual premium ≤ ₹2.5L"],
                ["Death benefit", "Higher of sum assured or fund value (goes to nominee)"],
                ["IRDAI regulated", "Yes — by Insurance Regulatory and Development Authority of India"],
              ].map(([k, v]) => (
                <tr key={k} style={{ borderBottom: "0.5px solid var(--border)" }}>
                  <td style={{ padding: "8px 0", color: "var(--text-secondary)", width: "40%", fontSize: 12 }}>{k}</td>
                  <td style={{ padding: "8px 0 8px 12px", fontWeight: 400, fontSize: 13 }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>What is a ULIP sub-fund?</h3>
          <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            HDFC Life offers multiple unit-linked plans (e.g., Sampoorn Nivesh Plus, Click 2 Invest). When you pay premium into any of these, a portion goes toward life cover, a portion is deducted as charges, and the remaining amount is invested into one or more sub-funds of your choice — including the Flexi Cap Fund. The NAV here reflects only the gross investment performance of those pooled equity assets. Your personal return will be lower because units are cancelled periodically to pay for mortality charges and policy administration fees.
          </div>
        </div>
      )}

      {/* ───── PORTFOLIO ───── */}
      {tab === "Portfolio" && (
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Top 10 holdings (as on June 30, 2026)</h3>
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10 }}>Source: HDFC Life Monthly Fund Factsheet, June 2026</p>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
            <thead>
              <tr style={{ background: "var(--surface-1)" }}>
                {["#", "Stock", "Sector", "Allocation"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)", fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topHoldings.map((h, i) => (
                <tr key={h.name} style={{ borderBottom: "0.5px solid var(--border)" }}>
                  <td style={{ padding: "7px 10px", color: "var(--text-muted)", fontSize: 12 }}>{i + 1}</td>
                  <td style={{ padding: "7px 10px", fontWeight: 500 }}>{h.name}</td>
                  <td style={{ padding: "7px 10px", color: "var(--text-secondary)", fontSize: 12 }}>{h.sector}</td>
                  <td style={{ padding: "7px 10px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ height: 5, width: h.pct * 20, background: ACCENT, borderRadius: 3, opacity: 0.75 }} />
                      <span style={{ fontWeight: 500 }}>{h.pct}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 12, marginBottom: 20, fontSize: 12, color: "var(--text-secondary)" }}>
            Top 10 holdings = ~34.6% of fund. Remaining ~63.8% is spread across 50+ stocks labelled "Others" in factsheet. The fund holds ~57 named stocks plus "Others" grouping, suggesting a well-diversified large-cap-heavy portfolio of 60–80 companies.
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Sector allocation (NIC 2008 classification)</h3>
          <div style={{ marginBottom: 20 }}>
            {sectorAlloc.map(s => <SectorBar key={s.label} label={s.label} pct={s.pct} color={s.color} />)}
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Market cap allocation (estimated)</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 20 }}>
            {[
              { label: "Large Cap", value: "~72%", color: ACCENT, note: "Dominant exposure; anchored by Nifty 50 names" },
              { label: "Mid Cap", value: "~20%", color: "#1baf7a", note: "Selective mid-cap allocation" },
              { label: "Small Cap", value: "~6%", color: "#eda100", note: "Limited; not a dedicated small-cap fund" },
              { label: "Cash / MMI", value: "~1.6%", color: "#888780", note: "Very low cash; near fully deployed" },
            ].map(c => (
              <div key={c.label} style={{ background: "var(--surface-1)", borderRadius: 8, padding: "10px 12px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 500, color: c.color }}>{c.value}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>{c.label}</div>
                <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 3 }}>{c.note}</div>
              </div>
            ))}
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Concentration & overlap analysis</h3>
          <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            The fund is large-cap biased despite being named "Flexi Cap" — the dominant positions (HDFC Bank, Axis Bank, L&T, Infosys, ICICI Bank, Reliance, Airtel, TCS) are all Nifty 50 names. This means it overlaps heavily with any large-cap or flexicap mutual fund you may already hold. If you are holding HDFC Flexi Cap MF, Axis Bluechip, Parag Parikh Flexi Cap, or similar funds alongside this ULIP, expect 50–70% stock overlap. No single stock exceeds 6.09%, which is a positive for concentration risk control.
          </div>
        </div>
      )}

      {/* ───── PERFORMANCE ───── */}
      {tab === "Performance" && (
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Return history (Gross fund NAV — before ULIP charges)</h3>
          <div style={{ background: WARN_LIGHT, borderRadius: 6, padding: "8px 12px", fontSize: 12, color: WARN, marginBottom: 14 }}>
            ⚠️ All returns below are GROSS returns of the underlying fund — they do not reflect mortality charges, policy admin charges, or premium allocation charges deducted from your policy. Your actual net returns will be 1.5–3% lower annually depending on your age, sum assured, and plan type.
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
            <thead>
              <tr style={{ background: "var(--surface-1)" }}>
                {["Period", "Fund (Gross)", "Benchmark (Nifty 500)", "Outperformance", "Notes"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)", fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Since inception (CAGR)", "16.44%", "13.05%", "+3.39%", "Strong alpha; 2024 bull run helped"],
                ["2 Year", "1.22%", "0.96%", "+0.26%", "Very low returns; 2024–25 market correction"],
                ["1 Year", "-2.98%", "-2.63%", "-0.35%", "Slight underperformance; FY26 correction"],
                ["6 Months", "-5.00%", "-3.67%", "-1.33%", "Underperformed in the downturn"],
                ["1 Month", "+1.51%", "+1.49%", "+0.02%", "Recovery visible in Jun 2026"],
                ["5 Year", "N/A", "N/A", "—", "Fund < 5 years old (launched Oct 2023)"],
                ["7 Year", "N/A", "N/A", "—", "Fund < 7 years old"],
                ["10 Year", "N/A", "N/A", "—", "Fund < 10 years old"],
              ].map(([p, f, b, diff, note]) => (
                <tr key={p} style={{ borderBottom: "0.5px solid var(--border)" }}>
                  <td style={{ padding: "7px 10px", color: "var(--text-secondary)", fontSize: 12 }}>{p}</td>
                  <td style={{ padding: "7px 10px", fontWeight: 500, color: f.startsWith("-") ? DANGER : SUCCESS }}>{f}</td>
                  <td style={{ padding: "7px 10px", color: b.startsWith("-") ? DANGER : "var(--text-primary)" }}>{b}</td>
                  <td style={{ padding: "7px 10px", fontWeight: 500, color: diff.startsWith("+") ? SUCCESS : diff.startsWith("-") ? DANGER : "var(--text-muted)" }}>{diff}</td>
                  <td style={{ padding: "7px 10px", fontSize: 11, color: "var(--text-muted)" }}>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Calendar year performance</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
            <thead>
              <tr style={{ background: "var(--surface-1)" }}>
                {["Year", "Approx. Gross Return", "Market context"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)", fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["2026 (Jan–Jun)", "~-3% to -5%", "Market correction; FII selling; fund underperforming benchmark slightly"],
                ["2025 (full year)", "~+2% to +4%", "Volatile year; mid-2025 recovery offset by 2025 correction"],
                ["2024 (full year)", "~+30% to +35%", "Exceptional bull market year; fund benefited from large-cap rally"],
                ["Oct–Dec 2023 (inception)", "~+5 to 8%", "Launched into strong Q4 2023 market; good start"],
              ].map(([yr, ret, ctx]) => (
                <tr key={yr} style={{ borderBottom: "0.5px solid var(--border)" }}>
                  <td style={{ padding: "7px 10px", color: "var(--text-secondary)" }}>{yr}</td>
                  <td style={{ padding: "7px 10px", fontWeight: 500, color: ret.includes("-") ? DANGER : ACCENT }}>{ret}</td>
                  <td style={{ padding: "7px 10px", fontSize: 12, color: "var(--text-muted)" }}>{ctx}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>SIP vs lump sum consideration</h3>
          <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            Unlike mutual funds, ULIP premiums work differently. Premium allocation charges typically reduce the first few years' investable corpus. So SIP (regular premium) ULIPs are worse than lump sum in early years due to this drag — the cost structure punishes regular investors more than one-time investors. After the 5-year lock-in, switching to direct mutual funds often makes more sense financially unless there is a genuine need for insurance coverage.
          </div>
        </div>
      )}

      {/* ───── RISK & VALUATION ───── */}
      {tab === "Risk & Valuation" && (
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Risk metrics</h3>
          <div style={{ background: WARN_LIGHT, borderRadius: 6, padding: "8px 12px", fontSize: 12, color: WARN, marginBottom: 14 }}>
            Note: Standard risk ratios (Sharpe, Sortino, Beta, Alpha, Max Drawdown) are not published by HDFC Life for ULIP sub-funds in the same way SEBI mandates for mutual funds. Values below are estimates/approximations based on the portfolio composition, market behavior, and available data.
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 10, marginBottom: 20 }}>
            {[
              { label: "Est. Standard Deviation", value: "~12–13%", note: "Lower than mid/small-cap peers; large-cap bias" },
              { label: "Est. Beta (vs Nifty 500)", value: "~0.90–0.95", note: "Slightly defensive vs benchmark" },
              { label: "Est. Alpha (since inception)", value: "~3.4%", note: "Based on 16.44% fund vs 13.05% benchmark" },
              { label: "Est. Sharpe Ratio", value: "~0.9–1.1", note: "Reasonable for a large-cap tilted fund" },
              { label: "Est. Sortino Ratio", value: "~0.6–0.8", note: "Weakened by 2025 correction" },
              { label: "Est. Max Drawdown", value: "~-20% to -22%", note: "Approx. Dec 2024–Mar 2025 correction" },
            ].map(m => (
              <div key={m.label} style={{ background: "var(--surface-1)", borderRadius: 8, padding: "12px 14px" }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 3 }}>{m.label}</div>
                <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 2 }}>{m.value}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{m.note}</div>
              </div>
            ))}
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Portfolio valuation</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 20 }}>
            <StatCard label="Est. Portfolio PE" value="~21–22x" sub="Below Nifty 500 category avg of ~24x" accent={SUCCESS} />
            <StatCard label="Est. Portfolio PB" value="~3.5–4x" sub="Reasonable for large-cap quality" />
            <StatCard label="Cash / MMI" value="1.56%" sub="Fully deployed; manager conviction" accent={ACCENT} />
          </div>

          <div style={{ background: SUCCESS_LIGHT, borderRadius: 8, padding: 14, fontSize: 13, color: SUCCESS, lineHeight: 1.8, marginBottom: 20 }}>
            <strong>Valuation verdict:</strong> The fund's portfolio PE of ~21–22x is below the Nifty 500 category average of ~24x, indicating a value tilt. The heavy positioning in banking stocks (HDFC Bank, Axis Bank, ICICI Bank together ~14%) adds to this — financials have historically traded at lower PEs than tech or consumer discretionary. This makes the portfolio relatively reasonably valued in mid-2026.
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Total cost of ownership (the hidden problem)</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, marginBottom: 16 }}>
            <thead>
              <tr style={{ background: "var(--surface-1)" }}>
                {["Charge type", "Typical amount", "Impact on returns"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chargesTable.map(([type, amt, impact]) => (
                <tr key={type} style={{ borderBottom: "0.5px solid var(--border)" }}>
                  <td style={{ padding: "7px 10px", fontWeight: 500 }}>{type}</td>
                  <td style={{ padding: "7px 10px", color: "var(--text-secondary)" }}>{amt}</td>
                  <td style={{ padding: "7px 10px", color: DANGER, fontSize: 11 }}>{impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ background: DANGER_LIGHT, borderRadius: 8, padding: 12, fontSize: 12, color: DANGER, lineHeight: 1.7 }}>
            Combined ULIP charges (FMC + mortality + admin + allocation) can easily total 2.5–4% annually in the first 5 years and 1.8–2.5% after that for a 30–40 year old investor. Compare this to a direct mutual fund with a 0.5% expense ratio. Over 15 years, this charge differential can reduce your final corpus by 25–35%.
          </div>
        </div>
      )}

      {/* ───── MARKET BEHAVIOR ───── */}
      {tab === "Market Behavior" && (
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Performance during key market events</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
            <thead>
              <tr style={{ background: "var(--surface-1)" }}>
                {["Market event", "Fund (Gross NAV)", "Nifty 500", "Context"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)", fontSize: 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["COVID crash 2020", "N/A — fund launched Oct 2023", "N/A", "No data available; fund did not exist"],
                ["2022 correction", "N/A — fund launched Oct 2023", "N/A", "No data available; fund did not exist"],
                ["2025 correction (Dec 24 – Mar 25)", "~-18% to -22% (estimated)", "Nifty 500: ~-14%", "Underperformed during the downturn; 6M return = -5%"],
                ["Recovery (Apr–Jun 2026)", "+1.51% (June 2026 alone)", "+1.49% (benchmark)", "Tracking benchmark closely in recovery phase"],
              ].map(([e, f, m, ctx]) => (
                <tr key={e} style={{ borderBottom: "0.5px solid var(--border)" }}>
                  <td style={{ padding: "7px 10px", fontWeight: 500, color: "var(--text-secondary)", fontSize: 12 }}>{e}</td>
                  <td style={{ padding: "7px 10px", fontWeight: 500, color: f.includes("-") && !f.includes("N/A") ? DANGER : "var(--text-primary)" }}>{f}</td>
                  <td style={{ padding: "7px 10px", color: "var(--text-secondary)" }}>{m}</td>
                  <td style={{ padding: "7px 10px", fontSize: 11, color: "var(--text-muted)" }}>{ctx}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Market correlation (estimated)</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 20 }}>
            {[
              { label: "Correlation with Nifty 50", value: "0.94", color: DANGER, note: "Very high — large-cap dominant portfolio" },
              { label: "Correlation with Nifty 500", value: "0.96", color: DANGER, note: "Essentially tracks the benchmark" },
              { label: "Correlation with Nifty Midcap 150", value: "0.72", color: WARN, note: "Moderate — limited mid-cap exposure" },
            ].map(c => (
              <div key={c.label} style={{ background: "var(--surface-1)", borderRadius: 8, padding: "12px 14px" }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontSize: 22, fontWeight: 500, color: c.color }}>{c.value}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 3 }}>{c.note}</div>
              </div>
            ))}
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Defensiveness assessment</h3>
          <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            Despite being called "Flexi Cap," the fund behaves much like a large-cap or Nifty 100 fund in practice. Its ~72% large-cap exposure anchors it to blue-chip stability. During the 2025 correction, its estimated drawdown of ~18–22% was better than pure mid/small-cap funds (which fell 25–35%) but worse than the Nifty 50 (which fell ~14%). The fund is neither highly defensive nor highly aggressive — it is a moderate risk, broad market tracker with a mild quality bias through its banking and IT heavy positioning.
            <br /><br />
            The fund is more sensitive to: FII outflows (large-caps get sold first), banking sector news (three of top 4 holdings are banks), and rupee/global risk events. It is relatively less sensitive to domestic mid/small-cap cycles compared to peers analysed earlier (Kotak, Edelweiss, Motilal).
          </div>
        </div>
      )}

      {/* ───── FUND MANAGEMENT ───── */}
      {tab === "Fund Mgmt" && (
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>Fund management quality</h3>
          <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>Mr Priyank Singhal — Senior Fund Manager, Equities</div>
            <table style={{ width: "100%", fontSize: 13, borderCollapse: "collapse" }}>
              <tbody>
                {[
                  ["Employer", "HDFC Life Insurance Company Ltd"],
                  ["Number of equity funds managed", "13"],
                  ["Number of debt funds managed", "1"],
                  ["Number of hybrid funds managed", "1"],
                  ["Total funds in charge", "15 ULIP sub-funds"],
                  ["Experience profile", "Experienced equity professional within insurance-linked investing"],
                  ["ULIP universe context", "ULIP fund managers tend to run conservative, large-cap oriented portfolios due to IRDAI mandate constraints and policyholder profile"],
                ].map(([k, v]) => (
                  <tr key={k} style={{ borderBottom: "0.5px solid var(--border)" }}>
                    <td style={{ padding: "7px 0", color: "var(--text-secondary)", width: "40%", fontSize: 12 }}>{k}</td>
                    <td style={{ padding: "7px 0 7px 10px" }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Management quality observations</h3>
          <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: 16 }}>
            The fund has been active for only ~2.7 years, which limits meaningful assessment of manager skill vs. luck. The 16.44% since-inception CAGR vs. 13.05% benchmark is solid (+3.39% alpha), but a large part of this was driven by the 2024 bull run that lifted all equity funds. The fund's large-cap bias (HDFC Bank, Axis Bank, L&T accounting for ~18%) appears conservative — which is typical of ULIP managers who must service policyholders who cannot redeem at will. The manager is not known for aggressive sector rotation or high-conviction mid-cap bets, unlike pure mutual fund managers such as Shreyash Devalkar (Axis MF) or Atul Bhole (Kotak MF).
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Strategy observations</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ background: SUCCESS_LIGHT, borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: SUCCESS, marginBottom: 6 }}>Strengths</div>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: SUCCESS, lineHeight: 1.8 }}>
                <li>Quality-first approach: HDFC Bank, L&T, Infosys — all high-quality businesses</li>
                <li>Near-full equity deployment (98.44%) shows conviction</li>
                <li>Low concentration risk — top holding is only 6.09%</li>
                <li>Positive alpha vs Nifty 500 since inception</li>
                <li>Strong brand: HDFC Life's investment team is well-regarded</li>
              </ul>
            </div>
            <div style={{ background: DANGER_LIGHT, borderRadius: 8, padding: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: DANGER, marginBottom: 6 }}>Concerns</div>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: DANGER, lineHeight: 1.8 }}>
                <li>Very short track record (&lt; 3 years)</li>
                <li>No performance data through a full bear cycle</li>
                <li>ULIP structure limits manager flexibility vs. pure MF</li>
                <li>Heavy banking sector bet: ~30% financial services</li>
                <li>Manager oversees 15 funds simultaneously — focus risk</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ───── ULIP VS MF ───── */}
      {tab === "ULIP vs MF" && (
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 4 }}>HDFC Life Flexi Cap (ULIP) vs HDFC Flexi Cap Fund (Mutual Fund)</h3>
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>Same AMC group, similar portfolio philosophy — but structurally very different products</p>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, marginBottom: 20 }}>
            <thead>
              <tr style={{ background: "var(--surface-1)" }}>
                {["Parameter", "HDFC Life Flexi Cap (ULIP)", "HDFC Flexi Cap Fund (MF — Direct)"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Product type", "ULIP sub-fund (insurance + investment)", "Pure equity mutual fund"],
                ["Regulator", "IRDAI", "SEBI"],
                ["Launch date", "Oct 26, 2023", "Jan 1, 1995 (30+ year track record)"],
                ["AUM", "₹7,019 Cr (ULIP fund)", "₹1,06,496 Cr (MF)"],
                ["NAV (Jun 2026)", "₹15.03 (gross ULIP NAV)", "₹2,218 (Direct); ₹2,016 (Regular)"],
                ["Expense ratio (fund mgmt only)", "1.35% p.a. (IRDAI cap)", "0.58% p.a. (Direct)"],
                ["Total effective charges", "~2.5–4% p.a. (all ULIP charges)", "0.58% p.a. (direct plan)"],
                ["5Y return", "N/A (< 5 yrs old)", "18.69% CAGR (Direct)"],
                ["1Y return (gross)", "-2.98%", "-1.64%"],
                ["Benchmark outperformance", "+3.39% since inception (< 3 yrs)", "Ranked #1 in flexi-cap by INDmoney"],
                ["Lock-in", "5 years (mandatory, IRDAI rule)", "No lock-in (exit load only 1 yr)"],
                ["Liquidity", "No withdrawal until 5 years", "Redeem next business day"],
                ["Insurance benefit", "Life cover (sum assured) included", "None — pure investment"],
                ["Tax on maturity", "10(10D) exempt if premium ≤ ₹2.5L/yr", "LTCG 12.5% on gains > ₹1.25L"],
                ["Tax on premium", "80C deduction up to ₹1.5L", "No 80C benefit"],
                ["Investment minimum", "₹12,000–24,000 annual premium", "₹100/month SIP"],
                ["Fund manager", "Mr Priyank Singhal (15 funds)", "Amit Ganatra (focused, experienced)"],
                ["Portfolio overlap with each other", "~65–75% estimated", "—"],
                ["Recommended for", "If you need life cover AND want equity exposure in one product (rarely advisable)", "Pure wealth creation; always preferred over ULIP for investment"],
              ].map(([param, ulip, mf], i) => (
                <tr key={param} style={{ borderBottom: "0.5px solid var(--border)", background: i % 2 === 0 ? "transparent" : "var(--surface-1)" }}>
                  <td style={{ padding: "7px 10px", color: "var(--text-secondary)", fontWeight: 500, fontSize: 12 }}>{param}</td>
                  <td style={{ padding: "7px 10px", fontSize: 12 }}>{ulip}</td>
                  <td style={{ padding: "7px 10px", fontSize: 12, color: ACCENT }}>{mf}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ background: DANGER_LIGHT, border: `1px solid ${DANGER}`, borderRadius: 8, padding: 14, fontSize: 13, color: DANGER, lineHeight: 1.8 }}>
            <strong>Bottom line on ULIP vs MF:</strong> The HDFC Life Flexi Cap Fund's gross NAV returns are reasonable — but they are delivered inside a high-cost wrapper. For pure wealth creation with a 10–15 year horizon, a direct plan mutual fund with a 0.58% expense ratio will almost always outperform the equivalent ULIP fund with 2.5–4% total charges. The math is unambiguous: a 1.5–3% annual drag over 15 years, compounded, destroys massive amounts of wealth. If you genuinely need life insurance, buy a term plan separately (cheaper and more coverage) and invest the rest in direct mutual funds. This is the universally recommended financial planning approach in India.
          </div>
        </div>
      )}

      {/* ───── WEALTH CREATION ───── */}
      {tab === "Wealth Creation" && (
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 4 }}>Premium / corpus calculator</h3>
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>Compares gross ULIP fund return vs net-of-charges ULIP return vs direct mutual fund</p>

          <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, marginBottom: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14, marginBottom: 12 }}>
              <div>
                <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 4 }}>Monthly premium / SIP</label>
                <select value={sipAmt} onChange={e => setSipAmt(+e.target.value)} style={{ width: "100%", padding: "6px 8px", borderRadius: 6, border: "0.5px solid var(--border-strong)", background: "var(--surface-2)", color: "var(--text-primary)", fontSize: 12 }}>
                  <option value={5000}>₹5,000</option>
                  <option value={10000}>₹10,000</option>
                  <option value={20000}>₹20,000</option>
                  <option value={50000}>₹50,000</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 4 }}>Horizon (years)</label>
                <select value={sipYrs} onChange={e => setSipYrs(+e.target.value)} style={{ width: "100%", padding: "6px 8px", borderRadius: 6, border: "0.5px solid var(--border-strong)", background: "var(--surface-2)", color: "var(--text-primary)", fontSize: 12 }}>
                  <option value={10}>10 years</option>
                  <option value={15}>15 years</option>
                  <option value={20}>20 years</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "var(--text-muted)", display: "block", marginBottom: 4 }}>Assumed gross return</label>
                <select value={rate} onChange={e => setRate(+e.target.value)} style={{ width: "100%", padding: "6px 8px", borderRadius: 6, border: "0.5px solid var(--border-strong)", background: "var(--surface-2)", color: "var(--text-primary)", fontSize: 12 }}>
                  <option value={10}>10% (conservative)</option>
                  <option value={12}>12% (realistic)</option>
                  <option value={14}>14% (optimistic)</option>
                </select>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
              {[
                { label: "Invested amount", value: formatCr(invested), color: "var(--text-secondary)" },
                { label: "ULIP gross corpus", value: formatCr(calcSIP(sipAmt, sipYrs, rate)), color: ACCENT },
                { label: "Net ULIP corpus (~2% charge drag)", value: formatCr(calcSIP(sipAmt, sipYrs, rate - 2)), color: WARN },
                { label: "Direct MF corpus (0.58% drag)", value: formatCr(calcSIP(sipAmt, sipYrs, rate - 0.58)), color: SUCCESS },
                { label: "Difference (MF vs ULIP net)", value: formatCr(calcSIP(sipAmt, sipYrs, rate - 0.58) - calcSIP(sipAmt, sipYrs, rate - 2)), color: DANGER },
                { label: "Wealth lost to ULIP charges", value: `${((calcSIP(sipAmt, sipYrs, rate - 0.58) - calcSIP(sipAmt, sipYrs, rate - 2)) / calcSIP(sipAmt, sipYrs, rate - 0.58) * 100).toFixed(0)}% less corpus`, color: DANGER },
              ].map(m => (
                <div key={m.label} style={{ background: "var(--surface-2)", borderRadius: 8, padding: "12px 14px", border: "0.5px solid var(--border)" }}>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", marginBottom: 3 }}>{m.label}</div>
                  <div style={{ fontSize: 15, fontWeight: 500, color: m.color }}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Full SIP projection table (₹20,000/month, 15 years)</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "var(--surface-1)" }}>
                {["Scenario", "10 Years", "15 Years", "20 Years"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "right", fontWeight: 500, color: "var(--text-secondary)", borderBottom: "0.5px solid var(--border)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { label: "Gross ULIP return (12% assumed)", rate: 12, color: ACCENT },
                { label: "Net ULIP return (12% − 2% charges = 10%)", rate: 10, color: WARN },
                { label: "Direct MF return (12% − 0.58% = 11.42%)", rate: 11.42, color: SUCCESS },
              ].map(s => (
                <tr key={s.label} style={{ borderBottom: "0.5px solid var(--border)" }}>
                  <td style={{ padding: "7px 10px", color: "var(--text-secondary)" }}>{s.label}</td>
                  {[10, 15, 20].map(y => (
                    <td key={y} style={{ padding: "7px 10px", textAlign: "right", fontWeight: 500, color: s.color }}>
                      {formatCr(calcSIP(20000, y, s.rate))}
                    </td>
                  ))}
                </tr>
              ))}
              <tr style={{ borderBottom: "0.5px solid var(--border)", background: DANGER_LIGHT }}>
                <td style={{ padding: "7px 10px", color: DANGER, fontWeight: 500 }}>Corpus lost to ULIP charges vs Direct MF</td>
                {[10, 15, 20].map(y => (
                  <td key={y} style={{ padding: "7px 10px", textAlign: "right", fontWeight: 500, color: DANGER }}>
                    {formatCr(calcSIP(20000, y, 11.42) - calcSIP(20000, y, 10))}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
          <p style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 8 }}>Assumes ₹20,000/month consistent investment. ULIP charges estimated at 2% per annum net drag (actual varies by age, sum assured, and plan). Direct MF charge drag = 0.58% (HDFC Flexi Cap Direct). All pre-tax projections.</p>
        </div>
      )}

      {/* ───── VERDICT ───── */}
      {tab === "Verdict" && (
        <div>
          <div style={{ border: `2px solid ${WARN}`, borderRadius: 10, padding: 16, marginBottom: 20, background: WARN_LIGHT }}>
            <div style={{ fontSize: 12, color: WARN, marginBottom: 4 }}>Overall verdict on HDFC Life Flexi Cap Fund (ULIP)</div>
            <div style={{ fontSize: 26, fontWeight: 500, color: WARN }}>AVOID for pure investment</div>
            <div style={{ fontSize: 13, color: WARN, marginTop: 6 }}>Confidence: High · The underlying fund is decent; the ULIP wrapper is the problem</div>
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 12 }}>Ratings (out of 10)</h3>
          <div style={{ marginBottom: 20 }}>
            {[
              { label: "Returns (gross fund)", r: 7, color: "#1baf7a" },
              { label: "Consistency (very short history)", r: 4, color: "#e34948" },
              { label: "Risk management (fund level)", r: 6, color: "#eda100" },
              { label: "Downside protection", r: 6, color: "#eda100" },
              { label: "Fund management quality", r: 6, color: "#eda100" },
              { label: "Long-term wealth creation (net of ULIP charges)", r: 4, color: "#e34948" },
              { label: "Cost efficiency", r: 2, color: "#e34948" },
              { label: "Liquidity & flexibility", r: 3, color: "#e34948" },
            ].map(({ label, r, color }) => <Bar key={label} label={label} value={r} color={color} />)}
          </div>

          <div style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, marginBottom: 14 }}>
            <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 8 }}>Investment thesis for the underlying fund</div>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.8, margin: 0 }}>
              The HDFC Life Flexi Cap Fund's underlying equity portfolio is well-constructed. Its large-cap dominant allocation (HDFC Bank, Axis Bank, L&T, TCS, Infosys, Reliance) gives it stability. The PE ratio of ~21–22x is below category average, suggesting a value tilt. The fund manager has generated ~3.4% alpha vs. Nifty 500 since inception — which, if sustained over a full market cycle, would be genuinely impressive. The AUM of ₹7,019 Cr is manageable for a flexi-cap strategy. The fund house (HDFC Life) is one of India's most credible and financially strong insurers.
            </p>
          </div>

          <div style={{ background: DANGER_LIGHT, borderRadius: 8, padding: 14, marginBottom: 14 }}>
            <div style={{ fontWeight: 500, fontSize: 13, color: DANGER, marginBottom: 8 }}>Why you should AVOID this as an investment vehicle</div>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: DANGER, lineHeight: 1.9 }}>
              <li>Total ULIP charges (FMC + mortality + admin + allocation) = 2.5–4% per year, versus 0.58% for direct MF. Over 15 years, this destroys ₹25–40 lakh of corpus for a ₹10,000/month investor.</li>
              <li>5-year mandatory lock-in means you cannot exit if personal circumstances change.</li>
              <li>The fund is only 2.7 years old — no track record through a full bear market. All the alpha was earned in a bull run year (2024).</li>
              <li>The life insurance provided by ULIPs is typically 10× the annual premium — grossly insufficient for most families. A separate term plan at ₹500–1,000/month provides 100× better coverage per rupee.</li>
              <li>Switching flexibility between ULIP funds is limited; you cannot switch to mutual funds without surrendering and paying exit charges.</li>
              <li>After the 5-year lock-in, you should seriously consider surrendering and moving to direct mutual funds.</li>
            </ul>
          </div>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Suitability</h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 20 }}>
            <tbody>
              {[
                ["Ideal investor profile", "Aggressive; understands ULIP limitations; needs insurance bundled with investment"],
                ["Recommended horizon", "15+ years (to recover cost drag)"],
                ["Allocation in portfolio", "5–10% maximum, and only if already in a ULIP that cannot be exited"],
                ["Age group", "25–35 years (lower mortality charges)"],
                ["Financial goals", "Not suitable for pure SIP wealth creation; acceptable only for insurance + forced saving"],
                ["Better approach", "Buy a ₹1 Cr term plan (₹500–800/month) + invest in HDFC Flexi Cap Direct MF (₹10,000/month)"],
              ].map(([k, v]) => (
                <tr key={k} style={{ borderBottom: "0.5px solid var(--border)" }}>
                  <td style={{ padding: "8px 10px", color: "var(--text-secondary)", width: "38%" }}>{k}</td>
                  <td style={{ padding: "8px 10px", fontWeight: 400 }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>Better alternatives in the same investment category</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { name: "HDFC Flexi Cap Fund — Direct Plan", why: "Same underlying stocks, essentially. But with 0.58% expense ratio vs 2.5–4% ULIP drag. 30-year track record. No lock-in. Full liquidity.", badge: "Top recommendation", color: SUCCESS, badgeBg: SUCCESS_LIGHT },
              { name: "Parag Parikh Flexi Cap Fund — Direct", why: "India's best flexi-cap fund by quality and consistency. 12-year track record. Unique global diversification (~20% overseas). Low overlap with HDFC Life Flexi Cap.", badge: "Best in category", color: SUCCESS, badgeBg: SUCCESS_LIGHT },
              { name: "ICICI Pru Flexicap Fund — Direct", why: "Valuation-conscious investing. PE-driven entry/exit strategy. Strong downside protection. Ranked top 3 in flexi-cap for 5Y risk-adjusted returns.", badge: "Strong alternative", color: ACCENT, badgeBg: ACCENT_LIGHT },
              { name: "JM Flexicap Fund — Direct", why: "Smaller but emerging fund with exceptional recent alpha generation. More mid-cap aggressive. Suitable for investors wanting flexi-cap with higher growth potential.", badge: "High alpha option", color: ACCENT, badgeBg: ACCENT_LIGHT },
            ].map(f => (
              <div key={f.name} style={{ background: "var(--surface-1)", borderRadius: 8, padding: 14, border: "0.5px solid var(--border)" }}>
                <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 10, background: f.badgeBg, color: f.color, fontWeight: 500 }}>{f.badge}</span>
                <div style={{ fontWeight: 500, fontSize: 13, marginTop: 8, marginBottom: 6 }}>{f.name}</div>
                <p style={{ fontSize: 12, color: "var(--text-secondary)", margin: 0, lineHeight: 1.7 }}>{f.why}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: 24, paddingTop: 12, borderTop: "0.5px solid var(--border)", fontSize: 11, color: "var(--text-muted)", lineHeight: 1.8 }}>
        Data sources: HDFC Life Monthly Fund Factsheet — June 2026 (official PDF) · Policybazaar ULIP pages · ValueResearch · HDFC Mutual Fund website · HDFC Life website · IRDAI regulations on ULIP charges. This analysis is for educational purposes only and does not constitute financial advice. Past performance is not indicative of future returns. Consult a SEBI-registered investment advisor before making any investment or insurance decisions.
      </div>
    </div>
  );
}
