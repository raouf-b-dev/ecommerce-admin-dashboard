import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryStateAlert } from '@/components/feedback/query-state';

describe('QueryStateAlert', () => {
  it('renders nothing without an error', () => {
    const { container } = render(
      <QueryStateAlert
        isError={false}
        hasData={false}
        error={null}
        onRetry={vi.fn()}
        resource="orders"
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });

  it('shows the default load failure copy and retries', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();

    render(
      <QueryStateAlert
        isError
        hasData={false}
        error={null}
        onRetry={onRetry}
        resource="orders"
      />,
    );

    expect(screen.getByText('Could not load orders')).toBeInTheDocument();
    expect(screen.getByText('Unexpected error')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Retry' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('uses overridden labels for refresh failures', () => {
    render(
      <QueryStateAlert
        isError
        hasData
        error={null}
        onRetry={vi.fn()}
        resource="commandes"
        labels={{
          couldNotRefresh: (resource) =>
            `Actualisation impossible: ${resource}`,
          showingLastResults: 'Derniers resultats affiches.',
          retry: 'Reessayer',
        }}
      />,
    );

    expect(
      screen.getByText('Actualisation impossible: commandes'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Derniers resultats affiches.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Reessayer' }),
    ).toBeInTheDocument();
  });
});
