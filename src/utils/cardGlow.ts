import { MouseEvent } from 'react';

/**
 * Updates CSS custom properties (--mx, --my) on a .glass-card element
 * for a smooth 60fps cursor-reactive radial border glow with zero re-renders.
 */
export function handleGlassCardMouseMove(e: MouseEvent<HTMLElement>): void {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  e.currentTarget.style.setProperty('--mx', `${x}px`);
  e.currentTarget.style.setProperty('--my', `${y}px`);
}
