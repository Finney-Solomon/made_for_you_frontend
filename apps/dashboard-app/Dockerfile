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

# Install dependencies (only for dashboard-app if needed, but pnpm usually installs all)
RUN pnpm install --frozen-lockfile --filter dashboard-app...

# Copy source
COPY apps/dashboard-app/ ./apps/dashboard-app/

WORKDIR /app/apps/dashboard-app

# Default port
EXPOSE 3001

CMD ["pnpm", "dev"]
