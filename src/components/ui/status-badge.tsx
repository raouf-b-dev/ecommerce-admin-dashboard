import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Semantic tone of a status pill. Features map their own statuses to a tone
 * (orders, stock, active flags); this primitive knows no domain values.
 */
export type StatusBadgeVariant =
  'neutral' | 'primary' | 'positive' | 'warning' | 'negative' | 'info';

type StatusBadgeProps = {
  variant: StatusBadgeVariant;
  label: ReactNode;
  /** Show the leading dot. Defaults to true. */
  dot?: boolean;
  /** Overrides the tone's dot color, for a feature with its own dot scale. */
  dotClassName?: string;
  className?: string;
};

const VARIANT_CLASSES: Record<
  StatusBadgeVariant,
  { pill: string; dot: string }
> = {
  neutral: {
    pill: 'bg-secondary text-secondary-foreground border-border',
    dot: 'bg-muted-foreground',
  },
  primary: {
    pill: 'bg-primary/10 text-primary border-primary/30',
    dot: 'bg-primary',
  },
  positive: {
    pill: 'bg-tint-1 text-tint-1-foreground border-positive/30',
    dot: 'bg-positive',
  },
  warning: {
    pill: 'bg-tint-2 text-tint-2-foreground border-tint-2-foreground/25',
    dot: 'bg-tint-2-foreground',
  },
  negative: {
    pill: 'bg-tint-4 text-tint-4-foreground border-negative/30',
    dot: 'bg-negative',
  },
  info: {
    pill: 'bg-tint-3 text-tint-3-foreground border-tint-3-foreground/25',
    dot: 'bg-tint-3-foreground',
  },
};

export function StatusBadge({
  variant,
  label,
  dot = true,
  dotClassName,
  className,
}: StatusBadgeProps) {
  const classes = VARIANT_CLASSES[variant];

  return (
    <span
      data-variant={variant}
      className={cn(
        'inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-sm font-medium',
        classes.pill,
        className,
      )}
    >
      {dot ? (
        <span
          className={cn(
            'h-1.5 w-1.5 shrink-0 rounded-full',
            dotClassName ?? classes.dot,
          )}
          aria-hidden="true"
        />
      ) : null}
      <span className="truncate capitalize">{label}</span>
    </span>
  );
}
