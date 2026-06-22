import { useState } from "react";
import {
  ChevronLeft, ChevronRight, Shield, Truck, Users, MapPin,
  Bell, Navigation, TrendingUp, Award, CheckCircle, AlertTriangle,
  Clock, Zap, Phone, Share2, Star, Radio, Search, Plus,
  ArrowRight, User, Settings, Lock, Eye, MessageCircle, Wifi,
} from "lucide-react";

// ── Color tokens ──────────────────────────────────────────────────────────────
const C = {
  forest:   "#0B5C42",
  leaf:     "#1D9E75",
  leafMid:  "#5DCAA5",
  mint:     "#D4F5E5",
  mintTint: "#E8FAF3",
  gold:     "#CA8A04",
  honey:    "#FEF3C7",
  amber:    "#F59E0B",
  ink:      "#111827",
  slate:    "#64748B",
  cloud:    "#F8FAFC",
  light:    "#F1F5F9",
  border:   "#E2E8F0",
  white:    "#FFFFFF",
  red:      "#DC2626",
  redTint:  "#FEF2F2",
  mapBg:    "#E4EBE8",
  mapRoad:  "#FFFFFF",
};

// ── Global nav tabs ───────────────────────────────────────────────────────────
const TABS = ["Personas", "Screens", "Flows", "Roadmap", "Metrics", "Stack"];

// ═════════════════════════════════════════════════════════════════════════════
// PHONE FRAME COMPONENT
// ═════════════════════════════════════════════════════════════════════════════
const PhoneFrame = ({ children, barColor = C.forest }) => (
  <div style={{
    width: 215, margin: "0 auto",
    background: "#1A1A1A", borderRadius: 40,
    padding: "9px 5px 13px",
    boxShadow: "0 24px 60px rgba(0,0,0,0.28)",
  }}>
    <div style={{ height: 9, display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 2 }}>
      <div style={{ width: 52, height: 5, background: "#2a2a2a", borderRadius: 3 }} />
    </div>
    <div style={{ background: C.white, borderRadius: 30, overflow: "hidden" }}>
      <div style={{ background: barColor, padding: "5px 13px 4px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 8, color: C.white, fontWeight: 700 }}>9:41</span>
        <span style={{ fontSize: 8, color: "rgba(255,255,255,0.7)", letterSpacing: 1 }}>◉ ▾ ▮▮▮</span>
      </div>
      {children}
    </div>
  </div>
);

// ── Bottom navigation bar ────────────────────────────────────────────────────
const BottomBar = ({ active }) => {
  const items = [
    { Icon: Navigation, label: "Home" },
    { Icon: Shield, label: "Journey" },
    { Icon: Radio, label: "Convoy" },
    { Icon: User, label: "Profile" },
  ];
  return (
    <div style={{ display: "flex", borderTop: `0.5px solid ${C.border}`, padding: "5px 0 3px", background: C.white }}>
      {items.map(({ Icon, label }, i) => (
        <div key={label} style={{ flex: 1, textAlign: "center" }}>
          <Icon size={14} color={i === active ? C.forest : C.border} style={{ display: "block", margin: "0 auto 2px" }} />
          <div style={{ fontSize: 7, color: i === active ? C.forest : C.slate, fontWeight: i === active ? 600 : 400 }}>{label}</div>
        </div>
      ))}
    </div>
  );
};

// ── Mini map SVG ─────────────────────────────────────────────────────────────
const MiniMap = ({ convoy = false }) => (
  <svg viewBox="0 0 205 100" width="100%" style={{ display: "block", background: C.mapBg }}>
    <rect width="205" height="100" fill={C.mapBg} />
    <g stroke={C.mapRoad} strokeWidth="5" fill="none">
      <line x1="0" y1="60" x2="205" y2="60" />
      <line x1="0" y1="30" x2="205" y2="30" />
      <line x1="55" y1="0" x2="55" y2="100" />
      <line x1="115" y1="0" x2="115" y2="100" />
      <line x1="170" y1="0" x2="170" y2="100" />
    </g>
    {/* Route highlight */}
    <path d="M 15 60 L 55 60 L 55 30 L 115 30 L 115 50 L 170 50 L 170 30"
      stroke={C.forest} strokeWidth="2.5" fill="none" strokeDasharray="5 2.5" opacity="0.85" />
    {/* Start */}
    <circle cx="15" cy="60" r="4.5" fill={C.leaf} />
    {/* End */}
    <circle cx="170" cy="30" r="4.5" fill={C.forest} />
    {/* Convoy vehicles */}
    {convoy ? (
      <>
        {[{ x: 55, y: 30, c: C.forest }, { x: 85, y: 30, c: C.leaf }, { x: 110, y: 30, c: C.gold }, { x: 115, y: 50, c: C.leafMid }].map(({ x, y, c }, i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill={c} opacity="0.9" />
            <circle cx={x} cy={y} r="9" fill={c} opacity="0.15" />
          </g>
        ))}
      </>
    ) : (
      /* Solo vehicle with pulse */
      <>
        <circle cx="115" cy="50" r="5.5" fill={C.gold}>
          <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="115" cy="50" r="11" fill={C.gold} opacity="0.2">
          <animate attributeName="r" values="8;14;8" dur="2s" repeatCount="indefinite" />
        </circle>
      </>
    )}
  </svg>
);

// ═════════════════════════════════════════════════════════════════════════════
// PASSENGER SCREENS
// ═════════════════════════════════════════════════════════════════════════════
const PassengerHome = () => (
  <div style={{ background: C.white, minHeight: 380 }}>
    <div style={{ padding: "14px 14px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 9, color: C.slate }}>Good morning</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: C.ink }}>Amaka</div>
        </div>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.mintTint, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Bell size={12} color={C.forest} />
        </div>
      </div>

      {/* Convoy alert */}
      <div style={{ background: C.honey, borderRadius: 10, padding: "10px 12px", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 9, fontWeight: 700, color: "#92400E" }}>Convoy forming now</div>
          <div style={{ fontSize: 8, color: "#B45309", marginTop: 1 }}>Ibadan → Lagos • 6 vehicles</div>
        </div>
        <div style={{ background: C.gold, borderRadius: 7, padding: "4px 8px" }}>
          <span style={{ fontSize: 8, color: C.white, fontWeight: 700 }}>Join</span>
        </div>
      </div>

      {/* Start journey CTA */}
      <div style={{ background: C.forest, borderRadius: 12, padding: "14px 13px", marginBottom: 14 }}>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.65)", marginBottom: 5 }}>Ready to travel?</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.white, marginBottom: 10 }}>Start a safe journey</div>
        <div style={{ background: "rgba(255,255,255,0.14)", borderRadius: 8, padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 9, color: "rgba(255,255,255,0.75)" }}>Where are you going?</span>
          <Search size={10} color="rgba(255,255,255,0.6)" />
        </div>
      </div>

      {/* Safety summary */}
      <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
        {[{ v: "3", l: "Journeys" }, { v: "0", l: "Incidents" }, { v: "4.8", l: "Driver avg" }].map(s => (
          <div key={s.l} style={{ flex: 1, background: C.cloud, borderRadius: 8, padding: "8px 6px", textAlign: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.forest }}>{s.v}</div>
            <div style={{ fontSize: 7, color: C.slate }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 9, fontWeight: 600, marginBottom: 8, color: C.ink }}>Recent journeys</div>
      {[
        { from: "Ibadan", to: "Lagos", date: "Today 6:30AM", status: "Arrived safely" },
        { from: "Lagos", to: "Benin City", date: "Yesterday", status: "Arrived safely" },
      ].map((j, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: `0.5px solid ${C.border}` }}>
          <div>
            <div style={{ fontSize: 9, fontWeight: 600 }}>{j.from} → {j.to}</div>
            <div style={{ fontSize: 8, color: C.slate, marginTop: 1 }}>{j.date}</div>
          </div>
          <div style={{ fontSize: 8, color: C.forest, fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}>
            <CheckCircle size={9} color={C.leaf} />{j.status}
          </div>
        </div>
      ))}
    </div>
    <BottomBar active={0} />
  </div>
);

const CreateJourney = () => (
  <div style={{ background: C.white, minHeight: 380 }}>
    <div style={{ padding: "14px 14px 0" }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.ink, marginBottom: 14 }}>New journey</div>

      {/* From / To */}
      <div style={{ background: C.cloud, borderRadius: 10, padding: "10px 12px", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.leaf, flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 8, color: C.slate }}>From</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: C.ink }}>Your current location</div>
          </div>
        </div>
        <div style={{ width: 0.5, height: 12, background: C.border, marginLeft: 4, marginBottom: 8 }} />
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: 2, background: C.forest, flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 8, color: C.slate }}>To</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: C.gold }}>Lagos (Jibowu)</div>
          </div>
        </div>
      </div>

      {/* Tracking contacts */}
      <div style={{ background: C.mintTint, borderRadius: 10, padding: "10px 12px", marginBottom: 10 }}>
        <div style={{ fontSize: 9, fontWeight: 600, color: C.ink, marginBottom: 7 }}>Who tracks this journey?</div>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {["M", "C"].map((initial, i) => (
            <div key={i} style={{ width: 24, height: 24, borderRadius: "50%", background: i === 0 ? C.forest : C.leaf, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 9, color: C.white, fontWeight: 700 }}>{initial}</span>
            </div>
          ))}
          <div style={{ width: 24, height: 24, borderRadius: "50%", background: C.border, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Plus size={10} color={C.slate} />
          </div>
          <div style={{ fontSize: 8, color: C.forest, marginLeft: 2 }}>+ Add contact</div>
        </div>
      </div>

      {/* Options */}
      <div style={{ marginBottom: 12 }}>
        {[
          { label: "Join nearby convoy", sublabel: "6 vehicles on this route", on: true },
          { label: "Auto-notify on arrival", sublabel: "Alert contacts when you arrive", on: true },
        ].map(opt => (
          <div key={opt.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `0.5px solid ${C.border}` }}>
            <div>
              <div style={{ fontSize: 9, fontWeight: 600 }}>{opt.label}</div>
              <div style={{ fontSize: 8, color: C.slate }}>{opt.sublabel}</div>
            </div>
            <div style={{ width: 26, height: 15, borderRadius: 8, background: opt.on ? C.forest : C.border, display: "flex", alignItems: "center", padding: "0 2px", justifyContent: opt.on ? "flex-end" : "flex-start" }}>
              <div style={{ width: 11, height: 11, borderRadius: "50%", background: C.white }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: C.forest, borderRadius: 10, padding: "10px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <Share2 size={11} color={C.white} />
          <span style={{ fontSize: 10, fontWeight: 700, color: C.white }}>Generate tracking link</span>
        </div>
      </div>
    </div>
  </div>
);

const ActiveJourney = () => (
  <div style={{ background: C.white, minHeight: 380 }}>
    <MiniMap />
    {/* Sheet */}
    <div style={{ padding: "12px 14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 8, color: C.slate }}>En route to</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>Lagos, Jibowu</div>
        </div>
        <div style={{ background: C.mintTint, borderRadius: 8, padding: "4px 8px" }}>
          <div style={{ fontSize: 8, color: C.forest, fontWeight: 600 }}>3 watching</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {[{ v: "1h 23m", l: "ETA" }, { v: "94 km/h", l: "Speed" }, { v: "On route", l: "Status" }].map(s => (
          <div key={s.l} style={{ flex: 1, background: C.cloud, borderRadius: 8, padding: "7px 6px", textAlign: "center" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.forest }}>{s.v}</div>
            <div style={{ fontSize: 7, color: C.slate }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <div style={{ flex: 1, background: C.cloud, borderRadius: 10, padding: "9px 10px", display: "flex", alignItems: "center", gap: 6 }}>
          <Share2 size={12} color={C.forest} />
          <span style={{ fontSize: 9, fontWeight: 600, color: C.forest }}>Share live link</span>
        </div>
        <div style={{ flex: 1, background: C.mintTint, borderRadius: 10, padding: "9px 10px", display: "flex", alignItems: "center", gap: 6 }}>
          <Radio size={12} color={C.leaf} />
          <span style={{ fontSize: 9, fontWeight: 600, color: C.forest }}>In convoy (4)</span>
        </div>
      </div>

      {/* SOS */}
      <div style={{ background: C.red, borderRadius: 12, padding: "12px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <AlertTriangle size={13} color={C.white} />
          <span style={{ fontSize: 11, fontWeight: 700, color: C.white, letterSpacing: "0.5px" }}>SOS — Emergency alert</span>
        </div>
        <div style={{ fontSize: 8, color: "rgba(255,255,255,0.7)", marginTop: 3 }}>Alerts all contacts and nearest convoy vehicles</div>
      </div>
    </div>
    <BottomBar active={1} />
  </div>
);

const ArrivalScreen = () => (
  <div style={{ background: C.white, minHeight: 380, display: "flex", flexDirection: "column" }}>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px 20px" }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", background: C.mintTint, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
        <CheckCircle size={28} color={C.forest} />
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 4 }}>You arrived safely</div>
      <div style={{ fontSize: 10, color: C.slate, marginBottom: 20 }}>Lagos, Jibowu • 2:14 PM</div>

      <div style={{ width: "100%", background: C.mintTint, borderRadius: 10, padding: "12px", marginBottom: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <div style={{ fontSize: 9, color: C.slate }}>Journey duration</div>
          <div style={{ fontSize: 9, fontWeight: 600 }}>2h 14m</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <div style={{ fontSize: 9, color: C.slate }}>Convoy size</div>
          <div style={{ fontSize: 9, fontWeight: 600 }}>4 vehicles</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ fontSize: 9, color: C.slate }}>Contacts notified</div>
          <div style={{ fontSize: 9, fontWeight: 600, color: C.forest }}>Mum, Chidi</div>
        </div>
      </div>

      <div style={{ background: C.honey, borderRadius: 10, padding: "9px 12px", width: "100%", marginBottom: 10 }}>
        <div style={{ fontSize: 9, color: "#B45309" }}>Rate your driver</div>
        <div style={{ display: "flex", gap: 4, marginTop: 5 }}>
          {[1, 2, 3, 4, 5].map(i => (
            <Star key={i} size={14} color={i <= 4 ? C.gold : C.border} fill={i <= 4 ? C.gold : "none"} />
          ))}
        </div>
      </div>

      <div style={{ background: C.forest, borderRadius: 10, padding: "9px", textAlign: "center", width: "100%" }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: C.white }}>View journey report</span>
      </div>
    </div>
    <BottomBar active={1} />
  </div>
);

// ═════════════════════════════════════════════════════════════════════════════
// DRIVER SCREENS
// ═════════════════════════════════════════════════════════════════════════════
const DriverHome = () => (
  <div style={{ background: C.white, minHeight: 380 }}>
    <div style={{ padding: "14px 14px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 9, color: C.slate }}>Verified driver</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: C.ink }}>Emmanuel</div>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <div style={{ background: C.mintTint, borderRadius: 6, padding: "3px 7px", display: "flex", alignItems: "center", gap: 3 }}>
            <CheckCircle size={9} color={C.forest} />
            <span style={{ fontSize: 8, color: C.forest, fontWeight: 600 }}>Verified</span>
          </div>
        </div>
      </div>

      {/* Reputation */}
      <div style={{ background: C.honey, borderRadius: 10, padding: "10px 12px", marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 9, color: "#92400E", fontWeight: 600 }}>Your reputation</div>
          <div style={{ display: "flex", gap: 3, marginTop: 3 }}>
            {[1, 2, 3, 4].map(i => <Star key={i} size={11} color={C.gold} fill={C.gold} />)}
            <Star size={11} color={C.border} />
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: C.gold }}>4.8</div>
          <div style={{ fontSize: 8, color: C.slate }}>124 trips</div>
        </div>
      </div>

      {/* Today's route */}
      <div style={{ background: C.mintTint, borderRadius: 10, padding: "10px 12px", marginBottom: 10 }}>
        <div style={{ fontSize: 9, color: C.slate, marginBottom: 4 }}>Today's route</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.forest, marginBottom: 6 }}>Ibadan → Lagos</div>
        <div style={{ display: "flex", gap: 6 }}>
          <div style={{ fontSize: 8, color: C.slate }}>Departs: 7:00 AM</div>
          <div style={{ fontSize: 8, color: C.slate }}>•</div>
          <div style={{ fontSize: 8, color: C.slate }}>Seats: 12 available</div>
        </div>
      </div>

      {/* Convoy status */}
      <div style={{ background: C.cloud, borderRadius: 10, padding: "10px 12px", marginBottom: 12 }}>
        <div style={{ fontSize: 9, fontWeight: 600, marginBottom: 6 }}>Active convoy on your route</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 8, color: C.slate }}>6 vehicles • Departs in 22 min</div>
          <div style={{ background: C.forest, borderRadius: 7, padding: "4px 8px" }}>
            <span style={{ fontSize: 8, color: C.white, fontWeight: 700 }}>Join</span>
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div style={{ fontSize: 9, fontWeight: 600, marginBottom: 6 }}>Route alerts</div>
      <div style={{ background: C.redTint, borderRadius: 8, padding: "8px 10px", display: "flex", gap: 8, alignItems: "flex-start" }}>
        <AlertTriangle size={11} color={C.red} style={{ flexShrink: 0, marginTop: 1 }} />
        <div>
          <div style={{ fontSize: 8, fontWeight: 600, color: C.red }}>Reported near Sagamu junction</div>
          <div style={{ fontSize: 8, color: C.slate }}>Traffic buildup — 35 min ago</div>
        </div>
      </div>
    </div>
    <BottomBar active={2} />
  </div>
);

const ConvoyScreen = () => (
  <div style={{ background: C.white, minHeight: 380 }}>
    <MiniMap convoy />
    <div style={{ padding: "10px 14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.ink }}>Active convoy</div>
          <div style={{ fontSize: 8, color: C.slate }}>Ibadan → Lagos • 4 vehicles moving</div>
        </div>
        <div style={{ background: C.mintTint, borderRadius: 6, padding: "3px 7px" }}>
          <span style={{ fontSize: 8, color: C.forest, fontWeight: 600 }}>Live</span>
        </div>
      </div>

      {[
        { name: "Emmanuel (you)", dist: "Lead", icon: "E", color: C.forest },
        { name: "Musa Aliyu", dist: "2.3 km behind", icon: "M", color: C.leaf },
        { name: "Blessing O.", dist: "3.1 km behind", icon: "B", color: C.gold },
        { name: "Taiwo Adeyemi", dist: "5.8 km behind", icon: "T", color: C.slate },
      ].map((v, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: `0.5px solid ${C.border}` }}>
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: v.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 9, color: C.white, fontWeight: 700 }}>{v.icon}</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 9, fontWeight: 600 }}>{v.name}</div>
            <div style={{ fontSize: 8, color: C.slate }}>{v.dist}</div>
          </div>
          <Phone size={10} color={C.border} />
        </div>
      ))}

      <div style={{ background: C.red, borderRadius: 10, padding: "9px", textAlign: "center", marginTop: 10 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <AlertTriangle size={11} color={C.white} />
          <span style={{ fontSize: 9, fontWeight: 700, color: C.white }}>Report hazard</span>
        </div>
      </div>
    </div>
    <BottomBar active={2} />
  </div>
);

// ═════════════════════════════════════════════════════════════════════════════
// FAMILY TRACKER (web view — no app needed)
// ═════════════════════════════════════════════════════════════════════════════
const FamilyTracker = () => (
  <div style={{ background: C.white, minHeight: 380 }}>
    {/* Web header */}
    <div style={{ background: C.cloud, borderBottom: `0.5px solid ${C.border}`, padding: "7px 12px", display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ width: 16, height: 16, borderRadius: 3, background: C.gold, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Navigation size={9} color={C.white} />
      </div>
      <span style={{ fontSize: 9, fontWeight: 700, color: C.ink }}>convoy.app/track</span>
      <Lock size={9} color={C.slate} style={{ marginLeft: "auto" }} />
    </div>

    <div style={{ padding: "16px 14px" }}>
      <div style={{ textAlign: "center", marginBottom: 14 }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.mintTint, margin: "0 auto 8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Navigation size={16} color={C.forest} />
        </div>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.ink }}>Tracking Amaka's journey</div>
        <div style={{ fontSize: 9, color: C.forest, marginTop: 2, display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.leaf }}>
            <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: C.leaf, animation: "pulse 1.5s infinite" }} />
          </div>
          Safe and moving
        </div>
      </div>

      <MiniMap />

      <div style={{ marginTop: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
          <span style={{ fontSize: 8, color: C.slate }}>Ibadan</span>
          <span style={{ fontSize: 8, color: C.slate }}>Lagos (Jibowu)</span>
        </div>
        <div style={{ background: C.border, borderRadius: 4, height: 4, marginBottom: 8 }}>
          <div style={{ width: "58%", height: "100%", background: C.forest, borderRadius: 4 }} />
        </div>

        <div style={{ background: C.mintTint, borderRadius: 10, padding: "10px 12px", marginBottom: 10 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 8, color: C.slate }}>Arriving in</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.forest }}>1h 08m</div>
            </div>
            <div>
              <div style={{ fontSize: 8, color: C.slate }}>In convoy with</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>4 vehicles</div>
            </div>
          </div>
        </div>

        <div style={{ background: C.forest, borderRadius: 10, padding: "10px", textAlign: "center" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <Phone size={11} color={C.white} />
            <span style={{ fontSize: 10, fontWeight: 700, color: C.white }}>Call Amaka</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ═════════════════════════════════════════════════════════════════════════════
// SECTION: USER FLOWS (SVG diagrams)
// ═════════════════════════════════════════════════════════════════════════════
const FlowBox = ({ x, y, w, h, label, sub, color = "#0B5C42", textColor = "#FFFFFF" }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={8} fill={color} opacity="0.12" stroke={color} strokeWidth="0.5" />
    <text x={x + w / 2} y={y + (sub ? h / 2 - 5 : h / 2 + 3)} textAnchor="middle" fontSize="10" fontWeight="600" fill={color} fontFamily="system-ui, sans-serif">{label}</text>
    {sub && <text x={x + w / 2} y={y + h / 2 + 9} textAnchor="middle" fontSize="8" fill="#64748B" fontFamily="system-ui, sans-serif">{sub}</text>}
  </g>
);

const Arrow = ({ x1, y1, x2, y2, color = "#1D9E75" }) => (
  <g>
    <defs><marker id={`a${x1}${y1}`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M1 1L7 4L1 7" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </marker></defs>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1" markerEnd={`url(#a${x1}${y1})`} />
  </g>
);

const PassengerFlow = () => (
  <svg viewBox="0 0 640 310" width="100%">
    <defs>
      <marker id="arr-p" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1L7 4L1 7" fill="none" stroke={C.leaf} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
      <marker id="arr-g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1L7 4L1 7" fill="none" stroke={C.gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
    </defs>
    {/* Passenger flow - top row */}
    <text x="320" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.ink} fontFamily="system-ui, sans-serif">Passenger: Start a safe journey</text>

    <FlowBox x={20} y={38} w={100} h={44} label="Open app" sub="or tap link" color={C.leaf} />
    <line x1="120" y1="60" x2="145" y2="60" stroke={C.leaf} strokeWidth="1" markerEnd="url(#arr-p)" />
    <FlowBox x={145} y={38} w={110} h={44} label="Set destination" sub="and contacts" color={C.forest} />
    <line x1="255" y1="60" x2="280" y2="60" stroke={C.leaf} strokeWidth="1" markerEnd="url(#arr-p)" />
    <FlowBox x={280} y={38} w={110} h={44} label="Generate link" sub="share with family" color={C.leaf} />
    <line x1="390" y1="60" x2="415" y2="60" stroke={C.leaf} strokeWidth="1" markerEnd="url(#arr-p)" />
    <FlowBox x={415} y={38} w={100} h={44} label="Board vehicle" sub="join convoy?" color={C.forest} />
    <line x1="515" y1="60" x2="540" y2="60" stroke={C.leaf} strokeWidth="1" markerEnd="url(#arr-p)" />
    <FlowBox x={540} y={38} w={84} h={44} label="Journey live" color={C.leaf} />

    {/* Decision: Join convoy? */}
    <line x1="465" y1="82" x2="465" y2="108" stroke={C.gold} strokeWidth="0.8" strokeDasharray="3 2" />
    <FlowBox x={350} y={108} w={115} h={38} label="Yes — join convoy" sub="group safety mode" color={C.gold} />
    <FlowBox x={490} y={108} w={115} h={38} label="No — solo track" sub="individual mode" color={C.slate} />

    {/* Row 2: Active journey events */}
    <text x="320" y="176" textAnchor="middle" fontSize="9" fontWeight="600" fill={C.slate} fontFamily="system-ui, sans-serif">During journey</text>
    <FlowBox x={40} y={188} w={100} h={44} label="Location" sub="updates every 2 min" color={C.leaf} />
    <FlowBox x={180} y={188} w={100} h={44} label="Route deviation?" sub="alert sent to contacts" color={C.gold} />
    <FlowBox x={320} y={188} w={100} h={44} label="SOS triggered?" sub="all contacts alerted" color={C.red} />
    <FlowBox x={460} y={188} w={100} h={44} label="Arrive safely" sub="auto-notification sent" color={C.forest} />

    <line x1="140" y1="210" x2="178" y2="210" stroke={C.leaf} strokeWidth="1" markerEnd="url(#arr-p)" />
    <line x1="280" y1="210" x2="318" y2="210" stroke={C.leaf} strokeWidth="1" markerEnd="url(#arr-p)" />
    <line x1="420" y1="210" x2="458" y2="210" stroke={C.leaf} strokeWidth="1" markerEnd="url(#arr-p)" />

    {/* Row 3: Post-journey */}
    <text x="320" y="264" textAnchor="middle" fontSize="9" fontWeight="600" fill={C.slate} fontFamily="system-ui, sans-serif">Post-journey</text>
    <FlowBox x={165} y={272} w={105} h={34} label="Rate driver" color={C.gold} />
    <FlowBox x={310} y={272} w={105} h={34} label="View journey report" color={C.leaf} />
    <FlowBox x={450} y={272} w={105} h={34} label="Family confirmed" color={C.forest} />
    <line x1="270" y1="289" x2="308" y2="289" stroke={C.leaf} strokeWidth="1" markerEnd="url(#arr-p)" />
    <line x1="415" y1="289" x2="448" y2="289" stroke={C.leaf} strokeWidth="1" markerEnd="url(#arr-p)" />
  </svg>
);

const DriverFlow = () => (
  <svg viewBox="0 0 640 230" width="100%">
    <defs>
      <marker id="arr-d" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M1 1L7 4L1 7" fill="none" stroke={C.gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
    </defs>
    <text x="320" y="20" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.ink} fontFamily="system-ui, sans-serif">Driver: Verify, join convoy, report hazards</text>

    <FlowBox x={20} y={34} w={95} h={44} label="Register" sub="as driver" color={C.slate} />
    <FlowBox x={145} y={34} w={95} h={44} label="Submit docs" sub="NIN + license + car" color={C.gold} />
    <FlowBox x={270} y={34} w={95} h={44} label="Verified" sub="badge unlocked" color={C.forest} />
    <FlowBox x={395} y={34} w={95} h={44} label="Set route" sub="today's departure" color={C.leaf} />
    <FlowBox x={520} y={34} w={100} h={44} label="Join convoy" sub="or drive solo" color={C.gold} />

    <line x1="115" y1="56" x2="143" y2="56" stroke={C.gold} strokeWidth="1" markerEnd="url(#arr-d)" />
    <line x1="240" y1="56" x2="268" y2="56" stroke={C.gold} strokeWidth="1" markerEnd="url(#arr-d)" />
    <line x1="365" y1="56" x2="393" y2="56" stroke={C.gold} strokeWidth="1" markerEnd="url(#arr-d)" />
    <line x1="490" y1="56" x2="518" y2="56" stroke={C.gold} strokeWidth="1" markerEnd="url(#arr-d)" />

    <text x="320" y="116" textAnchor="middle" fontSize="9" fontWeight="600" fill={C.slate} fontFamily="system-ui, sans-serif">On the road</text>

    <FlowBox x={40} y={126} w={110} h={44} label="Receive alerts" sub="from convoy members" color={C.leaf} />
    <FlowBox x={185} y={126} w={110} h={44} label="Report hazard" sub="alerts all in convoy" color={C.red} />
    <FlowBox x={330} y={126} w={110} h={44} label="Route completed" sub="passengers rated" color={C.forest} />
    <FlowBox x={470} y={126} w={120} h={44} label="Reputation score" sub="updated after trip" color={C.gold} />

    <line x1="150" y1="148" x2="183" y2="148" stroke={C.gold} strokeWidth="1" markerEnd="url(#arr-d)" />
    <line x1="295" y1="148" x2="328" y2="148" stroke={C.gold} strokeWidth="1" markerEnd="url(#arr-d)" />
    <line x1="440" y1="148" x2="468" y2="148" stroke={C.gold} strokeWidth="1" markerEnd="url(#arr-d)" />

    <text x="320" y="200" textAnchor="middle" fontSize="8" fill={C.slate} fontFamily="system-ui, sans-serif">Higher score = more passengers = more earnings. The loop reinforces itself.</text>
  </svg>
);

// ═════════════════════════════════════════════════════════════════════════════
// SECTION: ROADMAP
// ═════════════════════════════════════════════════════════════════════════════
const features = [
  // MVC
  { f: "Live GPS journey sharing (passenger)", cat: "Tracking", phase: "MVC" },
  { f: "Emergency contact notification", cat: "Safety", phase: "MVC" },
  { f: "Route deviation alert", cat: "Safety", phase: "MVC" },
  { f: "SOS / panic button", cat: "Safety", phase: "MVC" },
  { f: "Tracking link (web, no app required)", cat: "Tracking", phase: "MVC" },
  { f: "Driver registration + NIN verification", cat: "Trust", phase: "MVC" },
  { f: "Driver's license + vehicle doc upload", cat: "Trust", phase: "MVC" },
  { f: "Convoy formation by route + time", cat: "Convoy", phase: "MVC" },
  { f: "Hazard / incident reporting", cat: "Safety", phase: "MVC" },
  // Phase 2
  { f: "Driver reputation score + reviews", cat: "Trust", phase: "Phase 2" },
  { f: "In-app emergency contacts management", cat: "Safety", phase: "Phase 2" },
  { f: "Journey history + analytics", cat: "Tracking", phase: "Phase 2" },
  { f: "SMS fallback for non-smartphone family", cat: "Tracking", phase: "Phase 2" },
  { f: "Transport company SaaS dashboard", cat: "B2B", phase: "Phase 2" },
  { f: "Fleet tracking view for operators", cat: "B2B", phase: "Phase 2" },
  { f: "Paystack / Flutterwave subscription billing", cat: "Revenue", phase: "Phase 2" },
  // Phase 3
  { f: "Per-trip micro-insurance integration", cat: "Revenue", phase: "Phase 3" },
  { f: "Offline mode (low-data areas)", cat: "Tracking", phase: "Phase 3" },
  { f: "Multi-language (Hausa, Igbo, Yoruba)", cat: "Growth", phase: "Phase 3" },
  { f: "MTN MoMo / M-Pesa payment support", cat: "Revenue", phase: "Phase 3" },
  { f: "Ghana, Cameroon, Kenya market launch", cat: "Growth", phase: "Phase 3" },
];

const phaseColor = { MVC: C.forest, "Phase 2": C.gold, "Phase 3": C.slate };

// ═════════════════════════════════════════════════════════════════════════════
// SECTION: METRICS
// ═════════════════════════════════════════════════════════════════════════════
const kpis = [
  { label: "Monthly Active Users", y1: "8K", y2: "60K", y3: "180K", icon: Users, color: C.forest },
  { label: "Journeys tracked / month", y1: "12K", y2: "90K", y3: "300K", icon: Navigation, color: C.leaf },
  { label: "Verified drivers", y1: "200", y2: "2,000", y3: "8,000", icon: Award, color: C.gold },
  { label: "Family tracking sessions", y1: "30K", y2: "250K", y3: "900K", icon: Eye, color: C.amber },
  { label: "Premium subscribers", y1: "500", y2: "8,000", y3: "35,000", icon: Star, color: C.forest },
  { label: "Transport company accounts", y1: "3", y2: "30", y3: "120", icon: Truck, color: C.gold },
];

const northStar = "Journeys tracked — because every active journey means a safer passenger and a family that's not panicking.";

// ═════════════════════════════════════════════════════════════════════════════
// SECTION: TECH STACK
// ═════════════════════════════════════════════════════════════════════════════
const stack = [
  { layer: "Mobile app", tech: "React Native (iOS + Android)", reason: "One codebase, fast iteration, large talent pool in Nigeria" },
  { layer: "Web tracker", tech: "Next.js (static link, no login required)", reason: "Family members open a link — no app install needed" },
  { layer: "Backend API", tech: "Node.js + Express + PostgreSQL", reason: "High concurrency for real-time updates; reliable for geolocation data" },
  { layer: "Real-time tracking", tech: "Supabase Realtime or Firebase RTDB", reason: "WebSocket subscriptions with auto-reconnect; works on unstable connections" },
  { layer: "Maps", tech: "Mapbox GL JS", reason: "Offline tiles, Nigeria-specific map quality, lower cost than Google Maps at scale" },
  { layer: "Push notifications", tech: "Firebase Cloud Messaging", reason: "Reliable delivery across Android and iOS; free at scale" },
  { layer: "SMS fallback", tech: "Termii (Nigeria) + Twilio (international)", reason: "Termii has better delivery rates for Nigerian numbers at lower cost" },
  { layer: "Identity verification", tech: "Smile Identity API + NIN-slip validation", reason: "NIN biometric matching with NIMC database integration" },
  { layer: "Payments", tech: "Paystack (Nigeria) + Flutterwave (Africa)", reason: "Best card, bank transfer, and USSD support for Nigerian market" },
  { layer: "Infrastructure", tech: "AWS Nigeria (af-south-1) + Vercel", reason: "Data residency inside Nigeria for NCC compliance" },
];

// ═════════════════════════════════════════════════════════════════════════════
// SCREEN NAVIGATOR CONFIG
// ═════════════════════════════════════════════════════════════════════════════
const userTypes = {
  passenger: {
    label: "Passenger", color: C.forest,
    screens: [
      { label: "Home", component: <PassengerHome /> },
      { label: "Create journey", component: <CreateJourney /> },
      { label: "Active journey", component: <ActiveJourney /> },
      { label: "Arrived safely", component: <ArrivalScreen /> },
    ],
  },
  driver: {
    label: "Driver", color: C.gold,
    screens: [
      { label: "Driver home", component: <DriverHome /> },
      { label: "Active convoy", component: <ConvoyScreen /> },
    ],
  },
  family: {
    label: "Family (web)", color: C.leaf,
    screens: [
      { label: "Track journey", component: <FamilyTracker /> },
    ],
  },
};

// ═════════════════════════════════════════════════════════════════════════════
// MAIN EXPORT
// ═════════════════════════════════════════════════════════════════════════════
export default function ConvoyAppDesign() {
  const [tab, setTab]           = useState("Personas");
  const [userType, setUserType] = useState("passenger");
  const [screenIdx, setScreenIdx] = useState(0);

  const currentType = userTypes[userType];

  const handleUserType = (t) => { setUserType(t); setScreenIdx(0); };
  const prevScreen = () => setScreenIdx(i => Math.max(0, i - 1));
  const nextScreen = () => setScreenIdx(i => Math.min(currentType.screens.length - 1, i + 1));

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", color: C.ink, lineHeight: 1 }}>

      {/* ── Top nav ──────────────────────────────────────────────────────── */}
      <div style={{ background: C.ink, padding: "10px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: C.gold, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Navigation size={14} color={C.white} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.white, letterSpacing: "-0.2px" }}>CONVOY</div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.5)" }}>Product Design — PM Document</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 4, overflowX: "auto" }}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              padding: "5px 12px", borderRadius: 20, border: "none",
              background: tab === t ? C.gold : "rgba(255,255,255,0.07)",
              color: tab === t ? C.white : "rgba(255,255,255,0.55)",
              fontSize: 11, fontWeight: tab === t ? 600 : 400,
              cursor: "pointer", whiteSpace: "nowrap",
            }}>{t}</button>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          TAB: PERSONAS
      ════════════════════════════════════════════════════════════════════ */}
      {tab === "Personas" && (
        <div style={{ padding: "28px 20px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color: C.forest, marginBottom: 6 }}>User research</div>
          <h2 style={{ fontSize: 21, fontWeight: 700, margin: "0 0 6px" }}>Three people. One platform.</h2>
          <p style={{ fontSize: 14, color: C.slate, margin: "0 0 28px", lineHeight: 1.7 }}>
            Every design decision maps back to one of these people. If a feature doesn't serve one of them, it doesn't ship in Phase 1.
          </p>

          {[
            {
              name: "Amaka, 23",
              role: "University student",
              city: "Ibadan → Lagos weekly",
              color: C.forest,
              icon: "A",
              pain: "Her parents panic every time she travels. She has to call constantly just to say \"I'm fine.\"",
              need: "A shareable link her mum can open without installing anything. Auto-notify on arrival.",
              willPay: "₦500–1,000/month. Or university provides it.",
              insight: "She is your viral growth engine. Students share links, links spread, families onboard.",
            },
            {
              name: "Alhaja Funmi, 52",
              role: "Mother, business owner",
              city: "Lagos",
              color: C.leaf,
              icon: "F",
              pain: "Three children travel frequently. No visibility. She calls repeatedly and blames herself when something happens.",
              need: "A simple web page that shows her child's live location without signing up or installing an app.",
              willPay: "She does not pay directly — but she demands Amaka uses Convoy before every trip.",
              insight: "Family members are silent growth drivers. They push adoption without being users themselves.",
            },
            {
              name: "Emmanuel, 38",
              role: "Commercial bus driver",
              city: "Ibadan–Lagos route daily",
              color: C.gold,
              icon: "E",
              pain: "No way to prove his good track record. Can't distinguish himself from unsafe drivers. Reputation means nothing without data.",
              need: "A verified badge, a reputation score, and more passengers because of it.",
              willPay: "₦5,000 once for verification. Then free to use if it brings more bookings.",
              insight: "Drivers are your supply side. Without them, there is no product. Win drivers with reputation benefits, not features.",
            },
          ].map(p => (
            <div key={p.name} style={{ background: C.cloud, borderRadius: 14, padding: "18px 16px", marginBottom: 14, borderLeft: `3px solid ${p.color}` }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: p.color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontSize: 16, fontWeight: 700, color: C.white }}>{p.icon}</span>
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: C.slate }}>{p.role} — {p.city}</div>
                </div>
              </div>
              {[
                { label: "Pain", text: p.pain, border: C.red },
                { label: "What they need", text: p.need, border: C.forest },
                { label: "Willingness to pay", text: p.willPay, border: C.gold },
                { label: "Strategic insight", text: p.insight, border: p.color },
              ].map(row => (
                <div key={row.label} style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: C.slate, marginBottom: 3 }}>{row.label}</div>
                  <div style={{ fontSize: 13, color: C.ink, lineHeight: 1.6 }}>{row.text}</div>
                </div>
              ))}
            </div>
          ))}

          <div style={{ background: C.mintTint, borderRadius: 12, padding: "16px", border: `0.5px solid ${C.forest}30` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.forest, marginBottom: 6 }}>Design principle derived from personas</div>
            <div style={{ fontSize: 13, color: C.ink, lineHeight: 1.7 }}>
              <strong>Amaka</strong> must be able to start a journey in under 60 seconds. <strong>Alhaji Funmi</strong> must be able to open a tracking link on any phone without creating an account. <strong>Emmanuel</strong> must be able to complete verification in under 10 minutes. These are not aspirational targets — they are pass/fail acceptance criteria for the MVP.
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          TAB: SCREENS
      ════════════════════════════════════════════════════════════════════ */}
      {tab === "Screens" && (
        <div style={{ padding: "20px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color: C.forest, marginBottom: 6 }}>App screens</div>
          <h2 style={{ fontSize: 21, fontWeight: 700, margin: "0 0 4px" }}>High-fidelity screen designs</h2>
          <p style={{ fontSize: 13, color: C.slate, margin: "0 0 18px", lineHeight: 1.6 }}>
            Switch between user types to see each flow. Navigate screens with the arrows.
          </p>

          {/* User type toggle */}
          <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
            {Object.entries(userTypes).map(([key, val]) => (
              <button key={key} onClick={() => handleUserType(key)} style={{
                flex: 1, padding: "8px 4px", borderRadius: 10, border: "none",
                background: userType === key ? val.color : C.cloud,
                color: userType === key ? C.white : C.slate,
                fontSize: 11, fontWeight: 600, cursor: "pointer",
              }}>
                {val.label}
              </button>
            ))}
          </div>

          {/* Screen label & counter */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{currentType.screens[screenIdx].label}</div>
            <div style={{ fontSize: 11, color: C.slate }}>
              {screenIdx + 1} / {currentType.screens.length}
            </div>
          </div>

          {/* Phone */}
          <PhoneFrame barColor={currentType.color}>
            {currentType.screens[screenIdx].component}
          </PhoneFrame>

          {/* Screen navigation */}
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 20, alignItems: "center" }}>
            <button onClick={prevScreen} disabled={screenIdx === 0} style={{
              width: 36, height: 36, borderRadius: "50%", border: "none",
              background: screenIdx === 0 ? C.border : currentType.color,
              color: C.white, cursor: screenIdx === 0 ? "default" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <ChevronLeft size={16} color={screenIdx === 0 ? C.slate : C.white} />
            </button>
            <div style={{ display: "flex", gap: 6 }}>
              {currentType.screens.map((_, i) => (
                <div key={i} onClick={() => setScreenIdx(i)} style={{
                  width: i === screenIdx ? 20 : 7, height: 7, borderRadius: 4,
                  background: i === screenIdx ? currentType.color : C.border,
                  cursor: "pointer", transition: "all 0.2s"
                }} />
              ))}
            </div>
            <button onClick={nextScreen} disabled={screenIdx === currentType.screens.length - 1} style={{
              width: 36, height: 36, borderRadius: "50%", border: "none",
              background: screenIdx === currentType.screens.length - 1 ? C.border : currentType.color,
              color: C.white, cursor: screenIdx === currentType.screens.length - 1 ? "default" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <ChevronRight size={16} color={screenIdx === currentType.screens.length - 1 ? C.slate : C.white} />
            </button>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          TAB: FLOWS
      ════════════════════════════════════════════════════════════════════ */}
      {tab === "Flows" && (
        <div style={{ padding: "28px 20px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color: C.forest, marginBottom: 6 }}>User flows</div>
          <h2 style={{ fontSize: 21, fontWeight: 700, margin: "0 0 20px" }}>End-to-end journey maps</h2>

          <div style={{ background: C.cloud, borderRadius: 12, padding: "16px", marginBottom: 24, overflow: "auto" }}>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12 }}>Passenger — Start a safe journey</div>
            <PassengerFlow />
          </div>

          <div style={{ background: C.cloud, borderRadius: 12, padding: "16px", overflow: "auto" }}>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 12 }}>Driver — Verify, join, and report</div>
            <DriverFlow />
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          TAB: ROADMAP
      ════════════════════════════════════════════════════════════════════ */}
      {tab === "Roadmap" && (
        <div style={{ padding: "28px 20px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color: C.forest, marginBottom: 6 }}>Feature roadmap</div>
          <h2 style={{ fontSize: 21, fontWeight: 700, margin: "0 0 6px" }}>MVC → Phase 2 → Phase 3</h2>
          <p style={{ fontSize: 13, color: C.slate, margin: "0 0 20px", lineHeight: 1.6 }}>
            Only the green features ship in Month 1. Everything else waits for validation and funding.
          </p>

          {/* Phase legend */}
          <div style={{ display: "flex", gap: 12, marginBottom: 18 }}>
            {Object.entries(phaseColor).map(([phase, color]) => (
              <div key={phase} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: color }} />
                {phase}
              </div>
            ))}
          </div>

          {features.map((item, i) => (
            <div key={i} style={{
              display: "flex", gap: 12, padding: "10px 12px",
              background: i % 2 === 0 ? C.white : C.cloud,
              borderRadius: 8, marginBottom: 3, alignItems: "center"
            }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: phaseColor[item.phase], flexShrink: 0 }} />
              <div style={{ flex: 1, fontSize: 13 }}>{item.f}</div>
              <div style={{ fontSize: 10, color: C.slate, background: C.cloud, padding: "2px 7px", borderRadius: 4, flexShrink: 0, border: `0.5px solid ${C.border}` }}>{item.cat}</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: phaseColor[item.phase], minWidth: 56, textAlign: "right", flexShrink: 0 }}>{item.phase}</div>
            </div>
          ))}
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          TAB: METRICS
      ════════════════════════════════════════════════════════════════════ */}
      {tab === "Metrics" && (
        <div style={{ padding: "28px 20px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color: C.forest, marginBottom: 6 }}>Success metrics</div>
          <h2 style={{ fontSize: 21, fontWeight: 700, margin: "0 0 6px" }}>KPIs and north star</h2>
          <p style={{ fontSize: 13, color: C.slate, margin: "0 0 20px", lineHeight: 1.6 }}>
            Everything we measure traces back to one question: are more people arriving safely?
          </p>

          <div style={{ background: C.forest, borderRadius: 14, padding: "16px 18px", color: C.white, marginBottom: 24 }}>
            <div style={{ fontSize: 10, opacity: 0.6, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>North star metric</div>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>Journeys tracked per month</div>
            <div style={{ fontSize: 12, opacity: 0.75, lineHeight: 1.6 }}>{northStar}</div>
          </div>

          <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 14, color: C.ink }}>Key performance indicators</div>

          {/* KPI table header */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 60px 60px 60px", gap: 8, padding: "6px 10px", marginBottom: 6 }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: C.slate }}>Metric</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: C.slate, textAlign: "center" }}>Year 1</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: C.slate, textAlign: "center" }}>Year 2</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: C.slate, textAlign: "center" }}>Year 3</div>
          </div>

          {kpis.map((kpi, i) => (
            <div key={i} style={{
              display: "grid", gridTemplateColumns: "1fr 60px 60px 60px", gap: 8,
              padding: "10px 10px", background: i % 2 === 0 ? C.cloud : C.white,
              borderRadius: 8, marginBottom: 3, alignItems: "center"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <kpi.icon size={13} color={kpi.color} />
                <span style={{ fontSize: 12 }}>{kpi.label}</span>
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.slate, textAlign: "center" }}>{kpi.y1}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: kpi.color, textAlign: "center" }}>{kpi.y2}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: C.forest, textAlign: "center" }}>{kpi.y3}</div>
            </div>
          ))}

          <div style={{ marginTop: 24, background: C.honey, borderRadius: 12, padding: "14px 16px" }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.gold, marginBottom: 6 }}>Series A readiness trigger</div>
            <div style={{ fontSize: 13, color: C.ink, lineHeight: 1.6 }}>
              When Convoy reaches 50,000 monthly active users, ₦180M ARR, and at least one signed B2B transport company deal — that is the proof required for a Series A at a ₦1B+ valuation. Those are the only three numbers that matter in Year 1.
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          TAB: STACK
      ════════════════════════════════════════════════════════════════════ */}
      {tab === "Stack" && (
        <div style={{ padding: "28px 20px 48px" }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color: C.forest, marginBottom: 6 }}>Technical architecture</div>
          <h2 style={{ fontSize: 21, fontWeight: 700, margin: "0 0 6px" }}>Recommended tech stack</h2>
          <p style={{ fontSize: 13, color: C.slate, margin: "0 0 22px", lineHeight: 1.6 }}>
            Every choice here is opinionated. Nigeria-first: local infrastructure, local payment rails, local talent pool.
          </p>

          {stack.map((item, i) => (
            <div key={i} style={{
              background: C.cloud, borderRadius: 12, padding: "14px 16px",
              marginBottom: 10, borderLeft: `3px solid ${i % 2 === 0 ? C.forest : C.gold}`
            }}>
              <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", color: C.slate, marginBottom: 4 }}>{item.layer}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 4 }}>{item.tech}</div>
              <div style={{ fontSize: 12, color: C.slate, lineHeight: 1.5 }}>{item.reason}</div>
            </div>
          ))}

          <div style={{ background: C.mintTint, borderRadius: 12, padding: "16px", marginTop: 10, border: `0.5px solid ${C.forest}25` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.forest, marginBottom: 6 }}>Engineering hiring priority</div>
            <div style={{ fontSize: 13, color: C.ink, lineHeight: 1.7 }}>
              Hire in this order: (1) React Native engineer who has shipped to Nigerian Play Store before. (2) Backend engineer who has worked with geolocation data at scale.
              (3) Product designer with mobile UX experience. The DevOps and data layers can be contracted until Series A.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
