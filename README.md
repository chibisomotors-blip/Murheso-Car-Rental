# Murheso Fleet & Rental Management System — Frontend Design Prototype

This repository contains the **frontend visual design prototype** for **Murheso Car Rental (Malawi)**. It demonstrates the proposed brand identity refresh, visual design system, public customer website, administration operations dashboard, and customer portal preview.

> **Prototype Limitations & Scope Notice**
> - **Frontend-only prototype**: No backend server, REST API, authentication system, payment gateway, or persistent database is implemented at this stage.
> - **Simulated actions**: Form submissions (such as the public quotation enquiry form, customer profile updates, and admin quick-action modals) validate inputs and render local browser previews only. **No real enquiry, booking, or email is transmitted or saved.**
> - **Demonstration data**: All vehicle records, MWK tariffs, bookings, quotations, invoices, maintenance alerts, staff roles, and client accounts are clearly labeled demonstration fixtures (`src/data/demoData.ts`).
> - **Exploratory brand concepts**: All three logo proposals (`Concept A: Premium Mobility`, `Concept B: Modern Motion`, `Concept C: Corporate Fleet`) are presented for stakeholder evaluation; none is marked as the official approved company logo.

---

## Workspaces & Routes

The application uses URL hash routing to expose four distinct workspaces alongside a global logo-concept switcher in the top prototype bar:

1. **Public Customer Website (`#public`)**
   - Single-row header with centralized `<BrandLogo />`.
   - Hero section featuring bundled local vehicle photography and a fleet quick-search strip.
   - Multi-filter fleet discovery (category, Malawi hub, transmission, search query) and interactive MWK demonstration tariff estimator modal.
   - Six service divisions: Airport Transfers, Chauffeur Services, Car & 4x4 Rentals, Pickups & Trucks, Motorcycle Hire, and Goods Transportation.
   - Corporate & NGO transport services section and operational standards.
   - Validated customer quotation enquiry form (`src/services/fleetService.ts`) ensuring valid contact info, non-past pickup dates, and return dates that cannot precede pickup dates.

2. **Admin Dashboard (`#admin`)**
   - Responsive desktop sidebar and mobile slide-over drawer covering all 13 management entries:
     `Dashboard`, `Quotations`, `Bookings`, `Customers`, `Fleet`, `Drivers`, `Agreements`, `Finance`, `Maintenance`, `Expenses`, `Reports`, `Staff & Roles`, and `Settings`.
   - Overview KPIs, MWK revenue vs. expenses chart, fleet availability snapshot, recent bookings, pending quotations, upcoming returns, maintenance alerts, and interactive record inspection modals.

3. **Customer Portal Preview (`#portal`)**
   - Client account preview with `Overview`, `Quotations`, `Booking History`, `Rental Agreements`, `Documents`, and `Profile Settings`.

4. **Brand Identity Refresh & Visual Design System (`#brand`)**
   - Interactive selector for Concepts A, B, and C updating `<BrandLogo />` and the browser SVG favicon globally.
   - Horizontal, stacked, standalone icon, light, dark, monochrome, and favicon previews with SVG copy and download export.
   - Live Design System showcase covering design tokens, WCAG contrast ratios, typography (`Plus Jakarta Sans`, `DM Sans`, `IBM Plex Mono`), spacing, buttons, cards, tables, forms, and status indicators.

---

## Actual Project Architecture

```text
├── index.html                        # HTML entry point & Google Fonts links
├── metadata.json                     # App metadata
├── package.json                      # Frontend-only dependencies & scripts
├── package-lock.json                 # Locked npm dependency tree
├── tsconfig.json                     # Strict TypeScript compiler configuration
├── vite.config.ts                    # Vite + React + Tailwind CSS v4 configuration
└── src/
    ├── assets/images/                # Static vehicle photography imported via ES modules
    ├── brand/
    │   ├── BrandContext.tsx          # Active brand concept state & live favicon updater
    │   ├── BrandLogo.tsx             # Single shared logo component used across all views
    │   └── logoConcepts.ts           # SVG vector builders & rationales for Concepts A, B, C
    ├── components/ui/                # Reusable design system primitives (Button, Card, DataTable, StatusBadge, ModalDrawer, etc.)
    ├── data/
    │   └── demoData.ts               # Malawian demonstration dataset & Vite image imports
    ├── features/
    │   ├── admin/                    # Admin Dashboard shell, Overview, and 12 operational modules
    │   ├── brand/                    # Brand Identity Refresh studio & Visual Design System docs
    │   ├── portal/                   # Customer Portal preview
    │   └── public/                   # Public Customer Website
    ├── services/
    │   └── fleetService.ts           # Pure filtering, MWK formatting, KPI math, enquiry validation, and API adapter boundary
    ├── tokens/
    │   └── designTokens.ts           # Colour, typography, and spacing token specifications
    ├── types/
    │   └── domain.ts                 # Shared TypeScript domain interfaces (kept separate from UI)
    ├── App.tsx                       # Hash-based workspace router & BrandProvider shell
    ├── index.css                     # Tailwind CSS v4 theme tokens & base rules
    └── main.tsx                      # React root mount
```

---

## Dependencies

### Runtime Dependencies
- `react` (`^19.0.1`) & `react-dom` (`^19.0.1`) — UI rendering
- `lucide-react` (`^0.546.0`) — Vector icon set

### Development & Build Dependencies
- `vite` (`^8.3.0`) & `@vitejs/plugin-react` (`^6.1.1`) — Dev server, asset bundling, and production builds
- `tailwindcss` (`^4.3.3`) & `@tailwindcss/vite` (`^4.3.3`) — Utility-first styling
- `typescript` (`^7.0.2`), `@types/react`, `@types/react-dom`, `@types/node` — Strict static type-checking

This project is completely independent of Google Cloud, Firebase, Firestore, Google Auth, and Gemini runtime APIs.

---

## Installation & Development Commands

```bash
# 1. Install dependencies (and keep package-lock.json in sync)
npm install

# 2. Start local development server on port 3000
npm run dev

# 3. Run strict TypeScript type-checking
npm run lint

# 4. Build optimized production static assets into dist/
npm run build

# 5. Preview the production build locally
npm run preview

# 6. Remove build artifacts
npm run clean
```

---

## Future Backend Integration Plan

The codebase separates presentation (`src/features/*`, `src/components/ui/*`), domain contracts (`src/types/domain.ts`), and business logic (`src/services/fleetService.ts`) to support a clean transition to production:

1. **API Client Implementation**: Implement the `FleetApiAdapter` interface defined in `src/types/domain.ts` inside `src/services/` using `VITE_API_BASE_URL` (documented in `.env.example`) to replace static `DEMO_*` imports with authenticated HTTP calls.
2. **Independent Backend & Persistence**: Stand up an independent backend service (e.g., Node/TypeScript or Python API) backed by a relational SQL database (such as PostgreSQL) for vehicles, bookings, quotations, invoices, maintenance logs, and audit trails.
3. **Authentication & RBAC**: Add secure session/JWT authentication for staff roles (`StaffMember.role`) and customer portal accounts, enforcing server-side authorization before exposing real customer documents, agreements, or financial ledgers.
4. **File Storage & Notifications**: Connect S3-compatible object storage for KYC/licence uploads and an SMTP/SMS gateway for quotation PDFs and booking confirmations.
