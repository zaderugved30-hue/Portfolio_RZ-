import { useEffect, useRef } from 'react';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

/**
 * Lightweight 60fps HTML5 Canvas interactive silk web & data-node network.
 * Moving the cursor weaves temporary luminous silver-cyan silk lines to
 * nearby nodes and gently releases them as the pointer moves away.
 * Respects prefers-reduced-motion.
 */
export function DataNodeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const initNodes = () => {
      const area = width * height;
      const count = Math.min(76, Math.max(28, Math.floor(area / 21000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: 1.3 + Math.random() * 1.15,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const maxLinkDist = 152;
      const mouseRadius = 225;

      if (!prefersReduced) {
        for (const n of nodes) {
          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < mouseRadius) {
              const pull = (1 - dist / mouseRadius) * 0.018;
              n.x += dx * pull;
              n.y += dy * pull;
            }
          }
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
        }
      }

      // Track nodes inside cursor silk-weaving radius
      const nearMouseNodes: NodePoint[] = [];

      // Ambient geometric web links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * 0.085;
            ctx.strokeStyle =
              i % 7 === 0
                ? `rgba(225, 29, 72, ${(alpha * 0.55).toFixed(4)})`
                : `rgba(148, 163, 184, ${alpha.toFixed(4)})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (md < mouseRadius) {
            nearMouseNodes.push(a);
            const alpha = (1 - md / mouseRadius) * 0.34;
            const silkGrad = ctx.createLinearGradient(a.x, a.y, mouse.x, mouse.y);
            silkGrad.addColorStop(0, `rgba(34, 211, 238, ${(alpha * 0.7).toFixed(4)})`);
            silkGrad.addColorStop(0.55, `rgba(226, 232, 240, ${alpha.toFixed(4)})`);
            silkGrad.addColorStop(1, `rgba(225, 29, 72, ${(alpha * 0.42).toFixed(4)})`);
            ctx.strokeStyle = silkGrad;
            ctx.lineWidth = 0.95;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Cross-weave concentric silk arcs between nearby cursor nodes
      if (mouse.active && nearMouseNodes.length >= 2) {
        const sorted = nearMouseNodes
          .slice(0, 8)
          .sort(
            (u, v) =>
              Math.atan2(u.y - mouse.y, u.x - mouse.x) -
              Math.atan2(v.y - mouse.y, v.x - mouse.x)
          );
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.14)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        for (let k = 0; k < sorted.length; k++) {
          const cur = sorted[k];
          const next = sorted[(k + 1) % sorted.length];
          if (Math.hypot(cur.x - next.x, cur.y - next.y) < 170) {
            ctx.moveTo(cur.x, cur.y);
            ctx.lineTo(next.x, next.y);
          }
        }
        ctx.stroke();
      }

      // Draw crisp nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const nearMouse =
          mouse.active && Math.hypot(n.x - mouse.x, n.y - mouse.y) < mouseRadius;
        ctx.fillStyle = nearMouse
          ? 'rgba(224, 242, 254, 0.55)'
          : i % 8 === 0
            ? 'rgba(225, 29, 72, 0.16)'
            : i % 4 === 0
              ? 'rgba(34, 211, 238, 0.16)'
              : 'rgba(148, 163, 184, 0.1)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, nearMouse ? n.radius + 0.6 : n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize, { passive: true });
    if (!prefersReduced) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
