# Platform Architecture

MadeForYou is designed as a modular, scalable monorepo. This document outlines the key architectural decisions and data flows within the platform.

## 📁 Repository Structure

```text
.
├── apps/               # Frontend Applications (Next.js)
│   ├── main-app/       # Marketplace & Auth Hub
│   ├── dashboard-app/  # Creator Workspace
│   ├── store-app/      # Customer Storefronts
│   └── admin-app/      # Platform Governance
├── backend/            # Express.js API Gateway
│   ├── src/
│   │   ├── modules/    # Domain-driven modules (Auth, Products, etc.)
│   │   ├── middleware/ # Shared logic (Auth, Validation)
│   │   └── models/     # Mongoose Schemas (MongoDB)
├── infra/              # Infrastructure Configuration (NGINX/Docker)
└── packages/           # (Planned) Shared UI & Utilities
```

## 🔐 Cross-Subdomain Authentication

The platform uses a centralized authentication strategy to provide a seamless "Single Sign-On" experience across all subdomains.

1.  **Granting Access**: When a user logs in via `app.madeforyou.local`, the backend issues a JWT.
2.  **Cookie Configuration**: The cookie is set with `Domain=.madeforyou.local`. This dot prefix ensures the browser sends the cookie to *any* subdomain of `madeforyou.local`.
3.  **Session Validation**: Each app uses a `SessionBoot` component that hits `/api/v1/auth/session` on load. Since the cookie is shared, the session is recognized instantly without a second login.

## 🔄 Data Communication

- **Frontend → Backend**: All frontend apps communicate with the centralized API at `api.madeforyou.local` (Port 54321).
- **Subdomain Routing**: In a production environment, an NGINX reverse proxy (configured in `infra/nginx`) handles incoming traffic and routes it to the correct internal service based on the `Host` header.

## 🛠️ Tech Stack Decisions

- **Next.js (App Router)**: Chosen for its superior SEO capabilities, built-in optimization, and robust routing system.
- **Redux Toolkit**: Used for global state management (User Session, Cart) to ensure consistency across the UI.
- **Material UI (MUI) v6**: Standardized design system to achieve a premium "Flat Teal" aesthetic with minimal CSS overhead.
- **MongoDB**: Flexible document-based storage that allows for rapid feature iteration (e.g., dynamic product attributes).

## 🚀 Scalability

The modular backend structure allows for easy extraction of specific domains (like Order Management or Search) into independent microservices as traffic grows, without requiring a rewrite of the frontend logic.
