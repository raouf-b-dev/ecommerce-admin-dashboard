import { StatusBadge } from '@/components/ui/status-badge';

type UserStatusBadgeProps = {
  isActive: boolean;
  className?: string;
};

/** Active or deactivated state of a user account. */
export function UserStatusBadge({ isActive, className }: UserStatusBadgeProps) {
  return (
    <StatusBadge
      variant={isActive ? 'positive' : 'neutral'}
      label={isActive ? 'Active' : 'Inactive'}
      className={className}
    />
  );
}
