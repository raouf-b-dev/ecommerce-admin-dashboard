import { StatusBadge } from '@/components/ui/status-badge';

type ProductStatusBadgeProps = {
  isActive: boolean;
  className?: string;
};

/** Active or inactive state of a product or category. */
export function ProductStatusBadge({
  isActive,
  className,
}: ProductStatusBadgeProps) {
  return (
    <StatusBadge
      variant={isActive ? 'positive' : 'neutral'}
      label={isActive ? 'Active' : 'Inactive'}
      className={className}
    />
  );
}
