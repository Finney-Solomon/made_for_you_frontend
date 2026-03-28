FROM node:20-alpine AS base

# Install pnpm
RUN corepack enable
WORKDIR /app

# Copy monorepo config
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY backend/package.json ./backend/
COPY apps/main-app/package.json ./apps/main-app/
COPY apps/dashboard-app/package.json ./apps/dashboard-app/
COPY apps/store-app/package.json ./apps/store-app/
COPY apps/admin-app/package.json ./apps/admin-app/

# Install dependencies (only for store-app if needed, but pnpm usually installs all)
RUN pnpm install --frozen-lockfile --filter store-app...

# Copy source
COPY apps/store-app/ ./apps/store-app/

WORKDIR /app/apps/store-app

# Default port
EXPOSE 3002

CMD ["pnpm", "dev"]
