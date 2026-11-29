# Droolbites

Online shop for Droolbites, a fictional dessert shop in Surabaya: soft cookies, fudgy brownies and tiramisu, delivered or picked up at the store. Built for the Web Programming course (Pemweb, semester 3).

**Live:** https://droolbites.biz.id · admin panel at [`/admin`](https://droolbites.biz.id/admin)

The UI started from the pen.dev design file `droolbites.pen`; later revisions were made in code, with the rules recorded in [`DESIGN.md`](DESIGN.md). English is the default language, with a switch to Bahasa Indonesia.

## Contents

1. [Stack](#stack)
2. [Architecture](#architecture)
3. [Features](#features)
4. [Delivery: map, distance and fee](#delivery-map-distance-and-fee)
5. [Opening hours and stock](#opening-hours-and-stock)
6. [Payments](#payments)
7. [Run it locally](#run-it-locally)
8. [Accounts and demo data](#accounts-and-demo-data)
9. [Environment variables](#environment-variables)
10. [Scripts and tests](#scripts-and-tests)
11. [Host it on this laptop](#host-it-on-this-laptop)
12. [Deploy (VPS)](#deploy-vps)
13. [Project layout](#project-layout)

## Stack

| Part | Choice |
|---|---|
| Framework | Next.js 16.4 (App Router, server actions), React 19, TypeScript 5 |
| Styling | Tailwind CSS v4 with tokens copied from the pen file, `lucide-react` icons |
| Database | MySQL 8.4 via Prisma 7 with the MariaDB driver adapter (`prisma/schema.prisma`, mirrors the PDM) |
| Validation | `zod` on every form and server action |
| Auth | Email + password (`bcryptjs` hashes) and Sign in with Google (OAuth with PKCE via `arctic`); signed JWT session cookie (`jose`) |
| Maps | Leaflet with OpenStreetMap tiles, address search and reverse geocoding through OpenStreetMap Nominatim, road distance from the public OSRM router. No Google Maps and no API key; see [Delivery](#delivery-map-distance-and-fee) |
| Payments | Provider interface: `mock` (no money moves) or the Belibayar Direct API (`PAYMENT_PROVIDER=belibayar`, live in production): virtual accounts, e-wallets, QRIS. QR codes drawn with `qrcode`. See [Payments](#payments) |
| Email | Nodemailer over SMTP (Resend in production, Mailpit in development); one shared HTML + plain-text layout, in the order's language |
| Hosting | Docker Compose on a VPS behind nginx + certbot (HTTPS) |

## Architecture

### System

One Next.js app does everything: it renders the pages, runs the server actions behind every form, and serves a few API routes. Only the browser talks to the app; every outside service except the map tiles is called from the server.

```mermaid
flowchart LR
    subgraph Client["Browser (customer / admin)"]
        UI["Pages + forms<br/>React 19, Tailwind"]
        MAP["Leaflet map"]
    end

    subgraph VPS["VPS (Docker Compose)"]
        NGINX["nginx + certbot<br/>HTTPS"]
        subgraph APP["Next.js 16 app :3010"]
            PAGES["Pages<br/>(shop), (checkout), (auth), admin"]
            ACTIONS["Server actions<br/>cart, checkout, account, admin"]
            API["API routes<br/>payment status, webhook,<br/>cron, admin pulse"]
            LIB["src/lib<br/>orders, stock, delivery,<br/>payments, mail, session"]
            JOB["Housekeeping<br/>every 5 min"]
        end
        PRISMA["Prisma 7"]
        DB[("MySQL 8.4")]
    end

    subgraph EXT["Outside services"]
        OSM["OpenStreetMap tiles"]
        NOM["Nominatim<br/>address search"]
        OSRM["OSRM<br/>road distance"]
        BB["Belibayar<br/>payment gateway"]
        SMTP["Resend SMTP<br/>email"]
        GOOG["Google OAuth"]
    end

    UI -->|HTTPS| NGINX --> PAGES
    UI -->|form submit| ACTIONS
    UI -->|poll every 5 s| API
    MAP -->|tiles| OSM
    PAGES --> LIB
    ACTIONS --> LIB
    API --> LIB
    JOB -->|POST /api/cron/orders| API
    LIB --> PRISMA --> DB
    LIB -->|search, reverse| NOM
    LIB -->|route distance| OSRM
    LIB -->|create / cancel / status| BB
    BB -.->|webhook: paid| API
    LIB -->|order emails| SMTP
    ACTIONS -->|sign in| GOOG
```

### Order flow

From cart to completed order, and where each step runs.

```mermaid
flowchart TD
    A["Add to cart<br/>(cookie cart, stock-capped)"] --> B{"Store open?<br/>07:00 – 20:30"}
    B -- no --> B1["Checkout disabled<br/>top bar: opens at …"]
    B -- yes --> C["Checkout details<br/>name, phone, delivery or pickup"]
    C -->|delivery| D["Pin on map → server:<br/>Nominatim address +<br/>OSRM road distance"]
    D --> E{"≤ 30 km?"}
    E -- no --> E1["Pickup only"]
    E -- yes --> F["Fee = Rp10.000 +<br/>ceil(km − 3) × Rp2.500"]
    C -->|pickup| G
    F --> G["Review"]
    G --> H["Choose payment method<br/>service fee shown"]
    H --> I["Order created<br/>awaiting payment, 24 h deadline"]
    I --> J["Belibayar charge<br/>VA / QRIS / e-wallet"]
    J --> K{"Paid?"}
    K -- "webhook or status poll" --> L["Paid<br/>stock down, emails,<br/>admin alert"]
    K -- "24 h passed" --> X1["Expired<br/>email sent"]
    K -- "customer or store cancels" --> X2["Cancelled<br/>charge closed"]
    L --> M{"Admin accepts?"}
    M -- decline with reason --> X3["Cancelled<br/>stock back"] --> R["Mark refunded"]
    M -- accept --> N["Baking"]
    N --> O["Ready for pickup /<br/>Out for delivery"]
    O --> P["Completed"]
    N -. cancel .-> X3
    O -. cancel .-> X3
```

### Order status

An order has two statuses: payment (`awaiting → paid`, or `expired`) and fulfilment (below). Each change is timestamped and shown as a step on the order page, and sends an email.

```mermaid
stateDiagram-v2
    [*] --> pending: paid
    pending --> baking: admin accepts
    pending --> cancelled: admin declines
    baking --> ready_for_pickup: pickup order
    baking --> out_for_delivery: delivery order
    ready_for_pickup --> completed
    out_for_delivery --> completed
    baking --> cancelled
    ready_for_pickup --> cancelled
    out_for_delivery --> cancelled
    cancelled --> refunded: admin marks refunded
    completed --> [*]
    refunded --> [*]
```

## Features

| Area | Features |
|---|---|
| Storefront | Home, menu with category filters and search, product pages with sizes and live stock ("50 in stock", "Only 3 left", "Sold out"), cart drawer, our story, location, FAQ, careers, policies, newsletter, EN/ID switch |
| Checkout | Guest or signed in; delivery (map pin, fee by road distance) or store pickup; review step; payment method with its service fee shown before paying; closed outside opening hours |
| After ordering | Pay page with countdown, change method, check status, cancel an unpaid order; order page with status steps and their times; printable receipt; find an order by number + email (the link is emailed); guest orders join an account after the customer confirms an emailed link |
| Account | Order history, profile, saved address with map pin, change password, forgot / reset password |
| Admin | Overview (sales, orders, awaiting payment, last 30 days), orders (search, filters, accept or decline with a reason, status steps, cancel an in-progress order, mark refunded, invoice, CSV export), products with sizes, prices, photos and stock, categories, customers, sales report by period, store settings (hours, delivery rates, payment methods, notification email) |
| Emails | Order placed / how to pay, new payment details, paid (with receipt link), confirmed and baking, ready for pickup, out for delivery, completed, cancelled or expired, refunded, order link, welcome, newsletter, password reset, add past orders, and a new-order alert to the store |
| Housekeeping | Every 5 minutes the app closes unpaid orders past their 24-hour deadline (the gateway is asked first, so a late payment still counts) and sends the "expired" email (`src/instrumentation.ts` → `POST /api/cron/orders`) |

## Delivery: map, distance and fee

The customer searches their street or taps the map, then drags the pin to their door. Everything runs on OpenStreetMap data (`src/components/checkout/delivery-picker.tsx`, `src/lib/geocode.ts`, `src/lib/delivery.ts`).

| Step | How |
|---|---|
| Map | Leaflet + `tile.openstreetmap.org` tiles |
| Search and address fields | Nominatim `/search` (Indonesia only, results near the store ranked first) and `/reverse` to fill street, kecamatan, city and postal code from the pin. Searches run on submit, at most one request a second, cached for 24 hours (Nominatim usage policy) |
| Distance | **Road distance** from the store pin to the customer pin via the OSRM router (`router.project-osrm.org`, driving), cached for 24 hours. If the router doesn't answer within 4 s, the straight-line distance × 1.3 is used and marked as an estimate. A pin already beyond the maximum in a straight line skips the router |
| Fee | Base fee for the first *base km*, then the per-km rate for **every started km** after that: `fee = base + ceil(km − baseKm) × perKm` |
| Limit | Nothing is delivered beyond the maximum distance; those customers can still choose store pickup |

Current production rates (Admin › Store settings, all editable):

| Setting | Value |
|---|---|
| Store pin | −7.2375, 112.6365 (Jl. Palem Sememi Raya F16, Sememi, Benowo, Surabaya) |
| Base fee | Rp10.000 for the first 3 km |
| After that | Rp2.500 for every started km |
| Maximum distance | 30 km |

| Road distance | Fee |
|---|---|
| 2.4 km | Rp10.000 |
| 3.4 km | Rp12.500 |
| 10.6 km | Rp30.000 |
| 15.6 km | Rp42.500 |
| 30 km (maximum) | Rp77.500 |
| over 30 km | not delivered (pickup only) |

The distance is measured on the server when the checkout details are saved (the form only sends the pin), and the order's fee comes from that, so an edited form can't change it.

## Opening hours and stock

- **Hours:** set in Admin › Store settings (production: every day 07:00–21:00 WIB). Orders are taken until 30 minutes before closing (last order 20:30). Outside that the checkout buttons are disabled, the server refuses the order, and the top bar says when orders open again; unpaid orders can still be paid. `STORE_HOURS_ALWAYS_OPEN="on"` keeps checkout open for testing.
- **Stock:** each size has an optional stock count (empty = not tracked). It goes down when an order is paid and back up exactly once if the store declines or cancels it. Quantities on the product page and in the cart stop at what's left, and checkout lists lines that ran short.

## Payments

`PAYMENT_PROVIDER` picks the gateway (`src/lib/payments/`):

| Value | What happens |
|---|---|
| `mock` (default) | No money moves. VA numbers, payment codes and QRIS strings are derived from the order; the pay page has a "Simulate payment" button (development only). |
| `belibayar` | Real payments through the [Belibayar Direct API](https://docs.belibayar.id/docs). A `byr_test_` key uses the sandbox namespace (`/direct/v1/sandbox/…`) and keeps a "Simulate payment" button that calls the sandbox simulate endpoint; a `byr_live_` key charges real money and never shows it. |

**Methods:** virtual account (BCA, BNI, Mandiri, BRI, Permata, BSI, Muamalat, CIMB Niaga, Sinarmas, Neo Commerce, Maybank), retail (Indomaret, Alfamart; off until switched on in Admin › Store settings), e-wallet (OVO, DANA, ShopeePay) and QRIS. With Belibayar, checkout only offers methods that are both switched on in store settings and active in the gateway's channel list (fetched server-side, cached 10 minutes), and shows the gateway's logos.

**Service fee:** who pays the gateway fee is a Belibayar account setting. In production the customer bears it, so the charged amount is higher than the order total and checkout, the pay page, order page and emails show a "Service fee" line. Checkout shows each method's fee before the order is placed:

| Method | Fee |
|---|---|
| Virtual account | Flat: BCA Rp4.000, Permata Rp2.500, other banks Rp3.000. Needs a total of at least Rp10.000; below that it shows as unavailable and QRIS is preselected |
| QRIS | 0.7% |
| DANA / ShopeePay / OVO | 2.5% / 2.75% / 3.5% |

Percentage fees are grossed up the way the gateway charges them: `fee = ceil(total × r / (1 − r))`.

**How a Belibayar payment flows:**

- Placing an order creates the order, then charges it with reference `DB-0007-1` (order number + attempt). Choosing another method on the pay page cancels the open charge and creates `DB-0007-2`, and so on. The order keeps its 24-hour deadline; the gateway's own `expired_at` is the countdown shown.
- If the gateway refuses (channel disabled, amount below minimum, busy), the order stays unpaid without a live payment and the pay page asks for another method. After a 502 or a timeout the status is checked before charging again.
- Payment status: the pay page polls `GET /api/orders/<number>/payment-status` every 5 s while visible, and Belibayar posts to `POST /api/payments/belibayar/webhook` (signature checked with `BELIBAYAR_WEBHOOK_SECRET`; only sent when `APP_URL` is `https`). Paid is final and wins even after expired.
- The server's public IP must be on the Belibayar IP whitelist.

**Instant payment:** `DEMO_PAYMENTS="on"` adds a plain **PAY INSTANTLY** button on the payment step: the order is placed and marked paid without a gateway charge, so the whole after-payment flow (emails, stock, accept or decline, status steps) can be tried on the live site without money. Leave it empty for a real shop.

**Testing without the real gateway:** run the local fake (it checks signatures exactly like the docs):

```bash
FAKE_BELIBAYAR_SECRET=local-secret node scripts/fake-belibayar.mjs     # http://localhost:4010
# .env.local: PAYMENT_PROVIDER=belibayar, BELIBAYAR_BASE_URL=http://localhost:4010,
#             BELIBAYAR_API_KEY=byr_test_local, BELIBAYAR_SECRET_KEY=local-secret
```

## Run it locally

Requirements: Node.js 20+, Docker Desktop.

```bash
npm install
cp .env.example .env          # then set AUTH_SECRET to a long random string (openssl rand -base64 32)
docker compose up -d          # MySQL on 127.0.0.1:3306, Mailpit on 127.0.0.1:8025
npx prisma migrate deploy     # create the tables
npm run db:seed               # menu, store settings, admin + demo customer, demo orders
npm run dev                   # http://localhost:3000
```

Emails (order confirmations, password reset, newsletter) are caught by Mailpit at http://localhost:8025. In production they go out through Resend; addresses at `@example.com` are skipped.

## Accounts and demo data

Demo seed only (`npm run db:seed`), for local development. Never run it in production: it wipes the database and creates these well-known passwords.

| Who | Email | Password |
|---|---|---|
| Store admin (`/admin`) | admin@droolbites.biz.id | droolbites123 |
| Demo customer | alya@email.com | alya12345 |

The seed also creates orders DB-0000 (pickup, completed) and DB-0001 (delivery, baking). `npm run db:seed` resets all data to this state.

## Environment variables

Templates: [`.env.example`](.env.example) (development) and [`.env.production.example`](.env.production.example) (VPS). Never commit `.env`.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | MySQL connection string |
| `AUTH_SECRET` | Session signing key (`openssl rand -base64 32`). Changing it signs everyone out and voids emailed links |
| `AUTH_TRUST_HOST` | `true` |
| `APP_URL` | Public site URL, used in emails, payment callbacks and the Google redirect. Must be `https` in production |
| `TRUST_PROXY` | `1` behind one reverse proxy that sets `X-Real-IP` / `X-Forwarded-For` (nginx on the VPS); rate limits then key on the client IP |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | Outgoing email. Empty `SMTP_HOST` turns email off; everything else keeps working |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | "Continue with Google" for customers; empty hides the button. Redirect URI: `<APP_URL>/auth/google/callback` |
| `PAYMENT_PROVIDER` | `mock` or `belibayar` |
| `BELIBAYAR_BASE_URL`, `BELIBAYAR_API_KEY`, `BELIBAYAR_SECRET_KEY`, `BELIBAYAR_WEBHOOK_SECRET` | Belibayar Direct API credentials (dashboard › Kredensial) |
| `DEMO_PAYMENTS` | `on` shows the PAY INSTANTLY button |
| `STORE_HOURS_ALWAYS_OPEN` | `on` ignores opening hours (testing only) |
| `MYSQL_ROOT_PASSWORD`, `MYSQL_PASSWORD` | Production database passwords, applied when the volume is first created |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_RESET_PASSWORD` | Production seed only: the admin account (password at least 12 characters) |

## Scripts and tests

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm run start` | Production build / server |
| `npm run typecheck` | Route types + TypeScript |
| `npm run lint` | ESLint |
| `npm run db:up` | Start MySQL + Mailpit |
| `npm run db:migrate` | Create a new migration from schema changes |
| `npm run db:seed` | Reset demo data |
| `npm run db:reset` | Drop the local database, rerun every migration and the seed |
| `node scripts/e2e.mjs` | End-to-end run of every flow against the dev server on :3000 (needs `PAYMENT_PROVIDER=mock`; add `DEMO_PAYMENTS=on` to include instant payment) |
| `npx tsx scripts/google-auth.test.ts` | Unit tests for Google sign-in claims and account linking |
| `npx tsx scripts/stock.test.ts` | Stock: taking, restoring, short orders, storefront labels (needs the local DB) |
| `npx tsx scripts/demo-payment.test.ts` | Instant payment, service-fee formula, VA minimum (needs the local DB and Mailpit) |
| `npx tsx scripts/store-hours.test.ts` | Opening hours, last-order cutoff, next opening |
| `npx tsx scripts/check-cn.ts` | Sanity check for the `cn()` class merger |
| `npx tsx scripts/email-preview.ts <dir>` | Render every email (EN + ID) to HTML and text files, no DB or SMTP |
| `node scripts/og-images.mjs` | Build the 1200×630 link-preview images |
| `node scripts/fake-belibayar.mjs` | Local stand-in for the Belibayar API (see [Payments](#payments)) |
| `node scripts/shot.mjs <route> [--width 390] [--full]` | Screenshot a page into `.shots/` |
| `node scripts/session-token.mjs` | Signed session cookie for screenshots of signed-in pages |
| `bash scripts/backup-db.sh` | Production database backup (VPS) |

A full local check before a deploy:

```bash
npm run typecheck && npm run lint
npx tsx scripts/google-auth.test.ts && npx tsx scripts/store-hours.test.ts
npx tsx scripts/stock.test.ts && npx tsx scripts/demo-payment.test.ts
DEMO_PAYMENTS=on node scripts/e2e.mjs        # with the dev server running on :3000 (PAYMENT_PROVIDER=mock)
```

## Host it on this laptop

Either run the optimized build directly:

```bash
npm run build
npm run start                 # http://localhost:3000
```

or run everything in Docker (app + MySQL + Mailpit):

```bash
docker compose --profile app up -d --build             # runs the migrate service first, then the app
docker compose --profile app run --rm migrate npx prisma db seed   # demo data, first time only
# → http://localhost:8080
```

Other devices on the same Wi-Fi can open `http://<laptop-ip>:8080` (only the app port is open to the LAN; MySQL and Mailpit listen on 127.0.0.1). Links in emails use `APP_URL`, which compose sets to `http://localhost:8080` for the app service; change it in `compose.yml` to `http://<laptop-ip>:8080` so those links also work on a phone, then rerun `docker compose --profile app up -d`.

Sign-in and password-reset rate limits key on the client IP only when `TRUST_PROXY=1`. Without it the forwarding headers are ignored, since anyone can fake them, and limits apply per email address plus one shared bucket for all clients.

## Deploy (VPS)

Production runs on a VPS behind the host's nginx (HTTPS via certbot) at https://droolbites.biz.id: MySQL and the app run in Docker, the app listens only on `127.0.0.1:3010` and MySQL has no host port. Step-by-step guide (Bahasa Indonesia): [docs/deploy-vps.md](docs/deploy-vps.md).

First install:

```bash
cp .env.production.example .env                                    # fill in secrets (openssl rand ...)
docker compose -f compose.yml -f compose.prod.yml up -d --build    # db + migrations + app
docker compose -f compose.yml -f compose.prod.yml run --rm -e ADMIN_EMAIL -e ADMIN_PASSWORD \
  migrate npx tsx prisma/seed-production.ts                         # menu, store settings, one admin
# then install deploy/nginx/droolbites.conf and get the certificate (see the guide)
```

Updating (back up first; a failed build leaves the old container running, so check the exit code):

```bash
bash scripts/backup-db.sh
git pull --ff-only
docker compose -f compose.yml -f compose.prod.yml up -d --build
```

| File | Purpose |
|---|---|
| `compose.prod.yml` | Production override: secrets from `.env`, no MySQL/Mailpit ports, `TRUST_PROXY=1`, app on `127.0.0.1:3010` |
| `deploy/nginx/droolbites.conf` | nginx site: HTTP → HTTPS, `www` → apex, security headers, proxy to the app |
| `.env.production.example` | Production env template (no real values) |
| `prisma/seed-production.ts` | Idempotent seed: catalog (`prisma/catalog.ts`, shared with the demo seed), store settings, one admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD` |
| `scripts/backup-db.sh` | `mysqldump` to `backups/`, keeps the newest 14 (cron daily at 02:30) |

## Project layout

```
src/app/(shop)         storefront: home, menu, product, account, orders, info pages (header + footer)
src/app/(checkout)     checkout steps: details, review, payment
src/app/(auth)         sign in, sign up, password reset
src/app/admin          store admin (overview, orders, products, categories, customers, reports, settings)
src/app/auth           Google sign-in and callback, guest-order claim link
src/app/orders         printable customer receipt
src/app/api            payment status, Belibayar webhook, order housekeeping, admin new-order pulse, newsletter unsubscribe
src/app/actions        server actions (cart, checkout, account, admin, ...)
src/app/uploads        product photos uploaded in the admin
src/components         ui/ (design-system components and badges), layout/, and one folder per area
src/i18n               language setup and EN/ID messages per area
src/lib                database, session, cart, catalog, settings, orders, stock, store hours,
                       delivery + geocoding, payments, mail + email templates, rate limits
src/content            product copy the database does not store
prisma                 schema, migrations, demo + production seeds, shared catalog
scripts                tests, e2e, email preview, screenshots, fake gateway, backup
docs                   build conventions, VPS deploy guide
deploy                 nginx site for the VPS
```

More: [`DESIGN.md`](DESIGN.md) (visual rules and badges), [`docs/ui-conventions.md`](docs/ui-conventions.md) (how pages are built from the design), [`docs/deploy-vps.md`](docs/deploy-vps.md) (server setup).
