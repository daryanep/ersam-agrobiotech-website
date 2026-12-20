import { useCallback, type MouseEvent, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty('--spot-x', `${x}%`);
    event.currentTarget.style.setProperty('--spot-y', `${y}%`);
  }, []);

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`spotlight-card relative rounded-[var(--radius-card)] border border-border-hair bg-surface ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
