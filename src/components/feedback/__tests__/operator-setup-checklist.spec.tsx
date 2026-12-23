import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { OperatorSetupChecklist } from '@/components/feedback/operator-setup-checklist';
import type { OperatorSetupStepView } from '@/lib/operator-setup';

const READY_STEP: OperatorSetupStepView = {
  id: 'product',
  title: 'Add a product',
  description: 'Create the first catalog item.',
  status: 'ready',
  href: '/products/new',
};

describe('OperatorSetupChecklist', () => {
  it('shows the default heading and open button for a ready step', () => {
    render(
      <MemoryRouter>
        <OperatorSetupChecklist steps={[READY_STEP]} />
      </MemoryRouter>,
    );

    expect(screen.getByText('First-time operator setup')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open' })).toHaveAttribute(
      'href',
      '/products/new',
    );
  });

  it('uses overridden heading and open label', () => {
    render(
      <MemoryRouter>
        <OperatorSetupChecklist
          steps={[READY_STEP]}
          heading="Premiere configuration"
          openStepLabel="Ouvrir"
        />
      </MemoryRouter>,
    );

    expect(screen.getByText('Premiere configuration')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ouvrir' })).toBeInTheDocument();
  });
});
