# syntax=docker/dockerfile:1

# -- Stage 1: build -------------------------------------------------------------
# The static bundle does not depend on the target CPU, so this stage runs on the
# build platform and a multi-arch build compiles it once.
FROM --platform=$BUILDPLATFORM node:26.15.0-alpine3.24@sha256:5ad993aa6dbdfde1ee44f2e9d3cfba127e9985815965d4269b7ade77b54a8392 AS build
WORKDIR /app

# git fetches the agent kit, a dev dependency pinned to a tag (.npmrc allow-git=root).
RUN apk add --no-cache git
COPY package.json package-lock.json .npmrc ./
# No Node release bundles npm 12 yet: install the npm pinned in package.json
# devEngines.packageManager (the single source) before any npm command.
RUN npm install --global "npm@$(node -p "require('./package.json').devEngines.packageManager.version")"
RUN npm ci --no-audit --no-fund

COPY . .
# No VITE_API_BASE_URL: the API origin comes from API_BASE_URL at container start.
RUN npm run build

# -- Stage 2: production --------------------------------------------------------
# NGINX's unprivileged image: runs as uid 101 and listens on 8080.
FROM nginxinc/nginx-unprivileged:1.31-alpine AS production

COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --chmod=0755 docker/nginx/40-render-config.sh /docker-entrypoint.d/40-render-config.sh
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

# Static server viability only; the API is checked by the API image.
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
