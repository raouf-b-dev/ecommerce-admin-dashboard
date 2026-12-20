import { render, screen } from '@testing-library/react';
import { ProductStatusBadge } from '@/features/products/components/product-status-badge';

describe('ProductStatusBadge', () => {
  it('shows an active product as positive', () => {
    render(<ProductStatusBadge isActive />);

    expect(screen.getByText('Active').parentElement).toHaveAttribute(
      'data-variant',
      'positive',
    );
  });

  it('shows an inactive product as neutral', () => {
    render(<ProductStatusBadge isActive={false} />);

    expect(screen.getByText('Inactive').parentElement).toHaveAttribute(
      'data-variant',
      'neutral',
    );
  });
});
