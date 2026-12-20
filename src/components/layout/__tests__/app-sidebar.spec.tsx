import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { AppSidebar } from '@/components/layout/app-sidebar';

const mockUseAuth = vi.fn();

vi.mock('@/lib/auth/auth-context', () => ({
  useAuth: () => mockUseAuth(),
}));

describe('AppSidebar', () => {
  beforeEach(() => {
    mockUseAuth.mockReturnValue({
      session: {
        permissions: [
          'view_all_products',
          'view_all_orders',
          'manage_roles',
        ],
      },
    });
  });

  afterEach(() => {
    mockUseAuth.mockReset();
  });

  it('renders navigation links from config', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppSidebar />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Products' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Orders' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Roles' })).toBeInTheDocument();
  });

  it('marks the current route as active', () => {
    render(
      <MemoryRouter initialEntries={['/products']}>
        <AppSidebar />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Products' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('link', { name: 'Dashboard' })).not.toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('keeps Products active on nested product routes', () => {
    render(
      <MemoryRouter initialEntries={['/products/3/edit']}>
        <AppSidebar />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Products' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('marks only Categories active on the categories route', () => {
    render(
      <MemoryRouter initialEntries={['/products/categories']}>
        <AppSidebar />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Categories' })).toHaveAttribute(
      'href',
      '/products/categories',
    );
    expect(screen.getByRole('link', { name: 'Categories' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('link', { name: 'Products' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('hides links the operator lacks permission for', () => {
    mockUseAuth.mockReturnValue({
      session: {
        permissions: ['view_all_products'],
      },
    });

    render(
      <MemoryRouter initialEntries={['/']}>
        <AppSidebar />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Products' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Orders' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Roles' })).not.toBeInTheDocument();
  });

  it('lets keyboard users tab to navigation links', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/']}>
        <AppSidebar />
      </MemoryRouter>,
    );

    await user.tab();
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('link', { name: 'Products' })).toHaveFocus();
  });

  it('shows default brand copy and accepts overrides', () => {
    const { rerender } = render(
      <MemoryRouter initialEntries={['/']}>
        <AppSidebar />
      </MemoryRouter>,
    );
    expect(screen.getByText('Ecommerce Admin')).toBeInTheDocument();
    expect(screen.getByText('Control Center')).toBeInTheDocument();

    rerender(
      <MemoryRouter initialEntries={['/']}>
        <AppSidebar labels={{ product: 'Boutique', title: 'Centre de controle' }} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Boutique')).toBeInTheDocument();
    expect(screen.getByText('Centre de controle')).toBeInTheDocument();
    expect(screen.queryByText('Control Center')).not.toBeInTheDocument();
  });
});
