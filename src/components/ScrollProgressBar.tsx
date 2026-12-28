import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Fixed 2px cyan scroll progress bar pinned to the top edge of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-on-primary-container to-secondary origin-left z-[60] pointer-events-none"
    />
  );
}
