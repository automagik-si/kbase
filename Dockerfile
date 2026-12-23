# syntax=docker/dockerfile:1
# kbase as an Arca app: one unprivileged user, a read-only root, /data for the checkout and the counters, and secrets
# as files under /run/arca-secrets.
FROM node:24-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts

FROM node:24-alpine
RUN apk add --no-cache git && rm -rf /usr/local/lib/node_modules /opt/yarn* /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack /usr/local/bin/yarn* \
  && install -d -m 0700 -o 10001 -g 10001 /data
LABEL org.opencontainers.image.title="kbase" \
      org.opencontainers.image.description="Docs you ask: Automagik's git-based knowledge base" \
      org.opencontainers.image.source="https://github.com/automagik-si/kbase" \
      org.opencontainers.image.licenses="Apache-2.0"
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json LICENSE ./
COPY src ./src
COPY public ./public
COPY docs/brand ./docs/brand
COPY content ./content
ENV NODE_ENV=production PORT=8080 KBASE_DATA=/data
USER 10001:10001
EXPOSE 8080
ENTRYPOINT ["/usr/local/bin/node", "--disable-warning=ExperimentalWarning", "/app/src/server.mjs"]
