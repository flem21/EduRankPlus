import { cn } from '@/lib/utils';
import type { Difficulty } from '@/lib/types';

type DifficultyBadgeProps = {
  level: Difficulty;
  confidence?: number;
  className?: string;
};

export function DifficultyBadge({ level, confidence, className }: DifficultyBadgeProps) {
  const levelStyles: Record<Difficulty, { color: string, backgroundColor: string, borderColor: string }> = {
    Beginner: {
      color: 'hsl(var(--chart-2))',
      backgroundColor: 'hsla(var(--chart-2), 0.1)',
      borderColor: 'hsla(var(--chart-2), 0.2)',
    },
    Intermediate: {
      color: 'hsl(var(--chart-4))',
      backgroundColor: 'hsla(var(--chart-4), 0.1)',
      borderColor: 'hsla(var(--chart-4), 0.2)',
    },
    Advanced: {
      color: 'hsl(var(--chart-1))',
      backgroundColor: 'hsla(var(--chart-1), 0.1)',
      borderColor: 'hsla(var(--chart-1), 0.2)',
    },
  };

  const style = levelStyles[level];

  return (
    <span
      className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold', className)}
      style={style}
    >
      {level}
      {confidence && <span className="font-normal opacity-75">({confidence}%)</span>}
    </span>
  );
}
