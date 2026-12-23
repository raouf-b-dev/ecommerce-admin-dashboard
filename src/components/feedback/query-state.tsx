import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import type { ReactNode } from 'react';
import { getErrorMessage } from '@/lib/api/parse-api-error';

export type QueryStateAlertLabels = {
  couldNotLoad: (resource: string) => string;
  couldNotRefresh: (resource: string) => string;
  showingLastResults: string;
  unexpectedError: string;
  retry: string;
};

export const DEFAULT_QUERY_STATE_ALERT_LABELS: QueryStateAlertLabels = {
  couldNotLoad: (resource) => `Could not load ${resource}`,
  couldNotRefresh: (resource) => `Could not refresh ${resource}`,
  showingLastResults: 'Showing the last loaded results.',
  unexpectedError: 'Unexpected error',
  retry: 'Retry',
};

type QueryStateAlertProps = {
  labels?: Partial<QueryStateAlertLabels>;
  isError: boolean;
  hasData: boolean;
  error: unknown;
  onRetry: () => void;
  resource: string;
};

export function QueryStateAlert({
  isError,
  hasData,
  error,
  onRetry,
  resource,
  labels,
}: QueryStateAlertProps) {
  if (!isError) {
    return null;
  }

  const text = { ...DEFAULT_QUERY_STATE_ALERT_LABELS, ...labels };
  const message = getErrorMessage(
    error,
    hasData ? text.showingLastResults : text.unexpectedError,
  );

  return (
    <Alert
      variant={hasData ? 'default' : 'destructive'}
      aria-live="polite"
    >
      <AlertTitle>
        {hasData ? text.couldNotRefresh(resource) : text.couldNotLoad(resource)}
      </AlertTitle>
      <AlertDescription className="flex flex-wrap items-center gap-3">
        <span>{message}</span>
        <Button type="button" variant="outline" size="sm" onClick={onRetry}>
          {text.retry}
        </Button>
      </AlertDescription>
    </Alert>
  );
}

export function QueryLoading({ children }: { children: ReactNode }) {
  return (
    <p
      className="text-sm text-muted-foreground"
      role="status"
      aria-live="polite"
    >
      {children}
    </p>
  );
}

type QueryListRegionProps = {
  isLoading: boolean;
  isFetching: boolean;
  loadingLabel: string;
  hasData: boolean;
  children: ReactNode;
};

export function QueryListRegion({
  isLoading,
  isFetching,
  loadingLabel,
  hasData,
  children,
}: QueryListRegionProps) {
  if (isLoading) {
    return <QueryLoading>{loadingLabel}</QueryLoading>;
  }

  if (!hasData) {
    return null;
  }

  return (
    <div
      aria-busy={isFetching || undefined}
      className={isFetching ? 'opacity-70 transition-opacity' : undefined}
    >
      {children}
    </div>
  );
}
