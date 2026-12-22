/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_ENABLE_MOCK?: string;
  /** Hosted shared demo banner (public boolean). Set on Cloudflare Pages builds. */
  readonly VITE_DEMO_MODE?: string;
  /** Error tracking; empty or unset keeps it off. The Docker image reads SENTRY_DSN instead. */
  readonly VITE_SENTRY_DSN?: string;
  readonly VITE_SENTRY_ENVIRONMENT?: string;
  readonly VITE_SENTRY_RELEASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
