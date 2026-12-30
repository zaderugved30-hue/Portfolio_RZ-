interface ProjectVisualProps {
  slug: string;
  className?: string;
}

const MONO = "'JetBrains Mono', monospace";

function GridBackdrop({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern
          id={`grid-${id}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="#22D3EE"
            strokeOpacity="0.06"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>
      <rect width="480" height="270" fill="#070B14" />
      <rect width="480" height="270" fill={`url(#grid-${id})`} />
    </>
  );
}

/* 1. TestDrift — Overlapping Gaussian distribution curves + drift threshold */
function TestDriftVisual() {
  return (
    <svg viewBox="0 0 480 270" className="w-full h-full" role="img" aria-label="TestDrift distribution drift visualization">
      <GridBackdrop id="testdrift" />
      <defs>
        <linearGradient id="tdBase" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="tdDrift" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#F43F5E" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Top mono badges */}
      <g transform="translate(24,18)">
        <rect width="84" height="22" rx="6" fill="#0B1120" stroke="#22D3EE" strokeOpacity="0.45" />
        <text x="42" y="14.5" textAnchor="middle" fill="#22D3EE" fontSize="10" fontWeight="600" style={{ fontFamily: MONO }}>
          PSI: 0.28
        </text>
      </g>
      <g transform="translate(342,18)">
        <rect width="114" height="22" rx="6" fill="#240C14" stroke="#F43F5E" strokeOpacity="0.65" />
        <circle cx="13" cy="11" r="3" fill="#F43F5E" />
        <text x="64" y="14.5" textAnchor="middle" fill="#FDA4AF" fontSize="9.5" fontWeight="600" style={{ fontFamily: MONO }}>
          DRIFT DETECTED
        </text>
      </g>

      {/* Axis baseline */}
      <line x1="36" y1="224" x2="444" y2="224" stroke="#334155" strokeWidth="1.2" />

      {/* Baseline Gaussian (cyan) */}
      <path
        d="M 42 224 C 90 222, 128 74, 192 74 C 256 74, 294 222, 344 224 Z"
        fill="url(#tdBase)"
      />
      <path
        d="M 42 224 C 90 222, 128 74, 192 74 C 256 74, 294 222, 344 224"
        fill="none"
        stroke="#22D3EE"
        strokeWidth="2.2"
      />

      {/* Drifted Gaussian (amber -> crimson) */}
      <path
        d="M 140 224 C 194 222, 232 90, 296 90 C 360 90, 398 222, 442 224 Z"
        fill="url(#tdDrift)"
      />
      <path
        d="M 140 224 C 194 222, 232 90, 296 90 C 360 90, 398 222, 442 224"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="2.2"
      />

      {/* Vertical drift threshold dashed line */}
      <line x1="252" y1="54" x2="252" y2="224" stroke="#F43F5E" strokeWidth="1.5" strokeDasharray="5 5" />
      <text x="258" y="64" fill="#FDA4AF" fontSize="9" style={{ fontFamily: MONO }}>
        THRESHOLD
      </text>

      {/* Legend */}
      <g transform="translate(36,240)">
        <circle cx="6" cy="4" r="3.5" fill="#22D3EE" />
        <text x="15" y="7.5" fill="#94A3B8" fontSize="10" style={{ fontFamily: MONO }}>Baseline Dist.</text>
        <circle cx="122" cy="4" r="3.5" fill="#F59E0B" />
        <text x="131" y="7.5" fill="#94A3B8" fontSize="10" style={{ fontFamily: MONO }}>Current Window</text>
      </g>
    </svg>
  );
}

/* 2. SwiftMargin — Stepped profitability waterfall chart */
function SwiftMarginVisual() {
  const steps = [
    { label: 'Gross Rev', x: 40, y: 58, h: 150, color: '#22D3EE', val: '100%' },
    { label: 'Discounts', x: 140, y: 58, h: 36, color: '#F43F5E', val: '-24%' },
    { label: 'Logistics', x: 240, y: 94, h: 52, color: '#F59E0B', val: '-34%' },
    { label: 'Fixed/Waste', x: 328, y: 146, h: 34, color: '#F43F5E', val: '-23%' },
    { label: 'Net Margin', x: 408, y: 180, h: 28, color: '#10B981', val: '+18.4%' },
  ];

  return (
    <svg viewBox="0 0 480 270" className="w-full h-full" role="img" aria-label="SwiftMargin profitability waterfall chart">
      <GridBackdrop id="swiftmargin" />
      <text x="28" y="34" fill="#94A3B8" fontSize="10.5" fontWeight="600" letterSpacing="1.4" style={{ fontFamily: MONO }}>
        DARK STORE P&amp;L WATERFALL
      </text>
      <g transform="translate(342,16)">
        <rect width="114" height="24" rx="12" fill="#052E22" stroke="#10B981" strokeOpacity="0.7" />
        <text x="57" y="15.5" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="600" style={{ fontFamily: MONO }}>
          +18.4% Margin
        </text>
      </g>

      <line x1="28" y1="208" x2="458" y2="208" stroke="#334155" strokeWidth="1.2" />

      {/* Dashed connector lines */}
      <line x1="94" y1="58" x2="140" y2="58" stroke="#64748B" strokeDasharray="3 3" />
      <line x1="194" y1="94" x2="240" y2="94" stroke="#64748B" strokeDasharray="3 3" />
      <line x1="294" y1="146" x2="328" y2="146" stroke="#64748B" strokeDasharray="3 3" />
      <line x1="382" y1="180" x2="408" y2="180" stroke="#64748B" strokeDasharray="3 3" />

      {steps.map((s) => (
        <g key={s.label}>
          <rect x={s.x} y={s.y} width={s.label === 'Net Margin' ? 50 : 54} height={s.h} rx="5" fill={s.color} fillOpacity="0.22" stroke={s.color} strokeWidth="1.6" />
          <text
            x={s.x + (s.label === 'Net Margin' ? 25 : 27)}
            y={s.y - 7}
            textAnchor="middle"
            fill={s.color}
            fontSize="9.5"
            fontWeight="600"
            style={{ fontFamily: MONO }}
          >
            {s.val}
          </text>
          <text
            x={s.x + (s.label === 'Net Margin' ? 25 : 27)}
            y="228"
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="9"
            style={{ fontFamily: MONO }}
          >
            {s.label}
          </text>
        </g>
      ))}

      <text x="28" y="252" fill="#475569" fontSize="9.5" style={{ fontFamily: MONO }}>
        12 Dark Stores • 100K Orders • SQL + Power BI DAX
      </text>
    </svg>
  );
}

/* 3. MarginPulse 360 — Excel KPI scorecard + 3x4 heatmap + sparkline */
function MarginPulseVisual() {
  const colors = [
    ['#10B981', '#22D3EE', '#10B981', '#F59E0B'],
    ['#22D3EE', '#10B981', '#F43F5E', '#10B981'],
    ['#F59E0B', '#10B981', '#22D3EE', '#10B981'],
  ];

  return (
    <svg viewBox="0 0 480 270" className="w-full h-full" role="img" aria-label="MarginPulse 360 KPI scorecard heatmap">
      <GridBackdrop id="marginpulse" />

      {/* Header bar */}
      <rect x="20" y="16" width="440" height="28" rx="6" fill="#0B1120" stroke="#334155" />
      <circle cx="36" cy="30" r="3.5" fill="#10B981" />
      <text x="48" y="33.5" fill="#6EE7B7" fontSize="10" fontWeight="600" letterSpacing="1.2" style={{ fontFamily: MONO }}>
        50K RECORDS • 30 LIVE KPIs
      </text>
      <text x="444" y="33.5" textAnchor="end" fill="#64748B" fontSize="9.5" style={{ fontFamily: MONO }}>
        EXCEL / PQ
      </text>

      {/* Left: 3x4 Profitability Heatmap */}
      <g transform="translate(24,62)">
        <text x="0" y="0" fill="#94A3B8" fontSize="9.5" style={{ fontFamily: MONO }}>SKU MARGIN HEATMAP</text>
        {colors.map((row, r) =>
          row.map((c, col) => (
            <rect
              key={`${r}-${col}`}
              x={col * 64}
              y={12 + r * 42}
              width="58"
              height="36"
              rx="6"
              fill={c}
              fillOpacity="0.28"
              stroke={c}
              strokeOpacity="0.7"
              strokeWidth="1.2"
            />
          ))
        )}
        <text x="29" y="34" textAnchor="middle" fill="#F8FAFC" fontSize="9" style={{ fontFamily: MONO }}>+22%</text>
        <text x="93" y="34" textAnchor="middle" fill="#F8FAFC" fontSize="9" style={{ fontFamily: MONO }}>+14%</text>
        <text x="157" y="34" textAnchor="middle" fill="#F8FAFC" fontSize="9" style={{ fontFamily: MONO }}>+19%</text>
        <text x="221" y="34" textAnchor="middle" fill="#FDE68A" fontSize="9" style={{ fontFamily: MONO }}>+5%</text>
        <text x="29" y="76" textAnchor="middle" fill="#F8FAFC" fontSize="9" style={{ fontFamily: MONO }}>+11%</text>
        <text x="93" y="76" textAnchor="middle" fill="#F8FAFC" fontSize="9" style={{ fontFamily: MONO }}>+26%</text>
        <text x="157" y="76" textAnchor="middle" fill="#FDA4AF" fontSize="9" style={{ fontFamily: MONO }}>-4%</text>
        <text x="221" y="76" textAnchor="middle" fill="#F8FAFC" fontSize="9" style={{ fontFamily: MONO }}>+17%</text>
        <text x="29" y="118" textAnchor="middle" fill="#FDE68A" fontSize="9" style={{ fontFamily: MONO }}>+3%</text>
        <text x="93" y="118" textAnchor="middle" fill="#F8FAFC" fontSize="9" style={{ fontFamily: MONO }}>+21%</text>
        <text x="157" y="118" textAnchor="middle" fill="#F8FAFC" fontSize="9" style={{ fontFamily: MONO }}>+13%</text>
        <text x="221" y="118" textAnchor="middle" fill="#F8FAFC" fontSize="9" style={{ fontFamily: MONO }}>+28%</text>
      </g>

      {/* Right: KPI cards + Sparkline */}
      <g transform="translate(296,62)">
        <rect x="0" y="12" width="160" height="58" rx="8" fill="#0B1120" stroke="#22D3EE" strokeOpacity="0.35" />
        <text x="12" y="30" fill="#94A3B8" fontSize="8.5" style={{ fontFamily: MONO }}>NET MARGIN</text>
        <text x="12" y="54" fill="#22D3EE" fontSize="20" fontWeight="700" style={{ fontFamily: MONO }}>16.8%</text>

        <rect x="0" y="80" width="160" height="94" rx="8" fill="#0B1120" stroke="#10B981" strokeOpacity="0.35" />
        <text x="12" y="98" fill="#94A3B8" fontSize="8.5" style={{ fontFamily: MONO }}>TREND SPARKLINE</text>
        <polyline
          points="14,154 36,142 58,148 80,126 102,130 124,114 146,108"
          fill="none"
          stroke="#10B981"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="146" cy="108" r="3.5" fill="#10B981" />
      </g>

      <text x="24" y="250" fill="#475569" fontSize="9.5" style={{ fontFamily: MONO }}>
        DISCOUNT LEAKAGE &amp; ASSORTMENT SCORECARD
      </text>
    </svg>
  );
}

/* 4. Consumer Lending Risk — Horizontal credit-grade stacked default-rate bars + risk gauge */
function LendingRiskVisual() {
  const grades = [
    { g: 'A', ok: 196, warn: 18, bad: 6 },
    { g: 'B', ok: 178, warn: 28, bad: 14 },
    { g: 'C', ok: 152, warn: 42, bad: 26 },
    { g: 'D', ok: 124, warn: 52, bad: 44 },
    { g: 'E', ok: 96, warn: 60, bad: 64 },
    { g: 'F', ok: 72, warn: 58, bad: 90 },
  ];

  return (
    <svg viewBox="0 0 480 270" className="w-full h-full" role="img" aria-label="Consumer Lending Risk credit grades and gauge">
      <GridBackdrop id="lending" />
      <text x="24" y="32" fill="#94A3B8" fontSize="10" fontWeight="600" letterSpacing="1.4" style={{ fontFamily: MONO }}>
        CREDIT GRADE DEFAULT RATES (A–F)
      </text>

      {/* Stacked bars */}
      <g transform="translate(24,52)">
        {grades.map((row, idx) => {
          const y = idx * 31;
          return (
            <g key={row.g} transform={`translate(0,${y})`}>
              <text x="0" y="14" fill="#E2E8F0" fontSize="11" fontWeight="600" style={{ fontFamily: MONO }}>{row.g}</text>
              <rect x="22" y="2" width={row.ok} height="16" rx="3" fill="#10B981" fillOpacity="0.72" />
              <rect x={24 + row.ok} y="2" width={row.warn} height="16" rx="2" fill="#F59E0B" fillOpacity="0.78" />
              <rect x={26 + row.ok + row.warn} y="2" width={row.bad} height="16" rx="3" fill="#F43F5E" fillOpacity="0.82" />
            </g>
          );
        })}
      </g>

      {/* Right: Risk-tier semicircular gauge */}
      <g transform="translate(376,148)">
        <rect x="-78" y="-96" width="156" height="190" rx="12" fill="#0B1120" stroke="#334155" />
        <text x="0" y="-74" textAnchor="middle" fill="#94A3B8" fontSize="9.5" letterSpacing="1.4" style={{ fontFamily: MONO }}>
          DEFAULT RISK
        </text>
        <path d="M -54 8 A 54 54 0 0 1 54 8" fill="none" stroke="#1E293B" strokeWidth="12" strokeLinecap="round" />
        <path d="M -54 8 A 54 54 0 0 1 12 -45" fill="none" stroke="#10B981" strokeWidth="12" strokeLinecap="round" />
        <path d="M 12 -45 A 54 54 0 0 1 42 -26" fill="none" stroke="#F59E0B" strokeWidth="12" strokeLinecap="round" />
        <path d="M 42 -26 A 54 54 0 0 1 54 8" fill="none" stroke="#F43F5E" strokeWidth="12" strokeLinecap="round" />
        <line x1="0" y1="8" x2="22" y2="-28" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="0" cy="8" r="5" fill="#22D3EE" />
        <text x="0" y="38" textAnchor="middle" fill="#FDA4AF" fontSize="14" fontWeight="700" style={{ fontFamily: MONO }}>
          10.32%
        </text>
        <text x="0" y="56" textAnchor="middle" fill="#64748B" fontSize="9" style={{ fontFamily: MONO }}>
          vs 7.07% Baseline
        </text>
        <text x="0" y="76" textAnchor="middle" fill="#22D3EE" fontSize="9" style={{ fontFamily: MONO }}>
          307K APPLICATIONS
        </text>
      </g>
    </svg>
  );
}

/* 5. Indian E-Commerce — Glowing donut chart + 4 horizontal regional GMV bars */
function EcommerceVisual() {
  const regions = [
    { name: 'Mumbai', w: 148, color: '#22D3EE', val: '34%' },
    { name: 'Bengaluru', w: 122, color: '#10B981', val: '28%' },
    { name: 'Delhi', w: 98, color: '#38BDF8', val: '22%' },
    { name: 'Pune', w: 72, color: '#F59E0B', val: '16%' },
  ];

  return (
    <svg viewBox="0 0 480 270" className="w-full h-full" role="img" aria-label="Indian E-Commerce donut and regional GMV bars">
      <GridBackdrop id="ecommerce" />
      <text x="24" y="32" fill="#94A3B8" fontSize="10" fontWeight="600" letterSpacing="1.4" style={{ fontFamily: MONO }}>
        CATEGORY MIX &amp; REGIONAL GMV
      </text>

      {/* Left: Multi-segment Donut */}
      <g transform="translate(120,140)">
        <circle r="64" fill="none" stroke="#1E293B" strokeWidth="22" />
        {/* Electronics */}
        <circle r="64" fill="none" stroke="#22D3EE" strokeWidth="22" strokeDasharray="150 252" transform="rotate(-90)" />
        {/* Fashion */}
        <circle r="64" fill="none" stroke="#10B981" strokeWidth="22" strokeDasharray="104 298" strokeDashoffset="-152" transform="rotate(-90)" />
        {/* Home */}
        <circle r="64" fill="none" stroke="#F59E0B" strokeWidth="22" strokeDasharray="82 320" strokeDashoffset="-258" transform="rotate(-90)" />
        {/* Beauty */}
        <circle r="64" fill="none" stroke="#F43F5E" strokeWidth="22" strokeDasharray="60 342" strokeDashoffset="-342" transform="rotate(-90)" />
        <text y="-3" textAnchor="middle" fill="#F8FAFC" fontSize="13" fontWeight="700" style={{ fontFamily: MONO }}>GMV</text>
        <text y="13" textAnchor="middle" fill="#22D3EE" fontSize="9.5" style={{ fontFamily: MONO }}>2022–24</text>
      </g>

      {/* Legend under donut */}
      <g transform="translate(34,234)" fontSize="9" style={{ fontFamily: MONO }}>
        <circle cx="0" cy="-3" r="3" fill="#22D3EE" /><text x="7" y="0" fill="#94A3B8">Electronics</text>
        <circle cx="84" cy="-3" r="3" fill="#10B981" /><text x="91" y="0" fill="#94A3B8">Fashion</text>
        <circle cx="148" cy="-3" r="3" fill="#F59E0B" /><text x="155" y="0" fill="#94A3B8">Home</text>
        <circle cx="198" cy="-3" r="3" fill="#F43F5E" /><text x="205" y="0" fill="#94A3B8">Beauty</text>
      </g>

      {/* Right: 4 Regional GMV Bars */}
      <g transform="translate(242,74)">
        {regions.map((r, i) => (
          <g key={r.name} transform={`translate(0,${i * 42})`}>
            <text x="0" y="0" fill="#E2E8F0" fontSize="10.5" fontWeight="600" style={{ fontFamily: MONO }}>{r.name}</text>
            <text x="208" y="0" textAnchor="end" fill={r.color} fontSize="10" style={{ fontFamily: MONO }}>{r.val}</text>
            <rect x="0" y="8" width="208" height="12" rx="6" fill="#0F172A" stroke="#1E293B" />
            <rect x="0" y="8" width={r.w} height="12" rx="6" fill={r.color} fillOpacity="0.82" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* 6. UPI Recon Engine — 3-way pipeline schematic */
function UpiReconVisual() {
  return (
    <svg viewBox="0 0 480 270" className="w-full h-full" role="img" aria-label="UPI 3-way reconciliation pipeline diagram">
      <GridBackdrop id="upirecon" />
      <text x="24" y="32" fill="#94A3B8" fontSize="10" fontWeight="600" letterSpacing="1.4" style={{ fontFamily: MONO }}>
        3-WAY RECONCILIATION PIPELINE
      </text>
      <g transform="translate(382,16)">
        <rect width="74" height="22" rx="6" fill="#0B1120" stroke="#22D3EE" strokeOpacity="0.55" />
        <text x="37" y="14.5" textAnchor="middle" fill="#22D3EE" fontSize="9.5" fontWeight="600" style={{ fontFamily: MONO }}>
          40K TXNS
        </text>
      </g>

      {/* Connector lines: Inputs -> Recon Engine */}
      <path d="M 138 78 C 170 78, 170 140, 198 140" fill="none" stroke="#22D3EE" strokeWidth="1.8" strokeOpacity="0.7" />
      <path d="M 138 140 L 198 140" fill="none" stroke="#22D3EE" strokeWidth="1.8" strokeOpacity="0.9" />
      <path d="M 138 202 C 170 202, 170 140, 198 140" fill="none" stroke="#22D3EE" strokeWidth="1.8" strokeOpacity="0.7" />

      {/* Connector lines: Recon Engine -> Outputs */}
      <path d="M 296 140 C 318 140, 318 98, 338 98" fill="none" stroke="#10B981" strokeWidth="2" />
      <path d="M 296 140 C 318 140, 318 182, 338 182" fill="none" stroke="#F43F5E" strokeWidth="2" />

      {/* 3 Input Nodes */}
      {[
        { y: 58, label: 'Merchant Logs' },
        { y: 120, label: 'Gateway' },
        { y: 182, label: 'Bank Stmt' },
      ].map((n) => (
        <g key={n.label} transform={`translate(24,${n.y})`}>
          <rect width="114" height="40" rx="8" fill="#0B1120" stroke="#22D3EE" strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="14" cy="20" r="3" fill="#22D3EE" />
          <text x="64" y="23.5" textAnchor="middle" fill="#E2E8F0" fontSize="10" fontWeight="600" style={{ fontFamily: MONO }}>
            {n.label}
          </text>
        </g>
      ))}

      {/* Center Recon Engine Node */}
      <g transform="translate(198,108)">
        <rect width="98" height="64" rx="12" fill="#0F172A" stroke="#22D3EE" strokeWidth="2" />
        <text x="49" y="28" textAnchor="middle" fill="#22D3EE" fontSize="10.5" fontWeight="700" style={{ fontFamily: MONO }}>
          RECON
        </text>
        <text x="49" y="44" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="600" style={{ fontFamily: MONO }}>
          ENGINE
        </text>
      </g>

      {/* Output: Matched */}
      <g transform="translate(338,74)">
        <rect width="120" height="48" rx="9" fill="#052E22" stroke="#10B981" strokeWidth="1.6" />
        <text x="60" y="21" textAnchor="middle" fill="#6EE7B7" fontSize="12" fontWeight="700" style={{ fontFamily: MONO }}>
          98.4%
        </text>
        <text x="60" y="36" textAnchor="middle" fill="#A7F3D0" fontSize="9.5" style={{ fontFamily: MONO }}>
          Matched
        </text>
      </g>

      {/* Output: Exception */}
      <g transform="translate(338,158)">
        <rect width="120" height="48" rx="9" fill="#2A0C15" stroke="#F43F5E" strokeWidth="1.6" />
        <text x="60" y="21" textAnchor="middle" fill="#FDA4AF" fontSize="12" fontWeight="700" style={{ fontFamily: MONO }}>
          1.6%
        </text>
        <text x="60" y="36" textAnchor="middle" fill="#FECDD3" fontSize="9.5" style={{ fontFamily: MONO }}>
          Exception
        </text>
      </g>
    </svg>
  );
}

/* 7. CityPulse — Dark urban grid map + 4 glowing concentric telemetry nodes + pulse line */
function CityPulseVisual() {
  const nodes = [
    { x: 108, y: 92, c: '#22D3EE', r: 22 },
    { x: 244, y: 74, c: '#10B981', r: 26 },
    { x: 356, y: 122, c: '#22D3EE', r: 20 },
    { x: 186, y: 162, c: '#10B981', r: 18 },
  ];

  return (
    <svg viewBox="0 0 480 270" className="w-full h-full" role="img" aria-label="CityPulse urban telemetry node map">
      <GridBackdrop id="citypulse" />
      <text x="24" y="32" fill="#94A3B8" fontSize="10" fontWeight="600" letterSpacing="1.4" style={{ fontFamily: MONO }}>
        CIVIC TELEMETRY NETWORK
      </text>

      {/* Stylized urban road diagonals */}
      <path d="M 32 184 L 180 110 L 310 156 L 448 64" fill="none" stroke="#1E293B" strokeWidth="3" />
      <path d="M 64 56 L 200 130 L 368 78" fill="none" stroke="#1E293B" strokeWidth="2.5" />

      {/* Active glowing route lines */}
      <path d="M 108 92 L 244 74 L 356 122 L 186 162 Z" fill="none" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4" />
      <line x1="108" y1="92" x2="186" y2="162" stroke="#10B981" strokeOpacity="0.55" strokeWidth="1.4" />

      {/* 4 Concentric telemetry nodes */}
      {nodes.map((n, idx) => (
        <g key={idx}>
          <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} fillOpacity="0.09" stroke={n.c} strokeOpacity="0.35" strokeWidth="1" />
          <circle cx={n.x} cy={n.y} r={n.r * 0.56} fill={n.c} fillOpacity="0.18" stroke={n.c} strokeOpacity="0.6" strokeWidth="1" />
          <circle cx={n.x} cy={n.y} r="4.5" fill={n.c} />
        </g>
      ))}

      {/* Bottom live cyan activity pulse line */}
      <rect x="24" y="206" width="432" height="44" rx="8" fill="#0B1120" stroke="#1E293B" />
      <text x="38" y="224" fill="#22D3EE" fontSize="9" style={{ fontFamily: MONO }}>LIVE API STREAM</text>
      <polyline
        points="38,238 112,238 128,220 140,244 152,228 164,238 242,238 256,216 268,244 282,230 296,238 380,238 394,224 406,242 420,238 442,238"
        fill="none"
        stroke="#22D3EE"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* 8. FreshAlert — Food inventory shelf-life countdown bars + MySQL Live pill */
function FreshAlertVisual() {
  const items = [
    { name: 'Fresh • 8d', sku: 'BATCH #A-104', w: 300, color: '#10B981', pct: '82%' },
    { name: 'Expiring • 2d', sku: 'BATCH #B-219', w: 150, color: '#F59E0B', pct: '40%' },
    { name: 'Alert • 0d', sku: 'BATCH #C-308', w: 48, color: '#F43F5E', pct: '12%' },
  ];

  return (
    <svg viewBox="0 0 480 270" className="w-full h-full" role="img" aria-label="FreshAlert shelf-life inventory tracker">
      <GridBackdrop id="freshalert" />
      <text x="24" y="34" fill="#94A3B8" fontSize="10" fontWeight="600" letterSpacing="1.4" style={{ fontFamily: MONO }}>
        SHELF-LIFE MONITOR
      </text>
      <g transform="translate(358,18)">
        <rect width="98" height="22" rx="11" fill="#052E22" stroke="#10B981" strokeOpacity="0.65" />
        <circle cx="13" cy="11" r="3" fill="#10B981" />
        <text x="55" y="14.5" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontWeight="600" style={{ fontFamily: MONO }}>
          MySQL Live
        </text>
      </g>

      {items.map((item, idx) => (
        <g key={item.name} transform={`translate(24,${60 + idx * 62})`}>
          <rect width="432" height="50" rx="10" fill="#0B1120" stroke={item.color} strokeOpacity="0.38" />
          <circle cx="18" cy="18" r="4" fill={item.color} />
          <text x="30" y="21" fill="#F8FAFC" fontSize="11" fontWeight="600" style={{ fontFamily: MONO }}>
            {item.name}
          </text>
          <text x="414" y="21" textAnchor="end" fill="#64748B" fontSize="9.5" style={{ fontFamily: MONO }}>
            {item.sku}
          </text>
          <rect x="18" y="32" width="368" height="8" rx="4" fill="#1E293B" />
          <rect x="18" y="32" width={item.w} height="8" rx="4" fill={item.color} fillOpacity="0.88" />
          <text x="414" y="39" textAnchor="end" fill={item.color} fontSize="9.5" fontWeight="600" style={{ fontFamily: MONO }}>
            {item.pct}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* 9. FraudShield PS2 — Streaming waveform w/ 2 anomaly spikes + XGBoost gauge + micro-pipeline */
function FraudShieldVisual() {
  return (
    <svg viewBox="0 0 480 270" className="w-full h-full" role="img" aria-label="FraudShield real-time streaming anomaly waveform">
      <GridBackdrop id="fraudshield" />

      {/* Micro pipeline pills */}
      <g transform="translate(24,18)" fontSize="9.5" fontWeight="600" style={{ fontFamily: MONO }}>
        <rect width="62" height="22" rx="6" fill="#0B1120" stroke="#22D3EE" strokeOpacity="0.55" />
        <text x="31" y="14.5" textAnchor="middle" fill="#22D3EE">Kafka</text>
        <text x="74" y="14.5" textAnchor="middle" fill="#64748B">→</text>
        <rect x="86" y="0" width="60" height="22" rx="6" fill="#0B1120" stroke="#F59E0B" strokeOpacity="0.55" />
        <text x="116" y="14.5" textAnchor="middle" fill="#FDE68A">Spark</text>
        <text x="158" y="14.5" textAnchor="middle" fill="#64748B">→</text>
        <rect x="170" y="0" width="60" height="22" rx="6" fill="#0B1120" stroke="#F43F5E" strokeOpacity="0.55" />
        <text x="200" y="14.5" textAnchor="middle" fill="#FDA4AF">Redis</text>
      </g>

      {/* Left: Streaming waveform with 2 crimson spikes */}
      <g transform="translate(24,58)">
        <rect width="286" height="178" rx="10" fill="#0B1120" stroke="#1E293B" />
        <line x1="12" y1="74" x2="274" y2="74" stroke="#F43F5E" strokeOpacity="0.4" strokeDasharray="4 4" />
        <polyline
          points="14,132 42,126 62,138 82,122 98,38 112,134 138,128 164,132 186,120 206,52 222,130 250,124 272,132"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Highlighted fraud anomaly spikes */}
        <circle cx="98" cy="38" r="10" fill="#F43F5E" fillOpacity="0.22" stroke="#F43F5E" strokeWidth="1.5" />
        <circle cx="98" cy="38" r="3.5" fill="#F43F5E" />
        <circle cx="206" cy="52" r="10" fill="#F43F5E" fillOpacity="0.22" stroke="#F43F5E" strokeWidth="1.5" />
        <circle cx="206" cy="52" r="3.5" fill="#F43F5E" />
        <text x="14" y="164" fill="#64748B" fontSize="9" style={{ fontFamily: MONO }}>
          VELOCITY ANOMALY STREAM (ms)
        </text>
      </g>

      {/* Right: Semicircular XGBoost Risk: 94% gauge */}
      <g transform="translate(390,148)">
        <rect x="-66" y="-90" width="132" height="178" rx="10" fill="#0B1120" stroke="#F43F5E" strokeOpacity="0.45" />
        <path d="M -46 6 A 46 46 0 0 1 46 6" fill="none" stroke="#1E293B" strokeWidth="11" strokeLinecap="round" />
        <path d="M -46 6 A 46 46 0 0 1 42 -12" fill="none" stroke="#F43F5E" strokeWidth="11" strokeLinecap="round" />
        <text x="0" y="34" textAnchor="middle" fill="#FDA4AF" fontSize="18" fontWeight="700" style={{ fontFamily: MONO }}>
          94%
        </text>
        <text x="0" y="54" textAnchor="middle" fill="#94A3B8" fontSize="9" style={{ fontFamily: MONO }}>
          XGBoost Risk
        </text>
        <text x="0" y="72" textAnchor="middle" fill="#22D3EE" fontSize="8.5" style={{ fontFamily: MONO }}>
          FLAGGED
        </text>
      </g>
    </svg>
  );
}

/* 10. Fake News Detection — Tokenized confidence bar + 2x2 Confusion Matrix + F1 badge */
function FakeNewsVisual() {
  return (
    <svg viewBox="0 0 480 270" className="w-full h-full" role="img" aria-label="Fake News NLP classifier and confusion matrix">
      <GridBackdrop id="fakenews" />
      <text x="24" y="32" fill="#94A3B8" fontSize="10" fontWeight="600" letterSpacing="1.4" style={{ fontFamily: MONO }}>
        NLP CREDIBILITY CLASSIFIER
      </text>
      <g transform="translate(352,16)">
        <rect width="104" height="22" rx="11" fill="#052E22" stroke="#10B981" strokeOpacity="0.7" />
        <text x="52" y="14.5" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontWeight="600" style={{ fontFamily: MONO }}>
          F1-Score: 0.94
        </text>
      </g>

      {/* Left: Tokenized confidence bar */}
      <g transform="translate(24,62)">
        <rect width="222" height="172" rx="10" fill="#0B1120" stroke="#334155" />
        <text x="16" y="26" fill="#22D3EE" fontSize="9.5" fontWeight="600" style={{ fontFamily: MONO }}>
          CONFIDENCE SCORE
        </text>

        {/* Authentic bar */}
        <text x="16" y="58" fill="#6EE7B7" fontSize="10" style={{ fontFamily: MONO }}>Authentic</text>
        <text x="206" y="58" textAnchor="end" fill="#6EE7B7" fontSize="10" style={{ fontFamily: MONO }}>84%</text>
        <rect x="16" y="66" width="190" height="14" rx="7" fill="#1E293B" />
        <rect x="16" y="66" width="160" height="14" rx="7" fill="#10B981" fillOpacity="0.85" />

        {/* Misinformation bar */}
        <text x="16" y="106" fill="#FDA4AF" fontSize="10" style={{ fontFamily: MONO }}>Misinformation</text>
        <text x="206" y="106" textAnchor="end" fill="#FDA4AF" fontSize="10" style={{ fontFamily: MONO }}>16%</text>
        <rect x="16" y="114" width="190" height="14" rx="7" fill="#1E293B" />
        <rect x="16" y="114" width="32" height="14" rx="7" fill="#F43F5E" fillOpacity="0.85" />

        <text x="16" y="152" fill="#64748B" fontSize="8.5" style={{ fontFamily: MONO }}>
          TF-IDF • SCIKIT-LEARN • FLASK
        </text>
      </g>

      {/* Right: 2x2 Confusion Matrix heatmap */}
      <g transform="translate(268,62)">
        <text x="94" y="-8" textAnchor="middle" fill="#94A3B8" fontSize="9" style={{ fontFamily: MONO }}>
          CONFUSION MATRIX
        </text>
        <rect x="0" y="0" width="90" height="82" rx="8" fill="#10B981" fillOpacity="0.28" stroke="#10B981" />
        <text x="45" y="34" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700" style={{ fontFamily: MONO }}>TP</text>
        <text x="45" y="54" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="700" style={{ fontFamily: MONO }}>94%</text>

        <rect x="98" y="0" width="90" height="82" rx="8" fill="#F43F5E" fillOpacity="0.16" stroke="#F43F5E" strokeOpacity="0.6" />
        <text x="143" y="34" textAnchor="middle" fill="#FDA4AF" fontSize="11" fontWeight="700" style={{ fontFamily: MONO }}>FP</text>
        <text x="143" y="54" textAnchor="middle" fill="#FECDD3" fontSize="14" fontWeight="700" style={{ fontFamily: MONO }}>6%</text>

        <rect x="0" y="90" width="90" height="82" rx="8" fill="#F59E0B" fillOpacity="0.16" stroke="#F59E0B" strokeOpacity="0.6" />
        <text x="45" y="124" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700" style={{ fontFamily: MONO }}>FN</text>
        <text x="45" y="144" textAnchor="middle" fill="#FEF3C7" fontSize="14" fontWeight="700" style={{ fontFamily: MONO }}>5%</text>

        <rect x="98" y="90" width="90" height="82" rx="8" fill="#22D3EE" fillOpacity="0.26" stroke="#22D3EE" />
        <text x="143" y="124" textAnchor="middle" fill="#67E8F9" fontSize="11" fontWeight="700" style={{ fontFamily: MONO }}>TN</text>
        <text x="143" y="144" textAnchor="middle" fill="#F8FAFC" fontSize="14" fontWeight="700" style={{ fontFamily: MONO }}>95%</text>
      </g>
    </svg>
  );
}

export function ProjectVisual({ slug, className = '' }: ProjectVisualProps) {
  return (
    <div className={`w-full h-full bg-[#070B14] select-none ${className}`}>
      {(() => {
        switch (slug) {
          case 'testdrift':
            return <TestDriftVisual />;
          case 'swiftmargin':
            return <SwiftMarginVisual />;
          case 'marginpulse':
            return <MarginPulseVisual />;
          case 'lending-risk':
            return <LendingRiskVisual />;
          case 'ecommerce':
            return <EcommerceVisual />;
          case 'upi-recon':
            return <UpiReconVisual />;
          case 'citypulse':
            return <CityPulseVisual />;
          case 'freshalert':
            return <FreshAlertVisual />;
          case 'fraudshield':
            return <FraudShieldVisual />;
          case 'fake-news':
            return <FakeNewsVisual />;
          default:
            return <TestDriftVisual />;
        }
      })()}
    </div>
  );
}
