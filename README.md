# MadeForYou: Multi-App Creator Commerce Platform

MadeForYou is a high-fidelity, production-ready monorepo platform designed for creators and their customers. It features unified authentication across subdomains, a dynamic creator onboarding flow, and a comprehensive management console for platform admins.

## 🚀 Quick Start

### 1. Local Infrastructure (DNS)
To simulate the subdomain architecture, add the following to your `/etc/hosts` file:

```txt
127.0.0.1 app.madeforyou.local
127.0.0.1 dashboard.madeforyou.local
127.0.0.1 store.madeforyou.local
127.0.0.1 admin.madeforyou.local
127.0.0.1 api.madeforyou.

Applications:

Main App: http://localhost:3000
Creator Dashboard: http://localhost:3001
Admin Panel: http://localhost:3003
Backend API: http://localhost:54321


```

### 2. Installation
```bash
# Install dependencies from the root
pnpm install

# Set up environment variables
cp backend/.env.example backend/.env
# (Repeat for apps/main-app, apps/dashboard-app, etc. if using .env.local)

# Seed the database
cd backend && npm run seed && cd ..

# Start the dev server (Monorepo mode)
npm run dev
```

## 🏗️ Architecture Overview

The platform is built as a **Monorepo** to maximize code reuse and maintain consistency across specialized user experiences.

- **`apps/main-app` (Port 3000)**: The central hub for discovery, authentication, and the global marketplace.
- **`apps/dashboard-app` (Port 3001)**: A dedicated workspace for creators to manage products, orders, and custom requests.
- **`apps/store-app` (Port 3002)**: The customer-facing storefront experience.
- **`apps/admin-app` (Port 3003)**: A governance tool for platform admins to approve stores and manage users.
- **`backend`**: A modular Express API that serves as the single source of truth.

## 🔐 Auth Strategy: Shared Session Domain

One of the core technical achievements of MadeForYou is **Shared Cross-Subdomain Authentication**.

### Why this strategy?
- **Seamless UX**: Users can switch from browsing the marketplace (`app.*`) to managing their shop (`dashboard.*`) without re-authenticating.
- **Security**: Uses `HttpOnly` and `Secure` (in production) cookies to mitigate XSS risks.
- **Efficiency**: A single `mfy_access` cookie is issued by the API with a `Domain=.madeforyou.local` attribute, making it automatically available to all subdomains.

### Implementation
- **Frontend**: A `SessionBoot` component in each app's root layout validates the session once on mount.
- **Backend**: A unified `authMiddleware` that supports both Cookie-based (browser) and Bearer Token (mobile/external) authentication.

## 🛠️ Bonus Features ("Good to Have")
- **Dockerized**: Full `docker-compose` setup for one-command environment startup.
- **NGINX Reverse Proxy**: Professional routing configuration in `infra/nginx`.
- **API Documentation**: Interactive Swagger/OpenAPI spec located at `backend/swagger.yaml`.
- **Shared UI Package**: (Coming Soon) Modular components shared via the monorepo workspace.

## 📈 Future Improvements (With More Time)
1. **Infrastructure**: Transitioning to AWS S3 for product image storage (currently using placeholders/Unsplash).
2. **Payments**: Integrating Stripe Connect for multi-vendor payouts.
3. **Observability**: Adding OpenTelemetry and structured logging (pino) for better production debugging.
4. **Testing**: Expanding from the current E2E Postman collection to comprehensive Playwright UI tests.

---
*Created with ❤️ for the MadeForYou Platform Challenge.*
