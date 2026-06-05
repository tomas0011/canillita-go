# canillita-go — Project Context

## Project Overview

A newsstand (canillita) reconciliation system — cross-reference supplier reports with actual received inventory. Single-page application with no backend, using localStorage for persistence.

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Build tool | Vite | 5.x |
| UI Framework | React | 18.x |
| Language | TypeScript | 5.x |
| Routing | React Router | v6 |
| Charts | Recharts | 2.x |
| Styling | Tailwind CSS | 3.x |
| CSV parsing | Papa Parse | 5.x |
| Persistence | localStorage | — |

## Architecture Decisions

### SPA without Backend
- All logic runs in the browser
- No server, no API, no database
- localStorage for all persistence
- Data export via CSV download

### Multi-Supplier Products
- A single product can be supplied by multiple suppliers
- Each supplier has their own pricing and packaging
- Reception records link supplier deliveries to products

### Reconciliation Flow
1. User records received inventory (Receptions)
2. User imports supplier reports (CSV via Papa Parse)
3. System compares received vs reported → generates ReconciliationRecords
4. Results displayed in charts (Recharts) and tables

## Data Model

### Product
- `id`: string (UUID)
- `name`: string
- `category`: string (newspapers, magazines, snacks, beverages, etc.)
- `unit`: string (unidad, kilo, paquete)
- `createdAt`: string (ISO date)

### Supplier
- `id`: string (UUID)
- `name`: string
- `contact`: string (optional)

### SupplierPrice
- `id`: string (UUID)
- `supplierId`: string (FK → Supplier)
- `productId`: string (FK → Product)
- `price`: number
- `effectiveFrom`: string (ISO date)

### Reception
- `id`: string (UUID)
- `date`: string (ISO date)
- `supplierId`: string (FK → Supplier)
- `notes`: string (optional)
- `createdAt`: string (ISO date)

### ReceptionItem
- `id`: string (UUID)
- `receptionId`: string (FK → Reception)
- `productId`: string (FK → Product)
- `quantityReceived`: number
- `quantityReported`: number (from supplier CSV)
- `unitCost`: number
- `totalCost`: number (quantityReceived × unitCost)

### ReconciliationRecord
- `id`: string (UUID)
- `receptionItemId`: string (FK → ReceptionItem)
- `expectedQuantity`: number
- `receivedQuantity`: number
- `difference`: number (received - expected)
- `differencePercent`: number
- `status`: enum (OK, SHORTAGE, SURPLUS)
- `resolved`: boolean

## Route Structure

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `Dashboard` | Summary charts and KPIs |
| `/products` | `ProductList` | CRUD for products |
| `/suppliers` | `SupplierList` | CRUD for suppliers |
| `/receptions` | `ReceptionList` | List all receptions |
| `/receptions/new` | `ReceptionForm` | Create new reception |
| `/receptions/:id` | `ReceptionDetail` | View reception with items |
| `/reconcile` | `ReconciliationView` | Reconciliation dashboard |
| `/reconcile/:id` | `ReconciliationDetail` | Single reconciliation detail |
| `/import` | `ImportView` | CSV import for supplier reports |

## File/Directory Structure Plan

```
canillita-go/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── tailwind.config.js            # or postcss.config.js
├── AGENTS.md
├── .atl/
│   └── skill-registry.md
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx                  # Entry point + RouterProvider
│   ├── App.tsx                   # Root layout
│   ├── index.css                 # Tailwind directives
│   ├── vite-env.d.ts
│   ├── types/
│   │   ├── index.ts             # All domain types
│   │   └── reconciliation.ts    # Reconciliation-specific types
│   ├── store/
│   │   ├── localStorage.ts      # Generic localStorage CRUD
│   │   ├── useProducts.ts       # Product hooks
│   │   ├── useSuppliers.ts      # Supplier hooks
│   │   ├── useReceptions.ts     # Reception hooks
│   │   └── useReconciliations.ts # Reconciliation hooks
│   ├── utils/
│   │   ├── id.ts                # UUID generation
│   │   ├── csv.ts               # Papa Parse wrapper
│   │   └── reconciliation.ts    # Business logic
│   ├── components/
│   │   ├── ui/                  # Generic UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Table.tsx
│   │   │   └── FormField.tsx
│   │   ├── Layout.tsx           # App shell (sidebar + header)
│   │   ├── Sidebar.tsx          # Navigation sidebar
│   │   └── ProtectedRoute.tsx   # (placeholder, if needed)
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── ProductList.tsx
│   │   ├── SupplierList.tsx
│   │   ├── ReceptionList.tsx
│   │   ├── ReceptionForm.tsx
│   │   ├── ReceptionDetail.tsx
│   │   ├── ReconciliationView.tsx
│   │   ├── ReconciliationDetail.tsx
│   │   └── ImportView.tsx
│   └── charts/
│       ├── BarChart.tsx          # Recharts wrapper
│       ├── PieChart.tsx          # Recharts wrapper
│       └── KPI cards
```

## Conventions

### Naming
- **Files**: PascalCase for components/pages (`ProductList.tsx`), camelCase for utilities (`localStorage.ts`)
- **Exports**: default export for pages and components, named exports for utilities and hooks
- **Hooks**: prefix with `use` (`useProducts`, `useLocalStorage`)
- **Types**: interfaces prefixed with domain name (`Product`, `Supplier`, `ReceptionItem`)
- **CSS**: Tailwind utility classes only — no CSS modules, no styled-components

### Imports
- Absolute imports from `src/` using Vite's `@` alias
- Group: 1) React/external, 2) types, 3) store, 4) utils, 5) components
- No barrel files (no `index.ts` re-exports) except for types

### Tailwind Usage
- Use Tailwind classes directly in JSX
- Extract repeated patterns to small components (e.g., `Button`, `Card`)
- No `@apply` directives — keep utility classes inline
- Use Tailwind's `darkMode: 'class'` strategy

### State Management
- Custom hooks over context/redux
- localStorage CRUD via generic `getItem<T>()` / `setItem<T>()` functions
- No external state library — React state + localStorage sync

## SDD Workflow Notes

This project uses Spec-Driven Development (SDD) with **engram** persistence mode.

### Phases
1. **explore** — Investigate ideas before committing to a change
2. **propose** — Create a change proposal with intent, scope, and approach
3. **spec** — Write specifications with requirements and scenarios (GWT format)
4. **design** — Technical design with architecture decisions
5. **tasks** — Breakdown into implementation task checklist
6. **apply** — Implement code following specs, design, and tasks
7. **verify** — Validate implementation matches specs
8. **archive** — Sync delta specs to main specs, close the change

### Commands
- `/sdd-new <change-name>` — Start a new change cycle
- `/sdd-ff <change-name>` — Fast-forward through phases
- `/sdd-continue` — Continue interrupted change
- `/sdd-explore <topic>` — Explore a topic before committing

### Artifact Store
- **Mode**: engram (local database, cross-session persistence)
- **No project files created** for SDD artifacts (engram-only)
- Tests to be added later when test infrastructure exists

### Strict TDD Mode
- **Status**: Disabled
- **Reason**: No test runner detected in the project
- **Once Vitest is installed**: Run `sdd-init` again to re-enable
