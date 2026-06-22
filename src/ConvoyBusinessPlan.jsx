import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  AreaChart, Area, PieChart, Pie, Cell, ResponsiveContainer,
} from "recharts";
import {
  Shield, Navigation, Users, AlertTriangle, TrendingUp,
  Smartphone, Bell, Award, Globe, Truck, CheckCircle,
  Zap, MapPin, Radio
} from "lucide-react";

// ── Color system ──────────────────────────────────────────────────────────────
const C = {
  forest:  "#0B5C42",
  leaf:    "#1D9E75",
  leafMid: "#5DCAA5",
  mint:    "#D4F5E5",
  mintTint:"#E8FAF3",
  gold:    "#CA8A04",
  honey:   "#FEF3C7",
  amber:   "#F59E0B",
  ink:     "#111827",
  slate:   "#64748B",
  cloud:   "#F8FAFC",
  white:   "#FFFFFF",
  red:     "#DC2626",
  redTint: "#FEF2F2",
  border:  "#E5E7EB",
};

// ── Data ──────────────────────────────────────────────────────────────────────
const revenueData = [
  { year: "Year 1", revenue: 180 },
  { year: "Year 2", revenue: 1200 },
  { year: "Year 3", revenue: 4500 },
];

const userGrowthData = [
  { month: "M1", users: 0.5 },
  { month: "M3", users: 2 },
  { month: "M6", users: 8 },
  { month: "M12", users: 50 },
  { month: "M18", users: 150 },
  { month: "M24", users: 300 },
  { month: "M36", users: 1000 },
];

const revMix = [
  { name: "Premium subscriptions", value: 45, color: C.forest },
  { name: "Transport SaaS", value: 30, color: C.leaf },
  { name: "Driver verification", value: 15, color: C.gold },
  { name: "Emergency partnerships", value: 10, color: C.amber },
];

const fundAlloc = [
  { name: "Product & Engineering", value: 40, color: C.forest },
  { name: "Sales & Marketing", value: 25, color: C.leaf },
  { name: "Operations", value: 20, color: C.gold },
  { name: "Legal & Compliance", value: 10, color: C.amber },
  { name: "Reserve", value: 5, color: C.slate },
];

const challenges = [
  { name: "Driver adoption", impact: 5, prob: 4, mitigation: "Free verification + passenger matching as an early driver incentive" },
  { name: "Trust & verification", impact: 5, prob: 3, mitigation: "NIN + driver's license + vehicle document verification flow built into onboarding" },
  { name: "Battery & data drain", impact: 3, prob: 4, mitigation: "Smart tracking: 2-minute location updates instead of continuous GPS streaming" },
  { name: "Liability exposure", impact: 5, prob: 2, mitigation: "Clear ToS, industry-standard indemnity clauses, explicit safety disclaimer from signup" },
  { name: "Privacy concerns", impact: 3, prob: 3, mitigation: "Share-only-with-named-contacts model; location auto-expires on arrival" },
];

const gtmPhases = [
  {
    label: "Phase 1", name: "University launch", period: "Months 1–6", target: "50K users",
    Icon: Users, color: C.forest,
    desc: "Launch in Ibadan — home to UI, Polytechnic Ibadan, and LCU. Partner with student unions and NANS. Student travelers are high-frequency, social, and tech-native.",
  },
  {
    label: "Phase 2", name: "Transport operators", period: "Months 7–18", target: "300K users",
    Icon: Truck, color: C.leaf,
    desc: "Package a B2B SaaS offering for GIGM, GUO, ABC Transport. Fleet tracking dashboard, incident management, and passenger safety reports for each operator.",
  },
  {
    label: "Phase 3", name: "Pan-African expansion", period: "Months 19–36", target: "1M+ users",
    Icon: Globe, color: C.gold,
    desc: "Expand to Ghana, Cameroon, and Kenya using the same playbook. Adapt for local languages and payment systems — MTN MoMo, M-Pesa, and Orange Money.",
  },
];

const possibilities = [
  { Icon: Bell, title: "Insurance integration", desc: "Convoy trip data becomes a risk signal. Partner with insurers to offer per-trip micro-insurance directly in the app." },
  { Icon: Radio, title: "Emergency alert network", desc: "A network of 1M+ active travelers reporting hazards in real time becomes a national road safety intelligence layer." },
  { Icon: Award, title: "Driver reputation economy", desc: "Verified driver scores become professional credentials. Good drivers get more passengers, better rates, and operator contracts." },
  { Icon: TrendingUp, title: "Logistics corridor", desc: "Cargo can be tracked on the same infrastructure. B2B logistics tracking for the informal sector becomes a natural extension." },
];

// ── Shared UI components ──────────────────────────────────────────────────────
const SectionLabel = ({ text, color = C.forest }) => (
  <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color, marginBottom: 6 }}>
    {text}
  </div>
);

const Heading = ({ children, sub }) => (
  <div style={{ marginBottom: sub ? 8 : 24 }}>
    <h2 style={{ fontSize: 22, fontWeight: 700, color: C.ink, margin: 0, lineHeight: 1.2 }}>{children}</h2>
    {sub && <p style={{ fontSize: 15, color: C.slate, margin: "8px 0 24px", lineHeight: 1.7 }}>{sub}</p>}
  </div>
);

const Dots = ({ value, max = 5, color }) => (
  <div style={{ display: "flex", gap: 3 }}>
    {Array.from({ length: max }, (_, i) => (
      <div key={i} style={{
        width: 7, height: 7, borderRadius: "50%",
        background: i < value ? color : C.border,
      }} />
    ))}
  </div>
);

const NigeriaRouteMap = () => (
  <svg viewBox="0 0 320 200" width="100%" style={{ borderRadius: 12, overflow: "visible" }}>
    {/* Background */}
    <rect width="320" height="200" rx="12" fill={C.mintTint} />
    {/* Route lines */}
    <g stroke={C.leafMid} strokeWidth="1.5" strokeDasharray="5 3" fill="none" opacity="0.7">
      <path d="M 72 148 Q 90 130 100 108" /> {/* Lagos → Ibadan */}
      <path d="M 100 108 Q 140 100 178 98" /> {/* Ibadan → Abuja */}
      <path d="M 72 148 Q 130 150 185 160" /> {/* Lagos → Port Harcourt */}
      <path d="M 178 98 Q 200 130 185 160" /> {/* Abuja → Port Harcourt */}
      <path d="M 100 108 Q 115 138 130 148" /> {/* Ibadan → Benin */}
      <path d="M 178 98 Q 165 60 155 40" /> {/* Abuja → Kano */}
    </g>
    {/* Animated convoy dots on Lagos–Ibadan route */}
    <circle r="4" fill={C.amber}>
      <animateMotion dur="3s" repeatCount="indefinite">
        <mpath href="#route1" />
      </animateMotion>
    </circle>
    <defs>
      <path id="route1" d="M 72 148 Q 90 130 100 108" />
    </defs>
    {/* City dots and labels */}
    {[
      { x: 72,  y: 148, name: "Lagos",         size: 8, color: C.forest },
      { x: 100, y: 108, name: "Ibadan",         size: 6, color: C.leaf },
      { x: 178, y: 98,  name: "Abuja",          size: 7, color: C.forest },
      { x: 185, y: 160, name: "Port Harcourt",  size: 6, color: C.leaf },
      { x: 130, y: 148, name: "Benin City",     size: 5, color: C.leafMid },
      { x: 155, y: 40,  name: "Kano",           size: 5, color: C.leafMid },
    ].map(city => (
      <g key={city.name}>
        <circle cx={city.x} cy={city.y} r={city.size} fill={city.color} opacity="0.85" />
        <circle cx={city.x} cy={city.y} r={city.size + 3} fill={city.color} opacity="0.15" />
        <text x={city.x + city.size + 5} y={city.y + 4} fontSize="9" fill={C.slate}
          fontFamily="system-ui, sans-serif">{city.name}</text>
      </g>
    ))}
    {/* Legend */}
    <g>
      <circle cx="20" cy="185" r="4" fill={C.amber} />
      <text x="28" y="189" fontSize="8" fill={C.slate} fontFamily="system-ui, sans-serif">Live convoy</text>
    </g>
  </svg>
);

const PhoneMockup = ({ product }) => (
  <div style={{
    background: C.ink, borderRadius: 24, padding: "12px 8px 16px",
    width: 140, margin: "0 auto",
    boxShadow: "0 8px 24px rgba(0,0,0,0.15)"
  }}>
    <div style={{ background: C.white, borderRadius: 16, overflow: "hidden" }}>
      {/* Status bar */}
      <div style={{ background: product === "shield" ? C.forest : C.gold, padding: "8px 10px 6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 8, color: C.white, fontWeight: 600 }}>CONVOY</div>
        <div style={{ fontSize: 7, color: "rgba(255,255,255,0.8)" }}>9:41</div>
      </div>
      {/* Screen content */}
      {product === "shield" ? (
        <div style={{ padding: "10px 8px" }}>
          <div style={{ fontSize: 8, fontWeight: 600, color: C.ink, marginBottom: 6 }}>Active journey</div>
          {/* Map placeholder */}
          <div style={{ background: C.mint, borderRadius: 6, height: 55, marginBottom: 6, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", width: "100%", height: "100%" }}>
              <svg viewBox="0 0 124 55" width="100%" height="100%">
                <path d="M 20 45 Q 40 35 60 28 Q 80 20 104 18" stroke={C.leafMid} strokeWidth="1.5" fill="none" strokeDasharray="3 2" />
                <circle cx="20" cy="45" r="3" fill={C.leaf} />
                <circle cx="104" cy="18" r="3" fill={C.forest} />
                <circle cx="60" cy="28" r="4" fill={C.amber} />
                <circle cx="60" cy="28" r="7" fill={C.amber} opacity="0.2" />
              </svg>
            </div>
          </div>
          <div style={{ background: C.mintTint, borderRadius: 5, padding: "5px 6px", marginBottom: 5 }}>
            <div style={{ fontSize: 7, color: C.slate }}>Destination</div>
            <div style={{ fontSize: 8, fontWeight: 600, color: C.forest }}>Lagos — ETA 1h 23m</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
            <div style={{ background: C.mint, borderRadius: 5, padding: 5, textAlign: "center" }}>
              <div style={{ fontSize: 7, color: C.slate }}>Speed</div>
              <div style={{ fontSize: 9, fontWeight: 600, color: C.forest }}>92 km/h</div>
            </div>
            <div style={{ background: C.honey, borderRadius: 5, padding: 5, textAlign: "center" }}>
              <div style={{ fontSize: 7, color: C.slate }}>Family watching</div>
              <div style={{ fontSize: 9, fontWeight: 600, color: C.gold }}>3 people</div>
            </div>
          </div>
          <div style={{ background: C.red, borderRadius: 5, padding: "6px", textAlign: "center", marginTop: 5 }}>
            <div style={{ fontSize: 8, color: C.white, fontWeight: 600 }}>SOS</div>
          </div>
        </div>
      ) : (
        <div style={{ padding: "10px 8px" }}>
          <div style={{ fontSize: 8, fontWeight: 600, color: C.ink, marginBottom: 6 }}>Convoy on route</div>
          <div style={{ fontSize: 7, color: C.slate, marginBottom: 8 }}>Ibadan → Lagos • Today 7:00 AM</div>
          {[
            { name: "GUO Bus 4", status: "Departed", color: C.forest },
            { name: "ABC Express", status: "Boarding", color: C.gold },
            { name: "Peace Mass", status: "In 15 min", color: C.slate },
          ].map(bus => (
            <div key={bus.name} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "5px 0", borderBottom: `0.5px solid ${C.border}`
            }}>
              <div style={{ fontSize: 7, color: C.ink }}>{bus.name}</div>
              <div style={{ fontSize: 7, color: bus.color, fontWeight: 600 }}>{bus.status}</div>
            </div>
          ))}
          <div style={{ background: C.gold, borderRadius: 5, padding: "6px", textAlign: "center", marginTop: 8 }}>
            <div style={{ fontSize: 8, color: C.white, fontWeight: 600 }}>Join convoy</div>
          </div>
        </div>
      )}
    </div>
  </div>
);

// ── Main component ─────────────────────────────────────────────────────────────
const NAV = ["Overview", "Problem", "Solution", "Market", "Revenue", "Financials", "Possibilities", "Challenges", "Go-to-Market", "The Ask"];

export default function ConvoyBusinessPlan() {
  const [active, setActive] = useState("Overview");

  const scrollTo = (section) => {
    const el = document.getElementById(section.toLowerCase().replace(/[\s/]+/g, "-"));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(section);
  };

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", background: C.white, color: C.ink, lineHeight: 1 }}>

      {/* ── Sticky nav ──────────────────────────────────────────────────────── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(255,255,255,0.97)",
        borderBottom: `1px solid ${C.border}`,
        padding: "8px 16px",
      }}>
        <div style={{ display: "flex", gap: 4, overflowX: "auto", paddingBottom: 2 }}>
          {NAV.map(s => (
            <button key={s} onClick={() => scrollTo(s)} style={{
              padding: "6px 13px", borderRadius: 20, border: "none",
              background: active === s ? C.forest : "transparent",
              color: active === s ? C.white : C.slate,
              fontSize: 11, fontWeight: 500, cursor: "pointer", whiteSpace: "nowrap",
            }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          1. OVERVIEW
      ═══════════════════════════════════════════════════════════════════════ */}
      <div id="overview" style={{ background: C.forest, padding: "48px 24px 40px", color: C.white }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <div style={{ width: 44, height: 44, borderRadius: 10, background: C.gold, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Navigation size={20} color={C.white} />
          </div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.3px" }}>CONVOY</div>
            <div style={{ fontSize: 11, opacity: 0.6 }}>Business Plan — 2025</div>
          </div>
        </div>

        <h1 style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.2, margin: "0 0 12px", letterSpacing: "-0.5px" }}>
          Intercity travel safety<br />for 54 million Nigerians
        </h1>
        <p style={{ fontSize: 15, opacity: 0.75, margin: "0 0 32px", lineHeight: 1.7, maxWidth: 480 }}>
          Convoy is a verified journey-tracking and digital-convoy platform.
          Passengers share live trips with family. Families breathe.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { label: "Addressable market",    value: "$2.5B",  sub: "Nigeria intercity travel" },
            { label: "Year-3 target users",   value: "1M+",   sub: "Passengers & drivers" },
            { label: "Year-3 projected ARR",  value: "₦4.5B", sub: "Conservative model" },
            { label: "Seed round ask",        value: "₦150M", sub: "18-month runway" },
          ].map(s => (
            <div key={s.label} style={{
              background: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "16px",
              border: "0.5px solid rgba(255,255,255,0.12)"
            }}>
              <div style={{ fontSize: 10, opacity: 0.55, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.4px" }}>{s.label}</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: 10, opacity: 0.5, marginTop: 3 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tagline strip */}
      <div style={{ background: C.gold, padding: "10px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.white, letterSpacing: "0.3px" }}>
          "Move together. Arrive safely."
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          2. PROBLEM
      ═══════════════════════════════════════════════════════════════════════ */}
      <div id="problem" style={{ padding: "40px 24px" }}>
        <SectionLabel text="The problem" />
        <Heading sub="Every night, millions of Nigerians board intercity buses with no way for their families to track them. Three hours of silence becomes panic.">
          Families worry. Passengers disappear into silence.
        </Heading>

        {/* Nigeria route map */}
        <div style={{ marginBottom: 24 }}>
          <NigeriaRouteMap />
          <div style={{ fontSize: 11, color: C.slate, textAlign: "center", marginTop: 6 }}>Major intercity routes — zero live-tracking infrastructure today</div>
        </div>

        <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
          {[
            { Icon: AlertTriangle, stat: "26,000+", label: "Road deaths per year in Nigeria", source: "WHO 2023", color: C.red },
            { Icon: Smartphone,   stat: "54%",      label: "Nigerians own smartphones — and growing", source: "Statista 2024", color: C.forest },
            { Icon: TrendingUp,   stat: "₦2.5B+",   label: "Spent on intercity transport annually", source: "Industry estimate", color: C.gold },
            { Icon: Shield,       stat: "0",         label: "Live-tracking apps built for African intercity travel", source: "Market audit 2025", color: C.slate },
          ].map(({ Icon, stat, label, source, color }) => (
            <div key={stat} style={{
              display: "flex", alignItems: "center", gap: 14,
              background: C.cloud, borderRadius: 12, padding: "13px 16px",
              borderLeft: `3px solid ${color}`
            }}>
              <Icon size={18} color={color} style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color, lineHeight: 1 }}>{stat}</div>
                <div style={{ fontSize: 12, color: C.ink, marginTop: 3 }}>{label}</div>
                <div style={{ fontSize: 10, color: C.slate, marginTop: 2 }}>{source}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: C.mintTint, borderLeft: `3px solid ${C.forest}`, borderRadius: "0 12px 12px 0", padding: "14px 18px" }}>
          <p style={{ fontSize: 14, fontStyle: "italic", color: C.ink, margin: 0, lineHeight: 1.7 }}>
            "My daughter is traveling tonight. I hope she arrives safely."
          </p>
          <p style={{ fontSize: 11, color: C.slate, margin: "5px 0 0" }}>
            A worry shared by 15 million Nigerian parents every single day.
          </p>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          3. SOLUTION
      ═══════════════════════════════════════════════════════════════════════ */}
      <div id="solution" style={{ padding: "0 24px 40px", background: C.cloud }}>
        <div style={{ paddingTop: 40 }}>
          <SectionLabel text="The solution" />
          <Heading sub="Convoy solves two connected problems — passenger safety monitoring and collective trip intelligence — in a single platform.">
            Two products. One platform.
          </Heading>
        </div>

        {/* Product 1: Journey Shield */}
        <div style={{ background: C.mintTint, borderRadius: 16, padding: "20px", marginBottom: 16, border: `0.5px solid ${C.forest}30` }}>
          <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: C.forest, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Shield size={16} color={C.white} />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: C.forest }}>Journey Shield</div>
                  <div style={{ fontSize: 11, color: C.slate }}>Verified trip tracking for passengers</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: C.ink, lineHeight: 1.7, margin: "0 0 14px" }}>
                Before departure, a passenger generates a journey link. Family members receive live location, ETA, and route alerts.
                If the journey deviates or goes silent, trusted contacts are notified instantly.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 12px" }}>
                {["Live GPS tracking", "ETA to destination", "Route deviation alerts", "SOS / panic button", "Auto-arrival notification", "Journey history"].map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.ink }}>
                    <CheckCircle size={11} color={C.forest} style={{ flexShrink: 0 }} />
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ flexShrink: 0 }}>
              <PhoneMockup product="shield" />
            </div>
          </div>
        </div>

        {/* Product 2: Digital Convoy */}
        <div style={{ background: C.honey, borderRadius: 16, padding: "20px", border: `0.5px solid ${C.gold}30` }}>
          <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: C.gold, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Truck size={16} color={C.white} />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: C.gold }}>Digital Convoy</div>
                  <div style={{ fontSize: 11, color: C.slate }}>Group travel coordination across vehicles</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: C.ink, lineHeight: 1.7, margin: "0 0 14px" }}>
                Drivers and passengers on the same route coordinate departure windows. Ten buses traveling Ibadan–Lagos
                between 7–8AM move as a visible, trackable group — creating shared safety through collective presence.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 12px" }}>
                {["Route-based grouping", "Driver reputation scores", "Route hazard alerts", "Robbery / incident reports", "Convoy departure windows", "Verified driver profiles"].map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: C.ink }}>
                    <CheckCircle size={11} color={C.gold} style={{ flexShrink: 0 }} />
                    {f}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ flexShrink: 0 }}>
              <PhoneMockup product="convoy" />
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          4. MARKET
      ═══════════════════════════════════════════════════════════════════════ */}
      <div id="market" style={{ padding: "40px 24px" }}>
        <SectionLabel text="Market analysis" />
        <Heading sub="Intercity road transport is the backbone of Sub-Saharan Africa's economy. No digital safety layer exists today.">
          A massive, underpenetrated market.
        </Heading>

        {[
          { label: "TAM — Sub-Saharan Africa intercity travel", desc: "All surface transport across the region",        value: "$15B",  pct: 100, color: C.leafMid },
          { label: "SAM — Nigerian intercity passengers (smartphone owners)", desc: "Directly serviceable population today", value: "$2.5B", pct: 67,  color: C.forest },
          { label: "SOM — Reachable within 3 years",            desc: "At current plan and projections",               value: "$45M",  pct: 18,  color: C.gold },
        ].map(item => (
          <div key={item.label} style={{ marginBottom: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 6 }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{item.label}</div>
                <div style={{ fontSize: 11, color: C.slate }}>{item.desc}</div>
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: item.color, marginLeft: 12, flexShrink: 0 }}>{item.value}</div>
            </div>
            <div style={{ background: C.border, borderRadius: 6, height: 10, overflow: "hidden" }}>
              <div style={{ width: `${item.pct}%`, height: "100%", background: item.color, borderRadius: 6 }} />
            </div>
          </div>
        ))}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 16 }}>
          {[
            { v: "54M",  l: "Smartphone users in Nigeria" },
            { v: "150M+",l: "Intercity trips per year" },
            { v: "35%",  l: "Annual smartphone adoption growth" },
          ].map(s => (
            <div key={s.l} style={{ background: C.mintTint, borderRadius: 10, padding: "14px 10px", textAlign: "center" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: C.forest }}>{s.v}</div>
              <div style={{ fontSize: 10, color: C.slate, lineHeight: 1.4, marginTop: 4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          5. REVENUE MODEL
      ═══════════════════════════════════════════════════════════════════════ */}
      <div id="revenue" style={{ padding: "0 24px 40px", background: C.cloud }}>
        <div style={{ paddingTop: 40 }}>
          <SectionLabel text="Business model" />
          <Heading sub="Convoy monetizes at every level — individual passengers, families, drivers, and fleet operators.">
            Four revenue streams.
          </Heading>
        </div>

        {[
          { name: "Passenger premium",       price: "₦2,000 / month",  Icon: Users,  color: C.forest, tier: "Consumer",   desc: "Family tracking, journey history, SOS alerts, and priority support." },
          { name: "Transport company SaaS",  price: "₦50,000 / month", Icon: Truck,  color: C.leaf,   tier: "B2B",        desc: "Fleet dashboard, driver scoring, incident management, and safety reports." },
          { name: "Driver verification",     price: "₦5,000 one-time", Icon: Award,  color: C.gold,   tier: "Marketplace",desc: "NIN + license + vehicle check. Verified badge. Annual renewal required." },
          { name: "Emergency partnerships",  price: "Revenue share",   Icon: Bell,   color: C.amber,  tier: "Partnership",desc: "Integration fees from insurance, roadside assistance, and emergency services." },
        ].map(s => (
          <div key={s.name} style={{
            display: "flex", gap: 14, padding: "14px 16px",
            background: C.white, borderRadius: 12, marginBottom: 10,
            borderLeft: `3px solid ${s.color}`
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 9,
              background: `${s.color}18`,
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
            }}>
              <s.Icon size={17} color={s.color} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</div>
                <div style={{ fontSize: 11, color: s.color, fontWeight: 600, marginLeft: 8, flexShrink: 0 }}>{s.price}</div>
              </div>
              <div style={{ fontSize: 10, marginBottom: 4 }}>
                <span style={{ background: `${s.color}18`, color: s.color, padding: "1px 6px", borderRadius: 4, fontWeight: 600 }}>{s.tier}</span>
              </div>
              <div style={{ fontSize: 12, color: C.slate, lineHeight: 1.5 }}>{s.desc}</div>
            </div>
          </div>
        ))}

        {/* Revenue mix pie */}
        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Projected revenue mix — Year 3</div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={revMix} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {revMix.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip formatter={v => `${v}%`} contentStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {revMix.map(item => (
              <div key={item.name} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 11 }}>
                <div style={{ width: 10, height: 10, borderRadius: 2, background: item.color, flexShrink: 0 }} />
                <span style={{ color: C.slate }}>{item.name}</span>
                <span style={{ fontWeight: 700, color: C.ink, marginLeft: "auto" }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          6. FINANCIALS
      ═══════════════════════════════════════════════════════════════════════ */}
      <div id="financials" style={{ padding: "40px 24px" }}>
        <SectionLabel text="Financial projections" />
        <Heading sub="Conservative model: 0.1% market penetration in year 1, scaling to 2% by year 3. All figures in Nigerian naira.">
          Three-year growth model.
        </Heading>

        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Annual revenue (₦ millions)</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={revenueData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
            <XAxis dataKey="year" tick={{ fontSize: 12, fill: C.slate }} />
            <YAxis tick={{ fontSize: 11, fill: C.slate }} tickFormatter={v => `₦${v}M`} />
            <Tooltip formatter={v => [`₦${v}M`, "Revenue"]} contentStyle={{ fontSize: 12 }} />
            <Bar dataKey="revenue" fill={C.forest} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        <div style={{ fontSize: 13, fontWeight: 600, margin: "28px 0 8px" }}>User growth (thousands)</div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={userGrowthData} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: C.slate }} />
            <YAxis tick={{ fontSize: 11, fill: C.slate }} tickFormatter={v => v >= 1000 ? `${v / 1000}M` : `${v}K`} />
            <Tooltip formatter={v => [v >= 1000 ? `${(v / 1000).toFixed(1)}M` : `${v}K`, "Users"]} contentStyle={{ fontSize: 12 }} />
            <Area type="monotone" dataKey="users" stroke={C.gold} fill={C.honey} strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 24 }}>
          {[
            { l: "Year 1 ARR",  v: "₦180M" }, { l: "Year 2 ARR",  v: "₦1.2B"  }, { l: "Year 3 ARR",  v: "₦4.5B" },
            { l: "Year 1 users",v: "50K"   }, { l: "Year 2 users",v: "300K"   }, { l: "Year 3 users",v: "1M+"   },
          ].map(m => (
            <div key={m.l} style={{ background: C.mintTint, borderRadius: 10, padding: "12px", textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.forest }}>{m.v}</div>
              <div style={{ fontSize: 10, color: C.slate, marginTop: 4 }}>{m.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          7. POSSIBILITIES
      ═══════════════════════════════════════════════════════════════════════ */}
      <div id="possibilities" style={{ padding: "0 24px 40px", background: C.mintTint }}>
        <div style={{ paddingTop: 40 }}>
          <SectionLabel text="Future possibilities" />
          <Heading sub="The tracking infrastructure Convoy builds has compounding value. Here is what it enables beyond the core product.">
            This is bigger than a tracking app.
          </Heading>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          {possibilities.map(({ Icon, title, desc }) => (
            <div key={title} style={{ background: C.white, borderRadius: 12, padding: "16px", display: "flex", gap: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: C.mintTint, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={18} color={C.forest} />
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{title}</div>
                <div style={{ fontSize: 12, color: C.slate, lineHeight: 1.6 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          8. CHALLENGES
      ═══════════════════════════════════════════════════════════════════════ */}
      <div id="challenges" style={{ padding: "40px 24px" }}>
        <SectionLabel text="Challenges & risks" color={C.red} />
        <Heading sub="Five critical risks, all addressed directly in the product and operations roadmap.">
          Known risks. Clear responses.
        </Heading>

        {/* Legend */}
        <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: C.slate }}>
            <Dots value={5} color={C.red} /> <span>Impact</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: C.slate }}>
            <Dots value={5} color={C.gold} /> <span>Probability</span>
          </div>
        </div>

        {challenges.map((item, i) => (
          <div key={i} style={{ background: C.cloud, borderRadius: 12, padding: "14px 16px", marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</div>
              <div style={{ display: "flex", gap: 14, flexShrink: 0, marginLeft: 12 }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 9, color: C.slate, marginBottom: 3 }}>Impact</div>
                  <Dots value={item.impact} color={C.red} />
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 9, color: C.slate, marginBottom: 3 }}>Probability</div>
                  <Dots value={item.prob} color={C.gold} />
                </div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: C.slate, lineHeight: 1.6 }}>
              <span style={{ fontWeight: 600, color: C.ink }}>Mitigation: </span>{item.mitigation}
            </div>
          </div>
        ))}
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          9. GO-TO-MARKET
      ═══════════════════════════════════════════════════════════════════════ */}
      <div id="go-to-market" style={{ padding: "0 24px 40px", background: C.cloud }}>
        <div style={{ paddingTop: 40 }}>
          <SectionLabel text="Go-to-market strategy" />
          <Heading sub="Convoy launches in Ibadan — 3.5 million people, six major universities, and daily intercity traffic to Lagos.">
            Start focused. Then expand.
          </Heading>
        </div>

        {gtmPhases.map((phase, i) => (
          <div key={i} style={{ display: "flex", gap: 16, marginBottom: 20 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: phase.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <phase.Icon size={18} color={C.white} />
              </div>
              {i < gtmPhases.length - 1 && (
                <div style={{ width: 1, background: C.border, flex: 1, marginTop: 8 }} />
              )}
            </div>
            <div style={{ paddingBottom: i < gtmPhases.length - 1 ? 16 : 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{phase.label}: {phase.name}</div>
                <div style={{ fontSize: 10, color: phase.color, background: `${phase.color}18`, padding: "2px 7px", borderRadius: 4, fontWeight: 600 }}>
                  {phase.target}
                </div>
              </div>
              <div style={{ fontSize: 11, color: phase.color, fontWeight: 600, marginBottom: 6 }}>{phase.period}</div>
              <div style={{ fontSize: 13, color: C.slate, lineHeight: 1.6 }}>{phase.desc}</div>
            </div>
          </div>
        ))}

        {/* What we need */}
        <div style={{ background: C.white, borderRadius: 14, padding: "18px 16px", marginTop: 8 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>What we need to execute</div>
          {[
            { Icon: Smartphone, need: "Core engineering team", detail: "2 mobile engineers (iOS + Android), 1 backend, 1 DevOps" },
            { Icon: MapPin,     need: "On-the-ground team in Ibadan", detail: "2 operations staff for driver onboarding and university partnerships" },
            { Icon: Zap,        need: "Verification infrastructure", detail: "NIN API access, FRSC integration, and a vetted logistics partner" },
            { Icon: Globe,      need: "Legal and compliance setup", detail: "Privacy policy, ToS, NCC compliance, and data residency in Nigeria" },
          ].map(({ Icon, need, detail }) => (
            <div key={need} style={{ display: "flex", gap: 12, marginBottom: 12 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: C.mintTint, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={15} color={C.forest} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{need}</div>
                <div style={{ fontSize: 12, color: C.slate, lineHeight: 1.5 }}>{detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          10. THE ASK
      ═══════════════════════════════════════════════════════════════════════ */}
      <div id="the-ask" style={{ padding: "40px 24px 60px" }}>
        <SectionLabel text="Investment ask" color={C.gold} />
        <Heading sub="An 18-month runway to reach 50,000 active users and prove the model before a Series A.">
          Raising ₦150M seed round.
        </Heading>

        {/* Raise amount card */}
        <div style={{ background: C.forest, borderRadius: 20, padding: "26px 22px", color: C.white, marginBottom: 24 }}>
          <div style={{ fontSize: 10, opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>Total raise</div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-1px" }}>₦150,000,000</div>
          <div style={{ fontSize: 13, opacity: 0.7, marginTop: 4 }}>Seed round — 18-month runway</div>
        </div>

        {/* Fund allocation */}
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Use of funds</div>
        {fundAlloc.map(item => (
          <div key={item.name} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.color, flexShrink: 0 }} />
            <div style={{ flex: 1, fontSize: 13 }}>{item.name}</div>
            <div style={{ width: `${item.value * 1.8}px`, height: 6, background: item.color, borderRadius: 3, minWidth: 10 }} />
            <div style={{ fontSize: 12, fontWeight: 700, color: item.color, minWidth: 30, textAlign: "right" }}>{item.value}%</div>
          </div>
        ))}

        {/* Milestones */}
        <div style={{ marginTop: 28, fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Key milestones</div>
        {[
          { period: "Month 1–2",  text: "MVP live in Ibadan with 50 verified drivers and first passenger users" },
          { period: "Month 3–6",  text: "University partnership rollout — UI, Polytechnic Ibadan, and LCU" },
          { period: "Month 7–12", text: "First transport company SaaS deal — GIGM or GUO" },
          { period: "Month 13–18",text: "50K active users, ₦180M ARR — Series A ready" },
        ].map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 12, marginBottom: 14 }}>
            <div style={{
              background: C.mintTint, color: C.forest, fontSize: 10, fontWeight: 600,
              padding: "4px 7px", borderRadius: 6, whiteSpace: "nowrap",
              alignSelf: "flex-start", minWidth: 68, textAlign: "center"
            }}>{m.period}</div>
            <div style={{ fontSize: 13, color: C.ink, lineHeight: 1.6, paddingTop: 3 }}>{m.text}</div>
          </div>
        ))}

        {/* Closing CTA */}
        <div style={{ background: C.mintTint, borderRadius: 16, padding: "22px 24px", textAlign: "center", marginTop: 28, border: `1px solid ${C.forest}25` }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: C.forest, marginBottom: 4 }}>
            This plan is complete. Next: the product.
          </div>
          <div style={{ fontSize: 13, color: C.slate }}>
            Phase 2 — App screens, UX flows, and feature roadmap with full product manager walkthrough.
          </div>
        </div>
      </div>
    </div>
  );
}
