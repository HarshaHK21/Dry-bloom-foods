# Dry Bloom Foods — Complete Project Reverse Engineering & Audit

**Audit Date:** 2026-12-11  
**Repository Path:** `c:\Users\94750\Documents\projects\Dry-bloom-foods`  
**Git Branch:** `master`  
**Latest Commit:** `02c3c1c` (`Initial commit from Create Next App`) + extensive uncommitted local modifications and untracked pages/components/scratch files  
**Target Domain (Planned):** `shop.harshakarunarathna.com`  

---

## 1. Executive Summary

The **Dry Bloom Foods** repository is an early-stage **Next.js 16.2.2 (App Router)** + **React 19.2.4** + **Tailwind CSS v4** static UI prototype generated/adapted from a "Botanical Archivist" design concept (with code comments referencing Stitch-generated layouts, e.g., `app/page.tsx:22`, `app/wholesale/page.tsx:37`).

### Key Findings

- **Purely Static UI Prototype (Zero Runtime Logic):** All 11 implemented routes are **React Server Components** with **zero** `'use client'` directives, **zero** React hooks (`useState`, `useEffect`), **zero** event handlers (`onClick`, `onSubmit`, `onChange`), and **zero** API routes or database queries.
- **Unused Backend Dependency:** `@supabase/supabase-js` (`^2.102.1`) is installed in `package.json:12`, but it is **never imported or configured** anywhere in `app/`. There are no `.env*` files, no Supabase client initialization, and no database schemas.
- **Catalog & Brand Mismatch vs. Confirmed Business Model:** The codebase currently displays placeholder luxury/artisan products (e.g., *Dehydrated Pineapple*, *Young Jackfruit*, *Sun-Dried Mango*, *Moringa Superfood*, *Ceylon Alba Cinnamon*, *Tellicherry Black Pepper*) at placeholder prices (`Rs. 850`, `LKR 1,250`, etc.), whereas the confirmed MVP catalog consists of **Murunga (100g — LKR 800)**, **Karapincha (100g — LKR 1,100)**, and **Polpala (100g — LKR 550)** with 10 packs each.
- **Broken Navigation & Non-Functional Actions:**
  - The cart icon button in `app/components/Navbar.tsx:32-37` has no `Link` or `onClick` handler (users cannot reach `/cart` from the navbar).
  - The "Complete via WhatsApp" button in `app/cart/page.tsx:64-69` has no `href` or `onClick` handler; no `wa.me` link or phone integration exists.
  - Multiple footer and card links point to `/` or non-existent routes (`/privacy`, `/terms`, `/shipping`, `/sustainability`).
  - All 6 product cards and all 4+ forms (Newsletter, Contact, Login, Signup, Settings) are non-functional UI mockups.
- **Quality & Build Gate Failures:**
  - `npm run lint` fails with **18 problems (15 errors, 3 warnings)** (`react/no-unescaped-entities` and `@typescript-eslint/no-unused-vars`).
  - `npx tsc --noEmit` fails due to missing `@types/webidl-conversions` and `@types/whatwg-url` in an ancestor `C:/Users/94750/node_modules` directory.
  - `npm run build` fails in the offline sandboxed environment because `next/font/google` cannot fetch `Noto Serif` and `Work Sans` from `fonts.googleapis.com` without network access.

---

## 2. Project Scope and Audit Methodology

### Scope
This audit covers the entire repository at `c:\Users\94750\Documents\projects\Dry-bloom-foods`, including configuration files, stylesheets, layout/page files, shared components, static assets, git working tree state, and non-destructive verification checks.

### Methodology
1. **File System & Git Inspection:** Enumerated all directories and files, inspected `git status` and `git log`, and identified generated vs. source vs. scratch files.
2. **Complete Source Code Review:** Read all 15 source files in `app/`, all root configuration files (`package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `postcss.config.mjs`, `.gitignore`), and `README.md`.
3. **Static Pattern Search:** Searched `app/**/*.{ts,tsx}` for client directives, React hooks, Supabase imports, `fetch`, `localStorage`, and WhatsApp links.
4. **Non-Destructive Verification:** Executed `npm run lint`, `npx tsc --noEmit`, and `npm run build` without modifying any project files or installing dependencies.
5. **Visual/Browser Inspection:** *Not performed* (no dev server was started or browser-tested; UI/UX and accessibility findings are derived from source-code and CSS inspection).

---

## 3. Complete Folder Structure

Excluding `node_modules/`, `.next/`, and `.git/`, the workspace contains **15 directories** and **38 files**.

```text
Dry-bloom-foods/
├── .claude/                          # Local Claude/MCP configuration directory
│   └── mcp.json                      # MCP server config (defines "stitch" server; secret values not inspected)
├── .git/                             # [Generated/VCS] Git repository metadata (excluded from source tree)
├── .next/                            # [Generated] Next.js build/dev cache (~489.7 MB; excluded from source analysis)
├── node_modules/                     # [Generated] Installed npm packages (~440.4 MB; excluded from source analysis)
├── app/                              # Next.js App Router source directory (15 files)
│   ├── cart/
│   │   └── page.tsx                  # /cart — Shopping basket & WhatsApp checkout UI mockup
│   ├── components/
│   │   └── Navbar.tsx                # Shared fixed glassmorphism top navigation bar
│   ├── contact/
│   │   └── page.tsx                  # /contact — Contact details & inquiry form UI
│   ├── dashboard/
│   │   ├── orders/
│   │   │   └── page.tsx              # /dashboard/orders — Static order archive UI
│   │   ├── settings/
│   │   │   └── page.tsx              # /dashboard/settings — Static profile & preferences UI
│   │   ├── layout.tsx                # Shared sidebar/header layout for /dashboard/*
│   │   └── page.tsx                  # /dashboard — Member overview UI
│   ├── login/
│   │   └── page.tsx                  # /login — Split-screen sign-in form UI
│   ├── rewards/
│   │   └── page.tsx                  # /rewards — Harvest Rewards points & redemption UI
│   ├── shop/
│   │   └── page.tsx                  # /shop — Product catalog & category filter UI
│   ├── signup/
│   │   └── page.tsx                  # /signup — Split-screen registration form UI
│   ├── story/
│   │   └── page.tsx                  # /story — Brand narrative & 3-pillar process UI
│   ├── wholesale/
│   │   └── page.tsx                  # /wholesale — B2B retail/bulk tiers & logistics UI
│   ├── favicon.ico                   # Default Next.js favicon (25,931 bytes)
│   ├── globals.css                   # Tailwind v4 import, CSS design tokens, custom utilities
│   ├── layout.tsx                    # Root HTML layout, Google Fonts (Noto Serif, Work Sans), metadata
│   └── page.tsx                      # / — Landing page (Hero, 4-product showcase, Logistics, Footer)
├── public/                           # Static public assets (6 files)
│   ├── file.svg                      # [Unused/Legacy] Default create-next-app SVG (391 bytes)
│   ├── globe.svg                     # [Unused/Legacy] Default create-next-app SVG (1,035 bytes)
│   ├── hero.png                      # Sole product/brand image used across all pages (1024x1024, 855,126 bytes)
│   ├── next.svg                      # [Unused/Legacy] Default create-next-app SVG (1,375 bytes)
│   ├── vercel.svg                    # [Unused/Legacy] Default create-next-app SVG (128 bytes)
│   └── window.svg                    # [Unused/Legacy] Default create-next-app SVG (385 bytes)
├── .gitignore                        # Git ignore rules (node_modules, .next, .env*, .claude/mcp.json, etc.)
├── dns_output.txt                    # [Suspicious/Scratch] Leftover DNS lookup output for stitch.googleapis.com (1,290 bytes)
├── dns_output_utf8.txt               # [Suspicious/Scratch] UTF-8 copy of DNS lookup output (647 bytes)
├── eslint.config.mjs                 # ESLint 9 flat config extending next/core-web-vitals & next/typescript
├── landing_page_raw.html             # [Suspicious/Scratch] Empty 0-byte HTML file
├── next-env.d.ts                     # [Generated] Next.js TypeScript ambient declarations (251 bytes)
├── next.config.ts                    # Empty Next.js config object
├── output.txt                        # [Suspicious/Scratch] Scratch text file containing "hello" (16 bytes)
├── package-lock.json                 # npm lockfile (232,838 bytes)
├── package.json                      # Project manifest & scripts (576 bytes)
├── postcss.config.mjs                # PostCSS config enabling @tailwindcss/postcss
├── README.md                         # Default create-next-app README (still mentions Geist font)
└── tsconfig.json                     # TypeScript 5 configuration (strict mode, `@/*` path alias)
```

### Unused, Duplicate, Legacy, or Suspicious Files
1. **Scratch/Debug Root Files:** `dns_output.txt`, `dns_output_utf8.txt`, `landing_page_raw.html` (0 bytes), and `output.txt` (`hello`) are untracked debug artifacts in the repository root.
2. **Default Template Assets:** `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg`, `public/window.svg`, and `app/favicon.ico` are unused `create-next-app` defaults. `README.md` is also unedited from `create-next-app` and inaccurately states the project uses `Geist` font (`README.md:21`).
3. **Deleted Tracked Files:** `git status` shows `AGENTS.md` and `CLAUDE.md` were deleted locally (unstaged).
4. **Generated Directories:** `node_modules/` (440,434,613 bytes) and `.next/` (489,709,721 bytes) are excluded from source-file-by-file listing as they are package-manager and build-cache outputs.

---

## 4. Technology Stack

| Category | Technology | Version | Evidence | Purpose |
|---|---|---|---|---|
| **Frontend Framework** | Next.js (App Router) | `16.2.2` | `package.json:13`, `app/layout.tsx` | Routing, SSR/SSG, `next/image`, `next/font` |
| **UI Library** | React / React DOM | `19.2.4` | `package.json:14-15` | Component rendering (currently Server Components only) |
| **Language** | TypeScript | `^5` | `package.json:25`, `tsconfig.json` | Static typing (`strict: true`) |
| **Styling** | Tailwind CSS + PostCSS | `^4` | `package.json:18,24`, `app/globals.css:1` | Utility-first styling with `@theme inline` tokens |
| **Fonts** | Google Fonts (`Noto_Serif`, `Work_Sans`) | Built-in `next/font/google` | `app/layout.tsx:2-15` | Brand serif & sans-serif typography |
| **Icons** | Inline SVGs | N/A | `Navbar.tsx:33-35`, `cart/page.tsx:65-67`, `dashboard/layout.tsx:30-66` | Shopping bag, WhatsApp bubble, close X, dashboard icons |
| **Database SDK (Installed, Unused)** | `@supabase/supabase-js` | `^2.102.1` | `package.json:12` | **Installed but 0 imports in `app/`** |
| **Linting** | ESLint + `eslint-config-next` | `^9` / `16.2.2` | `package.json:22-23`, `eslint.config.mjs` | Code quality & Next.js lint rules |
| **State Management** | None | — | No `useState`, Context, Redux, Zustand | Static render only |
| **Backend / API** | None | — | No `app/api/` directory or Server Actions | No backend implemented |
| **Testing** | None | — | No test runner or test files | No automated tests |
| **Analytics / Monitoring** | None | — | No GA4, Meta/TikTok Pixel, or Sentry | No tracking implemented |

---

## 5. Complete Page & Route Inventory

All 11 routes are static Next.js App Router pages (`page.tsx`).

| Route | Page Name | Purpose | Components | Data Sources | User Actions |
|---|---|---|---|---|---|
| `/` | Home (`app/page.tsx`) | Brand hero, 4-product showcase, Dambulla logistics story, footer | `Navbar`, `ProductCard`, `ValueItem` | Hardcoded JSX | Links in `Navbar` and `Footer` (many footer links point to `/`); `"View All Produce"` button has no action |
| `/shop` | Shop (`app/shop/page.tsx`) | Product catalog grid (6 items), category tabs, newsletter footer | `Navbar`, `CategoryLink`, `ShopItem` | Hardcoded JSX | Category tabs & `"Add to Series"` & `"Join"` newsletter are non-functional UI |
| `/cart` | Cart (`app/cart/page.tsx`) | Shopping basket (2 hardcoded items), subtotal, WhatsApp checkout CTA | `Navbar`, `CartItem` | Hardcoded JSX | `Explore More Botanical Finds` links to `/shop`; `+`/`-`/remove/`Complete via WhatsApp` buttons have no handlers; footer links to non-existent `/privacy`, `/terms`, `/shipping` |
| `/story` | Our Story (`app/story/page.tsx`) | Brand heritage narrative, 3 process pillars, newsletter footer | `Navbar`, `Pillar` | Hardcoded JSX | Footer quick links navigate to `/shop`, `/story`, `/wholesale`, `/contact`; newsletter form has no handler |
| `/wholesale` | Wholesale (`app/wholesale/page.tsx`) | B2B tiers (*Premium Retail*, *Bulk Supply*), logistics overview | `Navbar`, `WholesaleTier` | Hardcoded JSX | `"Inquire for Bulk"` links to `/contact` |
| `/rewards` | Rewards (`app/rewards/page.tsx`) | Loyalty points balance (`1,250`), redemption cards, how-it-works | `Navbar`, `RewardCard`, `WorkStep` | Hardcoded JSX | `"Browse all rewards"` links to `/shop`; reward cards have `cursor-pointer` but no click action |
| `/contact` | Contact (`app/contact/page.tsx`) | Dambulla contact details (`076 355 9619`, `hello@drybloom.lk`) & form | `Navbar`, `ContactItem`, `ContactInput` | Hardcoded JSX | Form inputs accept typing, `"Send Query"` submits native form (reloads page, no backend) |
| `/login` | Login (`app/login/page.tsx`) | Split-screen sign-in page | None (standalone, no `Navbar`) | None | Form submits natively (no auth); `"Join the Partnership"` links to `/signup`; `"Forgot?"` links to `/` |
| `/signup` | Signup (`app/signup/page.tsx`) | Split-screen registration page | None (standalone, no `Navbar`) | None | Form submits natively (no auth); `"Enter The Archive"` links to `/login` |
| `/dashboard` | Dashboard Overview (`app/dashboard/page.tsx`) | Member welcome banner, rewards mini-widget, recent order | `DashboardLayout` (`Navbar`, `DashboardNavLink`), `QuickItem` | Hardcoded JSX | Links to `/rewards` and `/dashboard/orders` |
| `/dashboard/orders` | Order Archive (`app/dashboard/orders/page.tsx`) | 3 hardcoded historical orders + sustainability cards | `DashboardLayout`, `OrderItemCard` | Hardcoded JSX | `"Read Report"` links to non-existent `/sustainability` (404) |
| `/dashboard/settings` | Account Settings (`app/dashboard/settings/page.tsx`) | Hardcoded profile (`Sandaruwan Jayasundara`), toggles, security buttons | `DashboardLayout`, `SettingsInput`, `ToggleOption` | Hardcoded JSX | Toggle switches are `<div>` elements with no state; buttons have no handlers |

### Missing / Broken Routes Referenced in Code
- `/privacy`, `/terms`, `/shipping` (`app/cart/page.tsx:91-93`) → **404 Not Found**
- `/sustainability` (`app/dashboard/orders/page.tsx:34`) → **404 Not Found**
- Product detail routes (e.g., `/shop/[slug]`) → **Do not exist**

---

## 6. Component Inventory

Every helper component (except `Navbar`) is defined **inline** inside its respective `page.tsx` file rather than in `app/components/`.

| Component | File Path | Responsibility | Props | State / Hooks | Reusability / Issues |
|---|---|---|---|---|---|
| `RootLayout` | `app/layout.tsx:22-34` | HTML shell, loads `Noto_Serif` & `Work_Sans`, sets metadata | `children` | None | Global wrapper |
| `Navbar` | `app/components/Navbar.tsx:3-41` | Fixed glassmorphism header with brand logo, 6 links, bag icon | None | None | **Issues:** Bag button (`line 32`) is not a `<Link href="/cart">`; mobile nav links (`line 10`) are `hidden md:flex` with **no mobile hamburger menu** |
| `DashboardLayout` | `app/dashboard/layout.tsx:4-58` | Member header + sticky sidebar navigation | `children` | None | **Issue:** Unauthenticated; anyone can visit `/dashboard` |
| `DashboardNavLink` | `app/dashboard/layout.tsx:60-71` | Sidebar nav link with inline SVG icon | `href`, `label`, `icon` | None | Local helper |
| `ProductCard` | `app/page.tsx:168-185` | Homepage product card | `title`, `desc`, `price`, `image` | None | Duplicated concept with `ShopItem`; not clickable |
| `ValueItem` | `app/page.tsx:187-196` | Logistics value prop block | `title`, `desc` | None | Also defined unused in `app/shop/page.tsx:166` |
| `CategoryLink` | `app/shop/page.tsx:132-140` | Shop category tab UI | `label`, `count`, `active?` | None | Non-interactive `<div>` |
| `ShopItem` | `app/shop/page.tsx:142-164` | Shop product card with hover `"Add to Series"` overlay | `title`, `price`, `image` | None | Non-interactive `<div>`; all 6 use `/hero.png` |
| `CartItem` | `app/cart/page.tsx:104-130` | Cart line item with quantity controls & remove X | `title`, `sub`, `price`, `image` | None | Hardcoded qty `1`; buttons have no `onClick` |
| `Pillar` | `app/story/page.tsx:103-110` | Story process card | `title`, `desc` | None | Local helper |
| `WholesaleTier` | `app/wholesale/page.tsx:84-92` | B2B tier card | `title`, `desc`, `active?` | None | Local helper |
| `RewardCard` | `app/rewards/page.tsx:109-118` | Redeemable reward card | `title`, `points`, `desc` | None | Local helper |
| `WorkStep` | `app/rewards/page.tsx:120-127` | How-it-works step block | `title`, `desc` | None | Local helper |
| `ContactItem` | `app/contact/page.tsx:76-83` | Contact info label/value pair | `label`, `value` | None | Local helper |
| `ContactInput` | `app/contact/page.tsx:85-96` | Minimalist underlined input | `label`, `placeholder`, `type?` | None | Missing `htmlFor`/`id` association |
| `QuickItem` | `app/dashboard/page.tsx:65-77` | Frequently curated product row | `title`, `sub` | None | Local helper |
| `OrderItemCard` | `app/dashboard/orders/page.tsx:43-56` | Order history card | `title`, `date`, `status` | None | Local helper |
| `SettingsInput` | `app/dashboard/settings/page.tsx:58-70` | Settings form input | `label`, `value`, `type?`, `disabled?` | None | Missing `htmlFor`/`id` association |
| `ToggleOption` | `app/dashboard/settings/page.tsx:72-84` | Fake toggle switch | `title`, `desc`, `checked?` | None | Styled `<div>` instead of accessible `<button role="switch">` or `<input type="checkbox">` |

### Component Relationship Diagram

```mermaid
flowchart TD
    RootLayout["RootLayout (app/layout.tsx)"] --> Home["Home (/)"]
    RootLayout --> Shop["ShopPage (/shop)"]
    RootLayout --> Cart["CartPage (/cart)"]
    RootLayout --> Story["StoryPage (/story)"]
    RootLayout --> Wholesale["WholesalePage (/wholesale)"]
    RootLayout --> Rewards["RewardsPage (/rewards)"]
    RootLayout --> Contact["ContactPage (/contact)"]
    RootLayout --> Login["LoginPage (/login)"]
    RootLayout --> Signup["SignupPage (/signup)"]
    RootLayout --> DashLayout["DashboardLayout (/dashboard/*)"]

    Home --> Navbar["Navbar (app/components/Navbar.tsx)"]
    Shop --> Navbar
    Cart --> Navbar
    Story --> Navbar
    Wholesale --> Navbar
    Rewards --> Navbar
    Contact --> Navbar
    DashLayout --> Navbar

    Home --> ProductCard
    Home --> ValueItem
    Shop --> CategoryLink
    Shop --> ShopItem
    Cart --> CartItem
    Story --> Pillar
    Wholesale --> WholesaleTier
    Rewards --> RewardCard
    Rewards --> WorkStep
    Contact --> ContactItem
    Contact --> ContactInput

    DashLayout --> DashNavLink["DashboardNavLink"]
    DashLayout --> DashOverview["DashboardOverview (/dashboard)"]
    DashLayout --> DashOrders["OrdersHistory (/dashboard/orders)"]
    DashLayout --> DashSettings["AccountSettings (/dashboard/settings)"]
    DashOverview --> QuickItem
    DashOrders --> OrderItemCard
    DashSettings --> SettingsInput
    DashSettings --> ToggleOption
```

---

## 7. UI/UX & Design System Audit

### 7.1 Design Token Table (Extracted from `app/globals.css`)

| Token / Utility | Value | Usage / Purpose |
|---|---|---|
| `--primary` | `#003959` | Deep navy-blue primary brand color, headings, footers |
| `--primary-container` | `#205072` | Defined in `:root` (unused in pages) |
| `--secondary` | `#006a69` | Teal accent, prices, CTAs, active indicators |
| `--secondary-fixed-dim` | `#73d6d5` | Gradient endpoint in `.signature-gradient` |
| `--tertiary` | `#003e2a` | Defined in `:root` (unused in pages) |
| `--surface` | `#eaffe9` | Soft mint-green page background (`body`) |
| `--surface-container-low` | `#d8fddb` | Alternating section backgrounds |
| `--surface-container` | `#d2f7d5` | Card/container surface |
| `--surface-container-high` | `#cdf2d0` | Defined in `:root` |
| `--surface-container-highest` | `#c7ecca` | Elevated card/image placeholder surface |
| `--surface-container-lowest` | `#ffffff` | Pure white surface |
| `--on-surface` | `#02210c` | Primary dark green-black body text |
| `--on-surface-variant` | `#42474e` | Secondary muted gray-green text |
| `--font-serif` | `Noto Serif` (400, 700) | `h1`, `h2`, `h3`, `.display-lg`, `.headline-md` |
| `--font-sans` | `Work Sans` (400, 500, 600) | Body text, `.title-sm` (uppercase, `0.1em` tracking) |
| `.glass` | `rgba(255,255,255,0.7)` + `blur(12px)` | Fixed `Navbar` |
| `.signature-gradient` | `linear-gradient(135deg, #006a69, #73d6d5)` | Primary CTA buttons, progress bars |
| `.ambient-shadow` | `0 16px 64px rgba(2, 33, 12, 0.08)` | Soft diffused card/image shadows |
| `.minimalist-input` | Bottom border `2px solid rgba(114,120,126,0.3)` | Transparent underline inputs |

### 7.2 Tailwind v4 Token Mismatch Observation
In `app/globals.css:99-104`, `@theme inline` only maps `--color-primary`, `--color-secondary`, `--color-surface`, and `--color-on-surface`. However, pages use Tailwind classes like `bg-surface-container-low`, `bg-surface-container-highest`, `bg-surface-container`, and `text-on-surface-variant` (e.g., `app/page.tsx:18,43,99,171`). Because those tokens are **not** registered in `@theme inline`, Tailwind v4 does not generate utility classes for them — meaning those background and text color classes silently fail to apply in CSS!

### 7.3 UX Evaluation

| Issue | Location | User Impact | Severity | Suggested Improvement |
|---|---|---|---|---|
| **No Mobile Navigation Menu** | `app/components/Navbar.tsx:10` | `hidden md:flex` hides Shop, Our Story, Wholesale, and Rewards on mobile viewports with no hamburger drawer | **Critical** | Add a responsive mobile menu drawer/toggle for `< md` viewports |
| **Unreachable Cart from Navbar** | `app/components/Navbar.tsx:32-37` | Clicking the shopping bag icon does nothing; users cannot navigate to `/cart` | **Critical** | Wrap or replace `<button>` with `<Link href="/cart">` and display live item count badge |
| **Non-functional Hero & Shop CTAs** | `app/page.tsx:23`, `app/shop/page.tsx:156` | `"View All Produce"` and `"Add to Series"` have no navigation or cart logic | **Critical** | Link hero CTA to `/shop` and wire `"Add to Series"` to cart state |
| **Inconsistent & Non-Local Currency/Copy** | `app/page.tsx:54` (`Rs.`), `app/shop/page.tsx:45` (`LKR`), `app/rewards/page.tsx:68` (`$1 spent`) | Confuses Sri Lankan customers with mixed `Rs.`, `LKR`, and `$1` | **Medium** | Standardize on `LKR` across all pages and copy |
| **Single Image Reused Everywhere** | `public/hero.png` | Every product card on `/` and `/shop` and `/cart` shows the exact same image | **High** | Add distinct, compressed WebP/AVIF product photos for Murunga, Karapincha, and Polpala |
| **Broken Footer & Subpage Links** | `app/cart/page.tsx:91-93`, `app/dashboard/orders/page.tsx:34` | Clicking Privacy, Terms, Shipping, or Read Report results in 404 | **Medium** | Create those pages or remove dead links until ready |
| **Inconsistent Footers Across Pages** | `app/page.tsx`, `app/shop/page.tsx`, `app/cart/page.tsx`, `app/story/page.tsx` | Copyright year switches between `2024` and `2026`; layout and links vary on every page | **Low** | Extract a single shared `<Footer />` component |
| **Missing Form Feedback & Validation** | `app/contact/page.tsx`, `app/login/page.tsx`, `app/signup/page.tsx` | Submitting reloads the page with no confirmation, error message, or validation | **High** | Implement client validation + backend/WhatsApp submission feedback |

---

## 8. Functionality & Business Logic Audit

| Feature | Implemented? | Working? | Classification | Files Involved | Observations |
|---|---|---|---|---|---|
| **Navigation** | Partial | Partial | Partially implemented | `app/components/Navbar.tsx` | Desktop links work; mobile menu missing; cart icon is a dead `<button>` |
| **Product Browsing** | Partial | No (static) | UI only | `app/page.tsx`, `app/shop/page.tsx` | Hardcoded placeholder products; not linked to detail pages or real catalog |
| **Search** | No | No | Not implemented | — | No search bar or search logic exists |
| **Category Filtering** | Partial | No | UI only | `app/shop/page.tsx:24-29` | `CategoryLink` tabs are static `<div>` elements; `"Showing 12 of 32 results"` is hardcoded while 6 items render |
| **Product Details** | No | No | Not implemented | — | No `/shop/[slug]` or product modal exists |
| **Add to Cart / Remove / Qty** | Partial | No | UI only | `app/shop/page.tsx:156`, `app/cart/page.tsx:104-129` | Quantity `+`/`-`, remove `X`, and `"Add to Series"` have no state or handlers |
| **Cart Persistence** | No | No | Not implemented | — | No `localStorage`, cookies, or database cart |
| **Price Calculations** | No | No | UI only | `app/cart/page.tsx:55-56` | Subtotal `LKR 2,200` is hardcoded text |
| **WhatsApp Integration** | Partial | No | UI only | `app/cart/page.tsx:64-69` | Button exists visually, but no `https://wa.me/...` URL or message formatter |
| **Customer Details / Checkout** | No | No | Not implemented | — | No form for customer name, phone, delivery address, or COD confirmation |
| **Contact Form** | Partial | No | UI only | `app/contact/page.tsx:40-58` | Native HTML form with no `action` or `onSubmit` |
| **Authentication (Login/Signup)** | Partial | No | UI only | `app/login/page.tsx`, `app/signup/page.tsx` | No Supabase Auth calls, no session/cookies |
| **Member Dashboard & Orders** | Partial | No | UI only | `app/dashboard/**/*.tsx` | Unprotected routes with hardcoded persona (`Sandaruwan Jayasundara`, `2023`) |
| **Admin / Inventory / Order Processing** | No | No | Not implemented | — | No admin routes, stock tracking, or order management |
| **Responsive Interactions** | Partial | Partial | Partially implemented | `app/**/*.tsx` | Grid layouts use `md:`/`lg:` breakpoints, but `Navbar` lacks mobile menu |

---

## 9. Data Flow, Database & API Analysis

- **Database Technology:** **None configured.** `@supabase/supabase-js` (`^2.102.1`) is listed in `package.json`, but there are zero Supabase client files, zero `.env` files, and zero SQL migrations in the repository.
- **API Endpoints / Server Actions:** **None.** There is no `app/api/` directory and no `'use server'` functions.
- **Data Fetching & Persistence:** **None.** Every piece of data (products, prices, cart items, points balance, user profile, order history) is hardcoded directly as JSX string literals.

### System Architecture & Current Data Flow

```mermaid
flowchart LR
    User["Customer / Visitor Browser"] -->|HTTP GET| NextServer["Next.js App Router (Server Components)"]
    NextServer -->|Static HTML + CSS + hero.png| User
    User -.->|"Clicks Cart / WhatsApp / Forms"| NoOp["No-Op (No Client State, No API, No DB)"]
    SupabaseSDK["@supabase/supabase-js (Installed in package.json)"] -.->|"Unused / Not Imported"| NextServer
```

---

## 10. Customer Journey & User Flows

### Implemented Flow (Current Reality)

```mermaid
flowchart TD
    A["Visitor lands on /"] --> B["Clicks 'Shop' in Desktop Navbar (Broken on Mobile)"]
    B --> C["Views 6 hardcoded placeholder items on /shop"]
    C --> D["Hovers item -> sees 'Add to Series' (No-op)"]
    A --> E["Clicks Bag icon in Navbar (No-op, cannot reach /cart)"]
    F["Direct URL visit to /cart"] --> G["Sees 2 hardcoded items (LKR 2,200)"]
    G --> H["Clicks 'Complete via WhatsApp' (No-op)"]
```

### Gaps vs. Practical Direct-to-Customer Food E-Commerce (TikTok → WhatsApp MVP)
1. **Broken Entry & Navigation on Mobile:** TikTok traffic is overwhelmingly mobile, yet the mobile navbar hides all navigation links (`Navbar.tsx:10`) and the bag icon does not link to `/cart`.
2. **Wrong Products & Missing Details:** Users cannot see Murunga (100g, LKR 800), Karapincha (100g, LKR 1,100), or Polpala (100g, LKR 550), pack weights, stock availability (10 packs each), or Cash on Delivery / courier delivery details.
3. **No Functional Cart-to-WhatsApp Handoff:** Users cannot add items, adjust quantities, enter their name/phone/delivery address, or launch a pre-filled WhatsApp order message to `94763559619`.

---

## 11. Security & Reliability Review

- **Authentication & Authorization — [High]:** `/dashboard`, `/dashboard/orders`, and `/dashboard/settings` are publicly accessible with no route protection, middleware, or session check. `/login` and `/signup` have no authentication logic.
- **Exposed Secrets & Environment Variables — [Informational]:**
  - No `.env*` files exist in the repository root.
  - `.claude/mcp.json` exists locally and is properly listed in `.gitignore:37` (it configures the `stitch` MCP server; secret values were not read or exposed).
  - No hardcoded API keys or Supabase credentials were found in `app/`.
- **Input & Form Validation — [Medium]:** Forms on `/contact`, `/login`, `/signup`, and `/dashboard/settings` lack `required` attributes, schema validation (e.g., Zod), and server-side validation.
- **Hardcoded Personal/Sample Data — [Low]:** `app/dashboard/settings/page.tsx:18-20` contains hardcoded sample PII (`Sandaruwan Jayasundara`, `sandaruwan@heritage.lk`, `+94 76 355 9619`).
- **External Pattern Texture Request — [Low]:** `app/page.tsx:38` references `https://www.transparenttextures.com/patterns/pinstripe-dark.png`, introducing an unnecessary third-party dependency.
- **Next.js Workspace Root / Lockfile Conflict — [Medium]:** `next build` and `tsc` detected an ancestor `C:\Users\94750\package-lock.json` and `C:\Users\94750\node_modules`, causing `tsc` to fail on missing types and `next build` to emit a workspace root warning.

---

## 12. Performance & Accessibility Review

### Performance (Source-Code Observations)
- **Images:** `public/hero.png` is `1024x1024` (`855 KB` PNG) and is loaded with `next/image` (`priority` on `app/page.tsx:36`). Using a single 855 KB PNG for all product cards is unoptimized; WebP/AVIF product photos with proper `sizes` attributes would significantly reduce payload.
- **Fonts:** `next/font/google` is configured for `Noto_Serif` and `Work_Sans` (`app/layout.tsx:5-15`), which self-hosts fonts at build time (though blocked in offline sandbox builds).
- **Client JS Bundle:** Because there are zero `'use client'` components, client-side JavaScript overhead is minimal, though production bundle size could not be measured because `npm run build` failed in the offline sandbox.

### Accessibility (Source-Code Observations)
- **Unlabeled Form Controls:** `ContactInput` (`app/contact/page.tsx:88-93`), `SettingsInput` (`app/dashboard/settings/page.tsx:61-66`), and `login`/`signup` `<label>` elements lack `htmlFor`/`id` bindings.
- **Inaccessible Custom Toggle:** `ToggleOption` (`app/dashboard/settings/page.tsx:79-81`) uses a clickable `<div>` instead of a `<button role="switch" aria-checked={...}>` or `<input type="checkbox">`, making it unreachable via keyboard.
- **Icon-Only Buttons Without `aria-label`:** The Navbar bag button (`app/components/Navbar.tsx:32`) and Cart remove button (`app/cart/page.tsx:123`) have no `aria-label` or screen-reader text.
- **Non-Semantic Interactive Elements:** Product cards (`ShopItem`), category tabs (`CategoryLink`), and reward cards (`RewardCard`) use `<div>` with `cursor-pointer` instead of `<button>` or `<Link>`.
- **Browser Testing:** *Not executed* — actual rendered contrast ratios, focus rings, and viewport overflow were not tested in a live browser.

---

## 13. SEO & Marketing Readiness (TikTok Traffic Strategy)

- **Metadata (`app/layout.tsx:17-20`):** Only a single global `title` (`"Dry Bloom Foods | Nature's Purest Essence"`) and `description` are defined. Individual pages (`/shop`, `/story`, `/cart`, `/contact`) have no route-specific `metadata` exports.
- **Missing Technical SEO Files:** No `app/sitemap.ts` / `sitemap.xml`, no `app/robots.ts` / `robots.txt`, no canonical URLs, no Open Graph (`og:image`, `og:title`) or Twitter card metadata, and no JSON-LD `Product` / `Organization` structured data.
- **TikTok Conversion Readiness:** **Not Ready.**
  - No TikTok Pixel (`ttq`) or Meta/GA4 analytics.
  - Mobile navigation is broken (`hidden md:flex`).
  - TikTok visitors cannot select Murunga/Karapincha/Polpala, add to cart, or place a WhatsApp order.

---

## 14. Testing & Quality Results

| Check | Command | Exit Code | Result & Observed Output |
|---|---|---|---|
| **ESLint** | `npm run lint` | `1` (Failed) | **18 problems (15 errors, 3 warnings):** `react/no-unescaped-entities` across `dashboard/page.tsx`, `login/page.tsx`, `page.tsx`, `shop/page.tsx`, `story/page.tsx`, `wholesale/page.tsx`; unused imports/helpers (`Link` in `dashboard/settings/page.tsx`, `Image` in `rewards/page.tsx`, `ValueItem` in `shop/page.tsx`). |
| **TypeScript Check** | `npx tsc --noEmit` | `1` (Failed) | Failed with `TS6053`: `C:/Users/94750/node_modules/@types/webidl-conversions/index.d.ts` and `@types/whatwg-url/index.d.ts` not found (TypeScript resolved an ancestor `node_modules` outside the repo). |
| **Production Build** | `npm run build` | `1` (Failed) | Failed in offline sandbox: `next/font` could not fetch `Noto Serif` and `Work Sans` from `fonts.googleapis.com`. Also warned about extra lockfile at `C:\Users\94750\package-lock.json`. |
| **Unit / E2E Tests** | N/A | — | **Not executed** — no test framework (Jest/Vitest/Playwright) or test files exist in the repository. |

---

## 15. Architecture Explanation

1. **Startup:** `package.json` runs `next dev` / `next build` / `next start` using Next.js 16.2.2 App Router.
2. **Root Shell:** `app/layout.tsx` wraps all routes in `<html lang="en">`, loads `Noto_Serif` and `Work_Sans` CSS variables, and imports `app/globals.css` (Tailwind v4).
3. **Rendering:** Every route in `app/` is a React Server Component that renders static HTML with zero client-side state, hooks, or data fetching.
4. **Navigation:** Shared `Navbar` (`app/components/Navbar.tsx`) provides top-level links; `app/dashboard/layout.tsx` wraps `/dashboard/*` with an additional sidebar.
5. **Integrations & Storage:** None are active. `@supabase/supabase-js` is installed in `node_modules` only.

---

## 16. Business Context Comparison & Gap Analysis

### A. Confirmed Business Requirements vs. Existing Implementation

| Confirmed Business Fact | Existing Implementation | Gap | Priority | Recommended Action |
|---|---|---|---|---|
| **Initial Products:** Murunga (100g, LKR 800), Karapincha (100g, LKR 1,100), Polpala (100g, LKR 550) | Placeholder items (Pineapple, Jackfruit, Mango, Moringa, Cinnamon, Pepper) | Catalog & prices do not match real products | **P0** | Replace catalog data with a central `products` data source for the 3 real SKUs + real photos |
| **Initial Stock:** ~10 packs each | No stock display or limits | Users could order >10 packs | **P1** | Display pack weight & stock availability (or cap quantity selector at available stock) |
| **WhatsApp Ordering** (Owner handles orders via WhatsApp) | Static `"Complete via WhatsApp"` button on `/cart` | No `wa.me/94763559619` link, no message formatting, no cart state | **P0** | Implement client cart context (`localStorage`) + customer details form (name, phone, address, COD) + formatted `wa.me` URL |
| **Courier Delivery & Cash on Delivery (COD)** | Mentions `"Calculated at Checkout"` and `"provide payment links"` | No COD option or courier info | **P0** | Update copy to clearly state Cash on Delivery & Islandwide Courier Delivery |
| **TikTok → Website Mobile Flow** | Desktop-only nav (`hidden md:flex`), dead bag icon | Mobile users cannot navigate or open cart | **P0** | Add mobile nav drawer, link bag icon to `/cart`, add sticky mobile CTA |
| **Domain:** `shop.harshakarunarathna.com` | No canonical/OG metadata, sitemap, or robots.txt | Poor social sharing & SEO | **P1** | Add `metadataBase`, Open Graph tags, `sitemap.ts`, `robots.ts` |
| **Unused Auth/Dashboard/Rewards** | Unprotected `/dashboard/*`, `/rewards`, `/login`, `/signup` with fake data | Misleading/broken user flows | **P1** | Hide or disable non-MVP member/rewards routes until Supabase Auth & DB are wired |
| **Code & Build Hygiene** | 15 ESLint errors, broken Tailwind v4 `@theme` surface tokens, scratch root files | Fails CI/lint; background tokens don't render | **P0** | Register all surface/variant CSS variables in `@theme inline`, fix ESLint errors, remove scratch files |

---

## 17. Final Project Health Scorecard (1–5 Scale)

| Dimension | Score | Evidence & Explanation |
|---|---|---|
| **Architecture** | **2 / 5** | Clean Next.js App Router folder layout, but zero separation of data/state/logic; `@supabase/supabase-js` is unused. |
| **Code Organization** | **2 / 5** | Components are duplicated/inlined inside `page.tsx` files; scratch files (`output.txt`, `dns_output*.txt`) sit in root. |
| **UI Consistency** | **3 / 5** | Cohesive typography and color palette in `globals.css`, but footers differ per page and `@theme inline` omits surface tokens. |
| **UX Quality** | **1 / 5** | Mobile navigation is missing, cart icon is unclickable, and all buttons/forms are non-functional. |
| **Functionality** | **1 / 5** | Purely static UI mockup; 0% of e-commerce, cart, WhatsApp, or auth flows work. |
| **Maintainability** | **2 / 5** | TypeScript strict mode is enabled, but ESLint fails with 18 issues and `tsc` fails on ancestor `node_modules`. |
| **Security** | **2 / 5** | No leaked secrets, but `/dashboard` is unauthenticated and forms lack validation. |
| **Performance** | **N/A** | `npm run build` failed in offline sandbox; bundle size and runtime metrics could not be measured (note: 855 KB `hero.png` needs optimization). |
| **Accessibility** | **2 / 5** | Missing `aria-label` on icon buttons, missing `htmlFor`/`id` on form labels, and `<div>` used for toggle switches. |
| **SEO** | **1 / 5** | Only global title/description in `app/layout.tsx`; no OG tags, sitemap, robots.txt, or structured data. |
| **Testing** | **1 / 5** | Zero automated tests; `npm run lint` and `tsc --noEmit` both fail. |
| **Production Readiness** | **1 / 5** | Not launch-ready for `shop.harshakarunarathna.com`; requires P0 fixes for catalog, cart, WhatsApp checkout, and mobile nav. |

---

## 18. Unverified Assumptions & Missing Information

- **Live Browser Rendering:** Dev server and browser inspection were not run; visual layout, contrast, and mobile overflow are inferred from TSX/CSS source code.
- **Production Build & Bundle Size:** `npm run build` failed due to offline sandbox restrictions blocking `fonts.googleapis.com`; bundle sizes are unknown.
- **Supabase Project & Schema:** No `.env*` files exist locally; it is unknown whether a remote Supabase project has already been provisioned.
- **Courier Fee Structure:** Business context confirms courier delivery and COD are available, but exact delivery rates (flat rate vs. weight-based vs. free threshold) are not yet specified.
- **WhatsApp Business Number Confirmation:** Source code lists `076 355 9619` (`app/page.tsx:144`, `app/contact/page.tsx:21`); confirm this is the active owner WhatsApp number for order intake.

---

## 19. Important Files Reference Index

- [package.json](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/package.json) — Dependencies (`next`, `react`, `@supabase/supabase-js`) and npm scripts
- [app/layout.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/layout.tsx) — Root layout, Google Fonts, global metadata
- [app/globals.css](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/globals.css) — CSS design tokens, custom utility classes, Tailwind v4 `@theme inline`
- [app/components/Navbar.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/components/Navbar.tsx) — Shared navigation bar (missing mobile menu & cart link)
- [app/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/page.tsx) — Landing page (`/`)
- [app/shop/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/shop/page.tsx) — Product catalog UI (`/shop`)
- [app/cart/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/cart/page.tsx) — Basket & WhatsApp CTA mockup (`/cart`)
- [app/story/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/story/page.tsx) — Brand story page (`/story`)
- [app/wholesale/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/wholesale/page.tsx) — Wholesale inquiry page (`/wholesale`)
- [app/rewards/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/rewards/page.tsx) — Rewards mockup (`/rewards`)
- [app/contact/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/contact/page.tsx) — Contact page & form (`/contact`)
- [app/login/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/login/page.tsx) — Login UI (`/login`)
- [app/signup/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/signup/page.tsx) — Signup UI (`/signup`)
- [app/dashboard/layout.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/dashboard/layout.tsx) — Dashboard shell (`/dashboard/*`)
- [app/dashboard/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/dashboard/page.tsx) — Dashboard overview (`/dashboard`)
- [app/dashboard/orders/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/dashboard/orders/page.tsx) — Orders archive (`/dashboard/orders`)
- [app/dashboard/settings/page.tsx](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/app/dashboard/settings/page.tsx) — Account settings (`/dashboard/settings`)
- [tsconfig.json](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/tsconfig.json) — TypeScript compiler options
- [eslint.config.mjs](file:///c:/Users/94750/Documents/projects/Dry-bloom-foods/eslint.config.mjs) — ESLint configuration
