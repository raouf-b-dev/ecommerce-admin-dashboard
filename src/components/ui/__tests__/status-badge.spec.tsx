import { render, screen } from '@testing-library/react';
import {
  StatusBadge,
  type StatusBadgeVariant,
} from '@/components/ui/status-badge';

const VARIANTS: ReadonlyArray<readonly [StatusBadgeVariant, string, string]> = [
  ['neutral', 'bg-secondary', 'bg-muted-foreground'],
  ['primary', 'bg-primary/10', 'bg-primary'],
  ['positive', 'bg-tint-1', 'bg-positive'],
  ['warning', 'bg-tint-2', 'bg-tint-2-foreground'],
  ['negative', 'bg-tint-4', 'bg-negative'],
  ['info', 'bg-tint-3', 'bg-tint-3-foreground'],
];

function pillOf(label: string): HTMLElement {
  const pill = screen.getByText(label).parentElement;
  if (!pill) throw new Error(`no pill around ${label}`);
  return pill;
}

describe('StatusBadge', () => {
  it.each(VARIANTS)(
    'renders the %s variant with its pill and dot tokens',
    (variant, pillClass, dotClass) => {
      render(<StatusBadge variant={variant} label={`${variant} label`} />);

      const pill = pillOf(`${variant} label`);
      expect(pill).toHaveAttribute('data-variant', variant);
      expect(pill).toHaveClass(pillClass);
      expect(pill.querySelector('[aria-hidden="true"]')).toHaveClass(dotClass);
    },
  );

  it('hides the dot when dot is false', () => {
    render(<StatusBadge variant="info" label="No dot" dot={false} />);

    expect(pillOf('No dot').querySelector('[aria-hidden="true"]')).toBeNull();
  });

  it('lets a feature override the dot color', () => {
    render(
      <StatusBadge
        variant="positive"
        label="Custom"
        dotClassName="bg-chart-2"
      />,
    );

    const dot = pillOf('Custom').querySelector('[aria-hidden="true"]');
    expect(dot).toHaveClass('bg-chart-2');
    expect(dot).not.toHaveClass('bg-positive');
  });

  it('merges a caller className onto the pill', () => {
    render(<StatusBadge variant="neutral" label="Wide" className="shrink-0" />);

    expect(pillOf('Wide')).toHaveClass('shrink-0', 'bg-secondary');
  });
});
