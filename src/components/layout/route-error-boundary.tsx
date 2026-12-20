import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';

export type RouteErrorBoundaryLabels = {
  title: string;
  description: string;
  retry: string;
};

export const DEFAULT_ROUTE_ERROR_BOUNDARY_LABELS: RouteErrorBoundaryLabels = {
  title: 'Something went wrong',
  description: 'An unexpected error stopped this page from rendering.',
  retry: 'Try again',
};

type RouteErrorBoundaryProps = {
  children: ReactNode;
  labels?: Partial<RouteErrorBoundaryLabels>;
};

type RouteErrorBoundaryState = {
  hasError: boolean;
};

export class RouteErrorBoundary extends Component<
  RouteErrorBoundaryProps,
  RouteErrorBoundaryState
> {
  state: RouteErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RouteErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Route render error', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      const text = {
        ...DEFAULT_ROUTE_ERROR_BOUNDARY_LABELS,
        ...this.props.labels,
      };
      return (
        <div className="space-y-4">
          <h1 className="text-xl font-semibold">{text.title}</h1>
          <p className="text-sm text-muted-foreground">
            {text.description}
          </p>
          <Button
            type="button"
            onClick={() => this.setState({ hasError: false })}
          >
            {text.retry}
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
