import { render, screen } from '@testing-library/react';
import { UserStatusBadge } from '@/features/users/components/user-status-badge';

describe('UserStatusBadge', () => {
  it('shows an active account as positive', () => {
    render(<UserStatusBadge isActive />);

    expect(screen.getByText('Active').parentElement).toHaveAttribute(
      'data-variant',
      'positive',
    );
  });

  it('shows a deactivated account as neutral', () => {
    render(<UserStatusBadge isActive={false} />);

    expect(screen.getByText('Inactive').parentElement).toHaveAttribute(
      'data-variant',
      'neutral',
    );
  });
});
