#!/bin/sh
# Renders /config.js from API_BASE_URL (and the optional SENTRY_* values)
# before nginx starts (official nginx image /docker-entrypoint.d hook). A
# missing or invalid value stops the container instead of serving an app that
# fails in the browser.
set -eu

# Prints nothing when the URL is valid, else the reason. $1 name, $2 value.
url_problem() {
  case "$2" in
    http://?* | https://?*) ;;
    *)
      echo "$1 must be an absolute http(s) URL, got '$2'"
      return 0
      ;;
  esac
  case "$2" in
    *'"'* | *'\'* | *'<'* | *'>'* | *' '*)
      echo "$1 contains a character that is not valid in a URL"
      ;;
  esac
}

value="${API_BASE_URL:-}"
problem="$(url_problem API_BASE_URL "$value")"
if [ -n "$problem" ]; then
  echo "$0: $problem" >&2
  exit 1
fi
config="apiBaseUrl: \"$value\""

# Error tracking stays off unless SENTRY_DSN is set.
sentry_dsn="${SENTRY_DSN:-}"
if [ -n "$sentry_dsn" ]; then
  problem="$(url_problem SENTRY_DSN "$sentry_dsn")"
  if [ -n "$problem" ]; then
    echo "$0: $problem" >&2
    exit 1
  fi
  config="$config, sentryDsn: \"$sentry_dsn\""
  for name in SENTRY_ENVIRONMENT SENTRY_RELEASE; do
    eval "field=\${$name:-}"
    [ -z "$field" ] && continue
    case "$field" in
      *[!A-Za-z0-9._@+-]*)
        echo "$0: $name may only use letters, digits and . _ @ + -" >&2
        exit 1
        ;;
    esac
    case "$name" in
      SENTRY_ENVIRONMENT) config="$config, sentryEnvironment: \"$field\"" ;;
      SENTRY_RELEASE) config="$config, sentryRelease: \"$field\"" ;;
    esac
  done
fi

mkdir -p /tmp/admin-config
printf 'window.__APP_CONFIG__ = { %s };\n' "$config" \
  > /tmp/admin-config/config.js
echo "$0: /config.js uses API_BASE_URL=$value${sentry_dsn:+ with error tracking on}"
