import { render, screen } from '@testing-library/react';
import { StockStatusBadge } from '@/features/inventory/components/stock-status-badge';

describe('StockStatusBadge', () => {
  it.each([
    [0, 'Critical', 'negative'],
    [3, 'Low stock', 'warning'],
    [20, 'Healthy', 'positive'],
  ] as const)(
    'shows %i available as %s',
    (availableQuantity, label, variant) => {
      render(
        <StockStatusBadge
          availableQuantity={availableQuantity}
          lowStockThreshold={5}
        />,
      );

      expect(screen.getByText(label).parentElement).toHaveAttribute(
        'data-variant',
        variant,
      );
    },
  );

  it('prefers an explicit severity over quantities', () => {
    render(<StockStatusBadge status="critical" availableQuantity={20} />);

    expect(screen.getByText('Critical')).toBeInTheDocument();
  });

  it('renders nothing when the level cannot be classified', () => {
    const { container } = render(<StockStatusBadge availableQuantity={4} />);

    expect(container).toBeEmptyDOMElement();
  });
});
