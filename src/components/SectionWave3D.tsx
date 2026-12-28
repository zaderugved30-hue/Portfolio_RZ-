import { useEffect, useRef } from 'react';

interface SectionWave3DProps {
  /** Subtle phase shift so adjacent waves never look cloned */
  variant?: number;
}

/**
 * Reusable 60fps 3D perspective multi-strand sine-wave ribbon divider.
 * Uses CSS 3D perspective + lightweight HTML5 Canvas with a luminous
 * cyan-to-emerald specular light pulse gliding left-to-right and soft
 * horizontal edge fading. Responds subtly to scroll and pauses when
 * prefers-reduced-motion is enabled.
 */
export function SectionWave3D({ variant = 0 }: SectionWave3DProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let startTime = performance.now();
    let isVisible = true;
    let scrollParallax = 0;

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(64, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawWave = (elapsedSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const strandCount = 7;
      const step = Math.max(8, Math.floor(width / 120));
      const baseTime = elapsedSec * 0.95 + variant * 1.45;
      const pulseCenter = ((elapsedSec * 0.19 + variant * 0.27) % 1.45) - 0.22; // -0.22 to 1.23

      // Soft horizon guide line
      const guideGrad = ctx.createLinearGradient(0, 0, width, 0);
      guideGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
      guideGrad.addColorStop(0.5, 'rgba(148, 163, 184, 0.1)');
      guideGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.strokeStyle = guideGrad;
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.56);
      ctx.lineTo(width, height * 0.56);
      ctx.stroke();

      for (let s = 0; s < strandCount; s++) {
        const depth = s / (strandCount - 1); // 0 = back, 1 = front ridge
        const freq = 0.0046 + depth * 0.0014;
        const amp = (8 + depth * 11) * (1 - Math.abs(depth - 0.6) * 0.15);
        const yCenter =
          height * (0.44 + depth * 0.22) + (scrollParallax * (depth - 0.5) * 10);
        const phase = baseTime * (0.72 + depth * 0.35) + s * 0.52;

        // Horizontal cyan-to-emerald gradient with traveling specular pulse
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        const baseAlpha = 0.11 + depth * 0.22;
        const p0 = Math.max(0.05, Math.min(0.95, pulseCenter - 0.18));
        const p1 = Math.max(0.06, Math.min(0.96, pulseCenter));
        const p2 = Math.max(0.07, Math.min(0.97, pulseCenter + 0.18));

        grad.addColorStop(0, 'rgba(34, 211, 238, 0)');
        if (pulseCenter > 0.08 && pulseCenter < 0.92) {
          grad.addColorStop(Math.max(0.02, p0), `rgba(34, 211, 238, ${(baseAlpha * 0.65).toFixed(3)})`);
          grad.addColorStop(
            p1,
            depth > 0.55
              ? `rgba(16, 185, 129, ${(0.58 + depth * 0.24).toFixed(3)})`
              : `rgba(34, 211, 238, ${(0.52 + depth * 0.28).toFixed(3)})`
          );
          grad.addColorStop(Math.min(0.98, p2), `rgba(16, 185, 129, ${(baseAlpha * 0.55).toFixed(3)})`);
        } else {
          grad.addColorStop(0.35, `rgba(34, 211, 238, ${baseAlpha.toFixed(3)})`);
          grad.addColorStop(0.68, `rgba(16, 185, 129, ${(baseAlpha * 0.9).toFixed(3)})`);
        }
        grad.addColorStop(1, 'rgba(16, 185, 129, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.75 + depth * 0.65;
        ctx.beginPath();

        for (let x = 0; x <= width + step; x += step) {
          const normX = x / width;
          // Taper wave slightly near left & right screen edges
          const envelope = Math.sin(Math.min(1, Math.max(0, normX)) * Math.PI);
          const y =
            yCenter +
            Math.sin(x * freq + phase) * amp * (0.4 + 0.6 * envelope) +
            Math.cos(x * freq * 1.9 - phase * 0.65) * (amp * 0.28) * envelope;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const elapsed = (now - startTime) / 1000;
      drawWave(elapsed);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!prefersReduced && !rafId && isVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      const viewportH = window.innerHeight || 1;
      const progress = (rect.top + rect.height / 2) / viewportH - 0.5;
      scrollParallax = Math.max(-1, Math.min(1, progress));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) {
          if (prefersReduced) {
            drawWave(variant * 1.2);
          } else {
            startLoop();
          }
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: '120px 0px' }
    );

    resize();
    handleScroll();
    drawWave(variant * 1.2);
    observer.observe(wrapper);

    window.addEventListener('resize', resize, { passive: true });
    if (!prefersReduced) {
      window.addEventListener('scroll', handleScroll, { passive: true });
      startLoop();
    }

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [variant]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative w-full h-16 md:h-20 overflow-hidden pointer-events-none select-none"
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
      }}
    >
      <div
        className="w-full h-full flex items-center justify-center"
        style={{
          transform: 'perspective(800px) rotateX(55deg) scaleY(1.38)',
          transformOrigin: 'center center',
        }}
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>
    </div>
  );
}
