import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Scroll-linked rappelling spider gliding smoothly along a thin silver
 * silk thread down the far right edge of desktop viewports.
 */
export function ScrollRappellingSpider() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Thread height grows smoothly from 24px to 560px (clamped visually)
  const lineHeight = useTransform(smoothProgress, [0, 1], ['24px', '68vh']);
  const spiderY = useTransform(smoothProgress, [0, 1], ['16px', 'calc(68vh - 10px)']);

  return (
    <div
      aria-hidden="true"
      className="hidden lg:block fixed right-4 top-20 z-30 pointer-events-none select-none w-10 h-[76vh]"
    >
      {/* Silk anchor thread */}
      <motion.div
        style={{ height: lineHeight }}
        className="mx-auto w-[1.2px] bg-gradient-to-b from-on-surface-variant/10 via-on-surface/55 to-primary/85 shadow-[0_0_8px_rgba(34,211,238,0.45)]"
      />

      {/* Miniature glowing cyan/crimson vector spider */}
      <motion.div
        style={{ top: spiderY }}
        className="absolute left-1/2 -translate-x-1/2 w-8 h-8 flex items-center justify-center"
      >
        <svg viewBox="0 0 36 36" fill="none" className="w-7 h-7 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
          <g stroke="#E2E8F0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 15 14 L 8 8 L 4 12" />
            <path d="M 14 17 L 6 15 L 2 20" />
            <path d="M 14 20 L 7 24 L 4 30" />
            <path d="M 21 14 L 28 8 L 32 12" />
            <path d="M 22 17 L 30 15 L 34 20" />
            <path d="M 22 20 L 29 24 L 32 30" />
          </g>
          <circle cx="18" cy="14" r="3" fill="#070B14" stroke="#22D3EE" strokeWidth="1" />
          <ellipse cx="18" cy="21" rx="4.2" ry="5.6" fill="#0F172A" stroke="#22D3EE" strokeWidth="0.9" />
          <path d="M 18 18 L 19.6 21 L 18 24 L 16.4 21 Z" fill="#E11D48" />
        </svg>
      </motion.div>
    </div>
  );
}
