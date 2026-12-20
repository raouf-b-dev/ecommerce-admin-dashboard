import { render, screen } from '@testing-library/react';
import {
  OrderStatusBadge,
  orderStatusVariant,
} from '@/features/orders/components/order-status-badge';

describe('orderStatusVariant', () => {
  it.each([
    ['delivered', 'positive'],
    ['shipped', 'positive'],
    ['confirmed', 'info'],
    ['processing', 'warning'],
    ['pending_payment', 'warning'],
    ['payment_failed', 'negative'],
    ['cancelled', 'negative'],
    ['refunded', 'neutral'],
    ['something_new', 'neutral'],
  ] as const)('maps %s to %s', (status, variant) => {
    expect(orderStatusVariant(status)).toBe(variant);
  });
});

describe('OrderStatusBadge', () => {
  it('shows the formatted status with the order dot scale', () => {
    render(<OrderStatusBadge status="pending_payment" />);

    const pill = screen.getByText(/pending payment/i).parentElement;
    expect(pill).toHaveAttribute('data-variant', 'warning');
    expect(pill?.querySelector('[aria-hidden="true"]')).toHaveClass(
      'bg-amber-500',
    );
  });

  it('keeps failed payments on the negative tone', () => {
    render(<OrderStatusBadge status="payment_failed" />);

    expect(screen.getByText(/payment failed/i).parentElement).toHaveAttribute(
      'data-variant',
      'negative',
    );
  });
});
