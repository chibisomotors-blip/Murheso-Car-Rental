# Murheso Fleet & Rental Management System — Design Prototype

This repository is the **first interactive frontend visual design prototype** for **Murheso Car Rental (Malawi)**. It demonstrates the proposed brand identity refresh, visual design system, public customer website, administration operations dashboard, and customer portal preview.

> **Important Prototype Status Notice**
> - This is a **frontend UI/UX design prototype**, not a completed production system.
> - **No backend API, user authentication, payment gateway, or persistent database** is connected yet.
> - All vehicle records, MWK tariffs, bookings, quotations, financial figures, staff lists, and customer accounts are **clearly labeled demonstration data** created for interface review.
> - The three Murheso logo concepts (`Concept A: Premium Mobility`, `Concept B: Modern Motion`, `Concept C: Corporate Fleet`) are **exploratory design proposals** for stakeholder review—none is claimed as the final approved company logo.

---

## Key Modules & Routes

The application provides four distinct workspaces accessible via the top prototype review bar or URL hash routes:

1. **Public Customer Website (`#public`)**
   - Top navigation with centralized replaceable `<BrandLogo />` component.
   - Hero section featuring Malawian vehicle photography and quick vehicle discovery bar.
   - Filterable fleet discovery (by category, Malawi hub, transmission, and keyword) with an interactive demonstration MWK tariff estimator.
   - Six service divisions: Airport Transfers, Chauffeur Services, Car & 4x4 Rentals, Pickups & Trucks, Motorcycle Hire, and Goods Transportation.
   - Corporate & NGO Transport Services section tailored to Malawian institutional operations.
   - Validated customer quotation enquiry form (client-side preview only) and Lilongwe / Blantyre / Mzuzu footer.

2. **Admin Operations Dashboard (`#admin`)**
   - Responsive sidebar layout (desktop sidebar + mobile slide-over drawer) with all 13 management views:
     `Dashboard`, `Quotations`, `Bookings`, `Customers`, `Fleet`, `Drivers`, `Agreements`, `Finance`, `Maintenance`, `Expenses`, `Reports`, `Staff & Roles`, `Settings`.
   - Overview KPIs, MWK revenue vs. expenses chart, fleet availability snapshot, recent bookings, pending quotations, upcoming returns, maintenance alerts, and quick-action preview dialogs.

3. **Customer Portal Preview (`#portal`)**
   - Client account preview featuring `Overview`, `Quotations`, `Booking History`, `Rental Agreements`, `Documents`, and `Profile Settings`.

4. **Brand Identity Refresh & Visual Design System (`#brand`)**
   - Interactive selector for **Concept A (Premium Mobility)**, **Concept B (Modern Motion)**, and **Concept C (Corporate Fleet)** that updates the shared logo and browser favicon globally without editing individual pages.
   - Horizontal, stacked, icon-only, light-background, dark-background, monochrome, and favicon variations with live **Copy SVG** and **Download SVG** export.
   - Interactive Design System documentation covering colour tokens, WCAG contrast, typography (`Plus Jakarta Sans`, `DM Sans`, `IBM Plex Mono`), spacing, buttons, cards, tables, forms, and status indicators.

---

## Project Structure

```text
src/
├── brand/
│   ├── BrandContext.tsx       # Active logo concept state + live SVG favicon updater
│   ├── BrandLogo.tsx          # Single shared logo component used across all pages
│   └── logoConcepts.ts        # SVG vector builders & rationales for Concepts A, B, C
├── components/
│   └── ui/                    # Reusable design system primitives (Button, Card, DataTable, StatusBadge, ModalDrawer, etc.)
├── data/
│   └── demoData.ts            # Realistic Malawian demonstration dataset (MWK currency)
├── features/
│   ├── admin/                 # Admin Dashboard shell, Overview, and 12 operational sub-views
│   ├── brand/                 # Brand Identity Refresh studio & Visual Design System docs
│   ├── portal/                # Customer Portal preview
│   └── public/                # Public Customer Website
├── services/
│   └── fleetService.ts        # Separated filtering, MWK formatting, and KPI business logic
├── tokens/
│   └── designTokens.ts        # Colour, typography, and spacing token definitions
├── types/
│   └── domain.ts              # TypeScript domain interfaces
└── App.tsx                    # Workspace router & BrandProvider shell
```

---

## Technology & Independence

- **Framework**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React icons.
- **Vendor Independence**: Zero dependency on Firebase, Firestore, Google authentication, Google Drive, or Gemini runtime APIs.
- **Future Backend Integration**: UI views and `src/services/fleetService.ts` are cleanly separated from data structures (`src/types/domain.ts`) so a REST/GraphQL backend, JWT/session authentication, and SQL/PostgreSQL persistence layer can be integrated independently.

---

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (port 3000)
npm run dev

# Type-check codebase
npm run lint

# Build production static bundle
npm run build
```
