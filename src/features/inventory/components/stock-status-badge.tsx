import {
  StatusBadge,
  type StatusBadgeVariant,
} from '@/components/ui/status-badge';
import { type InventorySeverity, resolveInventorySeverity } from '@/lib/status';

const SEVERITY_BADGE: Record<
  InventorySeverity,
  { variant: StatusBadgeVariant; label: string }
> = {
  critical: { variant: 'negative', label: 'Critical' },
  low: { variant: 'warning', label: 'Low stock' },
  healthy: { variant: 'positive', label: 'Healthy' },
};

type StockStatusBadgeProps = {
  status?: InventorySeverity;
  availableQuantity?: number;
  lowStockThreshold?: number;
  className?: string;
};

/** Renders nothing when the stock level cannot be classified. */
export function StockStatusBadge({
  status,
  availableQuantity,
  lowStockThreshold,
  className,
}: StockStatusBadgeProps) {
  const severity = resolveInventorySeverity(
    availableQuantity,
    lowStockThreshold,
    status,
  );
  if (!severity) {
    return null;
  }

  const badge = SEVERITY_BADGE[severity];
  return (
    <StatusBadge
      variant={badge.variant}
      label={badge.label}
      className={className}
    />
  );
}
