import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { MobileNav } from '@/components/layout/mobile-nav';

const mockUseAuth = vi.fn();

vi.mock('@/lib/auth/auth-context', () => ({
  useAuth: () => mockUseAuth(),
}));

describe('MobileNav', () => {
  beforeEach(() => {
    mockUseAuth.mockReturnValue({
      session: {
        permissions: ['view_all_products', 'view_all_orders'],
      },
    });
  });

  afterEach(() => {
    mockUseAuth.mockReset();
  });

  it('opens from the menu button and closes on Escape', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <MobileNav />
      </MemoryRouter>,
    );

    const trigger = screen.getByRole('button', { name: 'Open navigation menu' });
    await user.click(trigger);
    expect(screen.getByRole('link', { name: 'Products' })).toBeVisible();

    await user.keyboard('{Escape}');
    expect(trigger).toHaveFocus();
  });

  it('hides the trigger on desktop screens with lg:hidden', () => {
    render(
      <MemoryRouter>
        <MobileNav />
      </MemoryRouter>,
    );

    const trigger = screen.getByRole('button', { name: 'Open navigation menu' });
    expect(trigger).toHaveClass('lg:hidden');
  });

  it('uses overridden labels for the trigger and the sheet title', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <MobileNav
          labels={{ openMenu: 'Ouvrir le menu', menuTitle: 'Menu principal' }}
        />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: 'Ouvrir le menu' }));
    expect(
      screen.getByRole('dialog', { name: 'Menu principal' }),
    ).toBeInTheDocument();
  });
});
