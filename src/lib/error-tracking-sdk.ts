import {
  browserApiErrorsIntegration,
  dedupeIntegration,
  eventFiltersIntegration,
  functionToStringIntegration,
  globalHandlersIntegration,
  init,
  linkedErrorsIntegration,
  reactErrorHandler,
} from '@sentry/react';
import {
  NO_PERSONAL_DATA,
  stripRequestData,
  type ErrorTrackingRootOptions,
  type ErrorTrackingSettings,
} from '@/lib/error-tracking';

/** Loaded on demand by `startErrorTracking`; named imports keep the chunk to what is used. */
export function initSentry(
  settings: ErrorTrackingSettings,
): ErrorTrackingRootOptions {
  init({
    dsn: settings.dsn,
    environment: settings.environment,
    release: settings.release,
    dataCollection: NO_PERSONAL_DATA,
    defaultIntegrations: false,
    integrations: [
      eventFiltersIntegration(),
      functionToStringIntegration(),
      browserApiErrorsIntegration(),
      globalHandlersIntegration(),
      linkedErrorsIntegration(),
      dedupeIntegration(),
    ],
    beforeSend: stripRequestData,
  });
  return {
    onCaughtError: reactErrorHandler(),
    onUncaughtError: reactErrorHandler(),
  };
}
