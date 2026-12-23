import { render, screen } from '@testing-library/react';
import { RouteErrorBoundary } from '@/components/layout/route-error-boundary';

function Boom(): never {
  throw new Error('render failed');
}

describe('RouteErrorBoundary', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows the default fallback copy', () => {
    render(
      <RouteErrorBoundary>
        <Boom />
      </RouteErrorBoundary>,
    );

    expect(
      screen.getByRole('heading', { name: 'Something went wrong' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Try again' }),
    ).toBeInTheDocument();
  });

  it('uses overridden fallback labels', () => {
    render(
      <RouteErrorBoundary
        labels={{
          title: 'Une erreur est survenue',
          description: 'La page ne peut pas s afficher.',
          retry: 'Reessayer',
        }}
      >
        <Boom />
      </RouteErrorBoundary>,
    );

    expect(
      screen.getByRole('heading', { name: 'Une erreur est survenue' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText('La page ne peut pas s afficher.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Reessayer' }),
    ).toBeInTheDocument();
  });
});
