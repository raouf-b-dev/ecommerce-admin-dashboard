import type { ErrorEvent, ExhaustiveDataCollection } from '@sentry/react';
import type { RootOptions } from 'react-dom/client';

export type ErrorTrackingRootOptions = Pick<
  RootOptions,
  'onCaughtError' | 'onUncaughtError'
>;

/**
 * Error tracking with Sentry, off unless a DSN is configured: `SENTRY_DSN` in
 * the Docker image (rendered into /config.js) or `VITE_SENTRY_DSN` at build
 * time. Without a DSN the SDK is never downloaded.
 *
 * Only errors are sent: no tracing, replay or breadcrumbs, and every data
 * collection switch is off, so events carry the stack and the page path.
 */
export interface ErrorTrackingSettings {
  readonly dsn: string;
  readonly environment: string;
  /** Omitted unless configured; Sentry then groups events without a release. */
  readonly release?: string;
}

type ErrorTrackingConfigSource = {
  readonly runtime?: {
    sentryDsn?: string;
    sentryEnvironment?: string;
    sentryRelease?: string;
  };
  readonly buildDsn?: string;
  readonly buildEnvironment?: string;
  readonly buildRelease?: string;
  readonly mode: string;
};

/** Returns null when error tracking is off (no DSN), which is the local default. */
export function readErrorTrackingSettings(
  source: ErrorTrackingConfigSource,
): ErrorTrackingSettings | null {
  const dsn =
    nonEmpty(source.runtime?.sentryDsn) ?? nonEmpty(source.buildDsn) ?? null;
  if (dsn === null) return null;
  const release =
    nonEmpty(source.runtime?.sentryRelease) ?? nonEmpty(source.buildRelease);
  return {
    dsn,
    environment:
      nonEmpty(source.runtime?.sentryEnvironment) ??
      nonEmpty(source.buildEnvironment) ??
      source.mode,
    ...(release === undefined ? {} : { release }),
  };
}

/** Every collection switch off: an error event carries the stack and the tags we set. */
export const NO_PERSONAL_DATA = {
  userInfo: false,
  cookies: false,
  httpHeaders: { request: false, response: false },
  httpBodies: [],
  urlQueryParams: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  stackFrameVariables: false,
  frameContextLines: 5,
} satisfies ExhaustiveDataCollection;

/**
 * Starts Sentry when configured and returns the React root error hooks that
 * report render errors, including the ones a route error boundary catches.
 */
export async function startErrorTracking(
  settings: ErrorTrackingSettings | null,
): Promise<ErrorTrackingRootOptions> {
  if (settings === null) return {};
  try {
    // A separate chunk, so builds without a DSN never download the SDK.
    const { initSentry } = await import('@/lib/error-tracking-sdk');
    return initSentry(settings);
  } catch (error: unknown) {
    // A tracker that fails to load must never keep the dashboard from starting.
    console.warn('Error tracking did not start', error);
    return {};
  }
}

/** Keeps only the page path: query strings and fragments can hold filters with emails. */
export function stripRequestData(event: ErrorEvent): ErrorEvent {
  if (event.request === undefined) return event;
  const { url } = event.request;
  return {
    ...event,
    request: { url: url === undefined ? undefined : url.split(/[?#]/)[0] },
  };
}

function nonEmpty(value: string | undefined): string | undefined {
  const trimmed = value?.trim() ?? '';
  return trimmed.length > 0 ? trimmed : undefined;
}
