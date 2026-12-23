import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router';
import { QueryLoading } from '@/components/feedback/query-state';
import { AppHeader } from '@/components/layout/app-header';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { FocusOnRouteChange } from '@/components/layout/focus-on-route-change';
import { RouteErrorBoundary } from '@/components/layout/route-error-boundary';
import { isDemoMode } from '@/lib/demo/is-demo-mode';
import { isMockMode } from '@/lib/mock/is-mock-mode';

// Inline env checks let production Rollup omit mode-only banner chunks.
const DemoDataBanner =
  import.meta.env.MODE === 'mock' || import.meta.env.VITE_ENABLE_MOCK === 'true'
    ? lazy(() => import('@/lib/mock/ui/demo-data-banner'))
    : null;

const HostedDemoBanner =
  import.meta.env.VITE_DEMO_MODE === 'true'
    ? lazy(() => import('@/lib/demo/hosted-demo-banner'))
    : null;

export type AppLayoutLabels = {
  skipToMain: string;
  loadingPage: string;
};

export const DEFAULT_APP_LAYOUT_LABELS: AppLayoutLabels = {
  skipToMain: 'Skip to main content',
  loadingPage: 'Loading page...',
};

type AppLayoutProps = {
  labels?: Partial<AppLayoutLabels>;
};

export function AppLayout({ labels }: AppLayoutProps = {}) {
  const text = { ...DEFAULT_APP_LAYOUT_LABELS, ...labels };
  const mockMode = isMockMode();
  const demoMode = isDemoMode();

  return (
    <div className="grid h-screen overflow-hidden grid-cols-1 lg:grid-cols-[260px_1fr]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:outline-hidden focus:ring-2 focus:ring-ring"
      >
        {text.skipToMain}
      </a>
      <FocusOnRouteChange targetId="main" />
      <AppSidebar className="hidden lg:flex" />
      <div className="flex min-h-0 min-w-0 flex-col">
        <AppHeader />
        {mockMode && DemoDataBanner ? (
          <div className="px-6 pt-4">
            <Suspense fallback={null}>
              <DemoDataBanner />
            </Suspense>
          </div>
        ) : null}
        {!mockMode && demoMode && HostedDemoBanner ? (
          <div className="px-6 pt-4">
            <Suspense fallback={null}>
              <HostedDemoBanner />
            </Suspense>
          </div>
        ) : null}
        <main
          id="main"
          tabIndex={-1}
          className="flex-1 min-w-0 overflow-y-auto px-6 py-8 outline-hidden"
        >
          <RouteErrorBoundary>
            <Suspense fallback={<QueryLoading>{text.loadingPage}</QueryLoading>}>
              <Outlet />
            </Suspense>
          </RouteErrorBoundary>
        </main>
      </div>
    </div>
  );
}
