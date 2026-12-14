FROM node:24.24.0-bookworm-slim AS builder
WORKDIR /app
ENV NUXT_TELEMETRY_DISABLED=1
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --non-interactive
COPY . .
RUN yarn build

FROM node:24.24.0-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0
COPY --from=builder --chown=node:node /app/.output ./.output
USER node
CMD ["node", ".output/server/index.mjs"]
