import {
  StatusBadge,
  type StatusBadgeVariant,
} from '@/components/ui/status-badge';
import { formatStatusLabel } from '@/lib/format';
import { getOrderStatusDotClass } from '@/lib/status';

export function orderStatusVariant(status: string): StatusBadgeVariant {
  switch (status) {
    case 'delivered':
    case 'shipped':
      return 'positive';
    case 'confirmed':
      return 'info';
    case 'processing':
    case 'pending_payment':
      return 'warning';
    case 'payment_failed':
    case 'cancelled':
      return 'negative';
    default:
      return 'neutral';
  }
}

type OrderStatusBadgeProps = {
  status: string;
  className?: string;
};

export function OrderStatusBadge({ status, className }: OrderStatusBadgeProps) {
  return (
    <StatusBadge
      variant={orderStatusVariant(status)}
      label={formatStatusLabel(status)}
      dotClassName={getOrderStatusDotClass(status)}
      className={className}
    />
  );
}
