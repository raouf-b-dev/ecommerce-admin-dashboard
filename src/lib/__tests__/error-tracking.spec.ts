import { describe, expect, it } from 'vitest';
import type { ErrorEvent } from '@sentry/react';
import {
  NO_PERSONAL_DATA,
  readErrorTrackingSettings,
  startErrorTracking,
  stripRequestData,
} from '@/lib/error-tracking';

describe('error tracking', () => {
  describe('readErrorTrackingSettings', () => {
    it('is off without a DSN, so local and mock builds send nothing', () => {
      expect(readErrorTrackingSettings({ mode: 'development' })).toBeNull();
      expect(
        readErrorTrackingSettings({
          runtime: { sentryDsn: ' ' },
          buildDsn: '',
          mode: 'production',
        }),
      ).toBeNull();
    });

    it('prefers the Docker runtime values over the build values', () => {
      expect(
        readErrorTrackingSettings({
          runtime: {
            sentryDsn: 'https://runtime@example.invalid/1',
            sentryEnvironment: 'demo',
            sentryRelease: 'admin@abc',
          },
          buildDsn: 'https://build@example.invalid/2',
          buildEnvironment: 'staging',
          buildRelease: 'admin@def',
          mode: 'production',
        }),
      ).toEqual({
        dsn: 'https://runtime@example.invalid/1',
        environment: 'demo',
        release: 'admin@abc',
      });
    });

    it('falls back to the build DSN and the Vite mode, without a release', () => {
      expect(
        readErrorTrackingSettings({
          buildDsn: 'https://build@example.invalid/2',
          mode: 'production',
        }),
      ).toEqual({ dsn: 'https://build@example.invalid/2', environment: 'production' });
    });
  });

  it('starts nothing and adds no root hooks without settings', async () => {
    await expect(startErrorTracking(null)).resolves.toEqual({});
  });

  it('turns every personal data switch off', () => {
    expect(NO_PERSONAL_DATA).toMatchObject({
      userInfo: false,
      cookies: false,
      httpHeaders: { request: false, response: false },
      httpBodies: [],
      urlQueryParams: false,
      stackFrameVariables: false,
    });
  });

  describe('stripRequestData', () => {
    it('keeps only the page path', () => {
      const event: ErrorEvent = {
        type: undefined,
        request: {
          url: 'https://admin.example.invalid/users?email=a@b.c#row',
          headers: { 'User-Agent': 'test', Referer: 'https://x.invalid' },
          query_string: 'email=a@b.c',
        },
      };

      expect(stripRequestData(event).request).toEqual({
        url: 'https://admin.example.invalid/users',
      });
    });

    it('leaves events without a request untouched', () => {
      const event: ErrorEvent = { type: undefined, message: 'boom' };

      expect(stripRequestData(event)).toBe(event);
    });
  });
});
