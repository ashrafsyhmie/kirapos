<p align="center">
  <img src="brand/kirapos/kirapos-logo-horizontal.svg" alt="KiraPOS — Open-Source Malaysian Point of Sale" height="72">
</p>

# KiraPOS

**KiraPOS** is an open-source, self-hosted Point of Sale (POS) and retail/F&B operations platform tailored for **Malaysian small and medium businesses** — built with **Laravel 13**, **Inertia.js 3**, **React 19**, **Tailwind CSS**, and **MySQL**.

- **Live Demo / Instance:** [pos.ashrafsyhmie.my](https://pos.ashrafsyhmie.my)
- **Built for Malaysia:** Malaysian Ringgit (**MYR / RM** with 2 decimal places), **SST 6%** default tax support, **DuitNow QR / FPX / Touch 'n Go eWallet / Cash** checkout flows, `Asia/Kuala_Lumpur` timezone, and **English (default) + Bahasa Melayu (`ms`)** localization.
- **License:** GNU AGPL-3.0

---

## Launch Video (30s Walkthrough)

[![Watch KiraPOS 30-Second Launch Video](public/media/kirapos-launch-poster.jpg)](https://pos.ashrafsyhmie.my/media/kirapos-launch.mp4)

> Click the preview above to play the 30-second launch video ([pos.ashrafsyhmie.my/#video](https://pos.ashrafsyhmie.my/#video)) — showcasing Malaysian RM & SST 6% checkout with DuitNow QR, KL-to-PJ multi-warehouse transfers, Table QR & Live Kitchen Display (KDS), and offline-first PWA sync.

---

## Key Features

### POS & Cashier Checkout
- Fast product search by name, SKU, or barcode (including PWA camera barcode scanning)
- Multi-item cart with hold/resume, split payments, and dine-in bill handoff
- Malaysian payment workflows: **Cash (Tunai)**, **DuitNow QR**, **FPX / Bank Transfer**, **TNG eWallet**, and Pay Later (Receivables)
- **Menu modifiers** (size, ice/sugar level, add-ons, milk options) with per-product price overrides
- Multi-unit inventory conversions (`pcs`, `box`, `pack`, `carton`) and customer price lists
- Promotions engine: percentage/fixed discounts, quantity breaks, bundles, buy-X-get-Y, and manager discount approvals
- **SST (6%)** tax support (exclusive or inclusive)
- Sales returns & store credit with automatic stock adjustment
- **Cashier shifts** with opening/closing float, cash movements, and variance reconciliation
- ESC/POS thermal receipt printing (WebUSB on Chromium) with browser print & PDF fallback (58mm / 80mm / A4 invoice)
- **Offline-first PWA mode** — queues transactions in IndexedDB and syncs idempotently via `client_uuid`

### F&B: Dine-In & Kitchen Display System (KDS)
- **Table QR Menu** — customers browse and order from their table
- **Dine-in sessions & bills** — multiple order rounds accumulate into one settleable or splittable bill
- **Kitchen Display System (KDS)** — multi-station kitchen boards (Bar, Hot Kitchen, Pastry) with live status updates
- Floor plan & table area management

### Multi-Warehouse Inventory & Multi-Outlet
- Separate stock tracking per warehouse/outlet with synchronized global stock totals
- Inter-warehouse stock transfers (`draft → sent → received`)
- Stock opname (audits) and full stock mutation history
- Batch & expiry tracking (FEFO), composite products/recipes, and low-stock reorder alerts
- Outlet switcher with per-outlet store profile, receipt printer, payment accounts, and role-scoped access

### Purchasing, Finance & CRM
- **Purchasing:** Purchase orders, goods receiving with batch entry, supplier returns, and supplier payables aging
- **Finance:** Customer receivables, partial payments, aging reports, collection notes, and token-based **Customer Portal**
- **CRM & Loyalty:** Member tiers, loyalty points earn/redeem, customer vouchers, segmentation, and WhatsApp receipt/campaign sharing
- **Observability & API:** Audit logs, role-based access control (123 permissions), webhooks, and **REST API v1** (OpenAPI / Scramble docs at `/docs/api`)

---

## Routes Overview

All public, application, and API routes are English-first:

| Route | Purpose |
|---|---|
| `/` | Public landing page with interactive KiraPOS preview & 30s launch video |
| `/features` | Full module & feature breakdown |
| `/documentation` | Installation, architecture, and developer docs |
| `/roadmap` | Release roadmap and latest GitHub commit status |
| `/contributing` | Contributor workflow & testing guide |
| `/setup` | First-time installation wizard (auto-locked after setup) |
| `/login` | Staff sign-in |
| `/dashboard` | Main POS, inventory, finance, CRM, and reporting workspace |
| `/api/v1/*` | Sanctum-authenticated REST API v1 |

---

## Tech Stack

- **Backend:** PHP 8.4, Laravel 13, Spatie Permission, Laravel Sanctum, Dedoc Scramble, DomPDF, Maatwebsite Excel
- **Frontend:** React 19, TypeScript, Inertia.js 3, Tailwind CSS, Tabler Icons, i18next (`en` default + `ms`), Vite 5
- **Database:** MySQL 8.4 (or SQLite for automated tests)
- **Deployment:** Docker (PHP 8.4 + Apache + OPcache) behind Caddy / reverse proxy

---

## Quick Start

### 1. Local Development

```bash
git clone https://github.com/ashrafsyhmie/kirapos.git
cd kirapos
cp .env.example .env

composer install
npm install

php artisan key:generate
php artisan migrate --seed
php artisan storage:link

# Run in two terminals
npm run dev
php artisan serve
```

Then open `http://localhost:8000` (or `/setup` on a fresh database to create your first admin account, store profile, and warehouse).

### 2. Recommended Malaysian `.env` Settings

```dotenv
APP_NAME=KiraPOS
APP_URL=https://pos.ashrafsyhmie.my
APP_TIMEZONE=Asia/Kuala_Lumpur
APP_LOCALE=en
APP_FALLBACK_LOCALE=en
GITHUB_REPOSITORY=ashrafsyhmie/kirapos
```

### 3. Running Tests & Checks

```bash
# Frontend typecheck & Vitest suites (i18n, currency formatting, architecture contracts)
npm run typecheck
npx vitest run

# Backend PHPUnit test suite
php artisan test
```

---

## Language Support

- **English (`en`)** — primary default language across routes, UI, receipts, PDFs, SEO metadata, and API documentation.
- **Bahasa Melayu (`ms`)** — Malaysian Bahasa Melayu localization available via the built-in language switcher (`?lang=ms` on public pages or saved per user inside the app).

---

## License

KiraPOS is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**. See [LICENSE](LICENSE) for full details.
