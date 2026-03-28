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

# Install dependencies (only for main-app if needed, but pnpm usually installs all)
RUN pnpm install --frozen-lockfile --filter main-app...

# Copy source
COPY apps/main-app/ ./apps/main-app/

WORKDIR /app/apps/main-app

# Default port
EXPOSE 3000

CMD ["pnpm", "dev"]
