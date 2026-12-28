/**
 * Upgraded neo-noir spider artwork:
 * - HeroCornerWeb: crisp geometric webs in BOTH top-left and top-right corners (22%-28% opacity)
 * - HeroSpiderWeb: sharper, slightly larger animated spider at upper-right rim shooting a
 *   glowing silver-white web beam every 3.5s (and immediately on portrait hover) onto the ring
 * - NameAccentSpider: razor-thin silk thread + tiny bobbing micro spider hanging outside "d"
 * - CornerWebFiligree: reusable card corner web (10% rest -> 28% cyan/crimson on group-hover)
 */

export function HeroCornerWeb({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 280"
      fill="none"
      className={`pointer-events-none select-none absolute top-0 ${
        isLeft ? 'left-0' : 'right-0 scale-x-[-1]'
      } w-44 h-44 sm:w-64 sm:h-64 lg:w-72 lg:h-72 z-0`}
    >
      <defs>
        <linearGradient id={`heroWebGrad-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#94A3B8" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#E11D48" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <g stroke={`url(#heroWebGrad-${side})`} strokeWidth="1.05">
        {/* Radial spokes */}
        <line x1="0" y1="0" x2="268" y2="18" />
        <line x1="0" y1="0" x2="250" y2="82" />
        <line x1="0" y1="0" x2="206" y2="152" />
        <line x1="0" y1="0" x2="146" y2="212" />
        <line x1="0" y1="0" x2="76" y2="254" />
        <line x1="0" y1="0" x2="18" y2="268" />

        {/* Concentric scalloped silk rings */}
        <path d="M 56 4 Q 52 22 44 36 Q 34 48 20 54 Q 10 58 4 58" />
        <path d="M 106 8 Q 98 38 82 62 Q 62 84 38 98 Q 18 106 8 108" />
        <path d="M 156 12 Q 144 54 118 88 Q 90 120 56 140 Q 28 152 12 158" />
        <path d="M 206 15 Q 190 70 156 116 Q 118 158 74 184 Q 38 200 15 208" />
        <path d="M 254 18 Q 234 86 194 144 Q 146 196 92 226 Q 48 246 18 256" />
      </g>

      {/* Subtle crimson radial accent spoke */}
      <line x1="0" y1="0" x2="146" y2="212" stroke="#E11D48" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="0" y1="0" x2="250" y2="82" stroke="#22D3EE" strokeOpacity="0.26" strokeWidth="1" />
    </svg>
  );
}

interface HeroSpiderWebProps {
  hoverPulseKey: number;
}

export function HeroSpiderWeb({ hoverPulseKey }: HeroSpiderWebProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-14 -right-6 sm:-top-16 sm:-right-12 w-56 h-68 sm:w-64 sm:h-76 z-20"
    >
      <svg
        viewBox="0 0 260 310"
        fill="none"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient id="silkThreadGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#94A3B8" stopOpacity="0" />
            <stop offset="32%" stopColor="#E2E8F0" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="webShotBeamGrad" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="45%" stopColor="#E0F2FE" stopOpacity="0.95" />
            <stop offset="78%" stopColor="#22D3EE" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#E11D48" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="spiderBodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="45%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#090E1A" />
          </linearGradient>
          <filter id="spiderGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Continuous periodic glowing web-shot beam onto portrait outer ring (never crosses face) */}
        <path
          d="M 182 118 Q 124 134 62 178"
          stroke="url(#webShotBeamGrad)"
          strokeWidth="2.1"
          strokeLinecap="round"
          filter="url(#spiderGlow)"
          className="web-shot-strand"
        />
        <path
          d="M 182 118 Q 128 128 72 162"
          stroke="#E0F2FE"
          strokeOpacity="0.55"
          strokeWidth="0.85"
          strokeLinecap="round"
          className="web-shot-strand"
        />

        {/* Immediate hover-triggered burst beam */}
        {hoverPulseKey > 0 && (
          <path
            key={hoverPulseKey}
            d="M 182 118 Q 124 134 62 178"
            stroke="url(#webShotBeamGrad)"
            strokeWidth="2.6"
            strokeLinecap="round"
            filter="url(#spiderGlow)"
            className="web-shot-instant"
          />
        )}

        {/* Crisp radial web-impact pulse on outer portrait rim */}
        <g className="web-impact-ring">
          <circle
            cx="62"
            cy="178"
            r="11"
            stroke="#22D3EE"
            strokeWidth="1.4"
            fill="none"
          />
          <circle
            cx="62"
            cy="178"
            r="19"
            stroke="#E11D48"
            strokeOpacity="0.65"
            strokeWidth="0.9"
            fill="none"
          />
          <line x1="62" y1="162" x2="62" y2="194" stroke="#FFFFFF" strokeWidth="0.9" />
          <line x1="46" y1="178" x2="78" y2="178" stroke="#FFFFFF" strokeWidth="0.9" />
        </g>

        {/* Sharper, slightly larger animated spider at upper-right rim */}
        <g className="spider-bob">
          <line
            x1="186"
            y1="0"
            x2="186"
            y2="98"
            stroke="url(#silkThreadGrad)"
            strokeWidth="1.35"
          />

          <g transform="translate(186, 118)" filter="url(#spiderGlow)">
            {/* Animated twitching legs left */}
            <g
              stroke="#E2E8F0"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="spider-leg-twitch"
            >
              <path d="M -6 -5 L -18 -18 L -29 -10" />
              <path d="M -7 -1 L -23 -8 L -32 2" />
              <path d="M -7 4 L -23 9 L -29 21" />
              <path d="M -6 8 L -17 21 L -22 33" />
            </g>
            {/* Animated twitching legs right */}
            <g
              stroke="#E2E8F0"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="spider-leg-twitch"
            >
              <path d="M 6 -5 L 18 -18 L 29 -10" />
              <path d="M 7 -1 L 23 -8 L 32 2" />
              <path d="M 7 4 L 23 9 L 29 21" />
              <path d="M 6 8 L 17 21 L 22 33" />
            </g>

            {/* Cephalothorax */}
            <ellipse
              cx="0"
              cy="-5"
              rx="6"
              ry="7"
              fill="#070B14"
              stroke="#22D3EE"
              strokeWidth="1.35"
            />
            {/* Abdomen */}
            <path
              d="M 0 1 C 8.2 2.5 9.8 14.5 0 20.5 C -9.8 14.5 -8.2 2.5 0 1 Z"
              fill="url(#spiderBodyGrad)"
              stroke="#E0F2FE"
              strokeWidth="0.8"
            />
            {/* Crimson-cyan Spider-Verse emblem */}
            <path d="M 0 6 L 2.8 10.5 L 0 15 L -2.8 10.5 Z" fill="#E11D48" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Tiny sleek geometric spider hanging from a razor-thin silk thread
 * outside the bottom-right edge of the letter "d" in "Rugved".
 */
export function NameAccentSpider() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none select-none absolute -right-5 top-[72%] hidden sm:inline-block w-8 h-16"
    >
      <svg viewBox="0 0 36 72" fill="none" className="w-full h-full overflow-visible">
        <g className="spider-name-bob">
          <line
            x1="18"
            y1="0"
            x2="18"
            y2="38"
            stroke="#CBD5E1"
            strokeOpacity="0.6"
            strokeWidth="0.9"
          />
          <g transform="translate(18, 46)">
            <g stroke="#22D3EE" strokeWidth="1" strokeLinecap="round">
              <path d="M -2 -2 L -7 -6 L -10 -3" />
              <path d="M -2 0 L -8 -2 L -11 2" />
              <path d="M -2 2 L -7 5 L -9 9" />
              <path d="M 2 -2 L 7 -6 L 10 -3" />
              <path d="M 2 0 L 8 -2 L 11 2" />
              <path d="M 2 2 L 7 5 L 9 9" />
            </g>
            <circle cx="0" cy="-2" r="2.2" fill="#0B1120" stroke="#E0F2FE" strokeWidth="0.7" />
            <ellipse cx="0" cy="3.2" rx="2.8" ry="4" fill="#E11D48" fillOpacity="0.9" />
          </g>
        </g>
      </svg>
    </span>
  );
}

/**
 * Subtle corner spider-web filigree inside cards:
 * 10% opacity at rest, smoothly illuminating to 28% cyan/crimson on group-hover.
 */
export function CornerWebFiligree({ corner = 'tr' }: { corner?: 'tl' | 'tr' | 'bl' | 'br' }) {
  const transforms: Record<typeof corner, string> = {
    tl: 'top-0 left-0',
    tr: 'top-0 right-0 scale-x-[-1]',
    bl: 'bottom-0 left-0 scale-y-[-1]',
    br: 'bottom-0 right-0 scale-[-1]',
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      fill="none"
      className={`pointer-events-none select-none absolute w-24 h-24 sm:w-28 sm:h-28 opacity-40 group-hover:opacity-100 transition-opacity duration-300 ${transforms[corner]}`}
    >
      {/* Resting silver layer (10% net opacity) */}
      <g
        stroke="#CBD5E1"
        strokeOpacity="0.24"
        strokeWidth="0.9"
        className="group-hover:stroke-[#22D3EE] transition-colors duration-300"
      >
        <line x1="0" y1="0" x2="112" y2="10" />
        <line x1="0" y1="0" x2="96" y2="52" />
        <line x1="0" y1="0" x2="62" y2="92" />
        <line x1="0" y1="0" x2="14" y2="112" />
        <path d="M 32 3 Q 28 18 18 28 Q 10 34 4 36" />
        <path d="M 62 6 Q 54 32 36 52 Q 20 62 8 66" />
        <path d="M 92 9 Q 80 46 54 74 Q 32 88 12 96" />
      </g>
      {/* Subtle crimson accent spoke illuminated on hover */}
      <line
        x1="0"
        y1="0"
        x2="62"
        y2="92"
        stroke="#E11D48"
        strokeOpacity="0.28"
        strokeWidth="0.9"
      />
    </svg>
  );
}
