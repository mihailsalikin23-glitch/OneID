# OneID

**Your Digital World. One Place.**

OneID is a Digital Identity Operating System for Telegram — a single Mini App
where a person manages VPN, passwords, secure storage, virtual numbers and
emails, an authenticator, isolated browser profiles, cloud storage, and a
marketplace to extend it all.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS (design tokens in `tailwind.config.ts`)
- Framer Motion for all animation
- React Router for navigation
- Zustand for client state
- TanStack Query for async data (wired in, ready for a real API)
- Telegram Mini Apps SDK (`@twa-dev` script + a thin wrapper in `src/services/telegram.ts`)

## Getting started

```bash
npm install
npm run dev
```

The app runs identically inside and outside Telegram — `src/services/telegram.ts`
no-ops every call when `window.Telegram` isn't present, so local development
in a normal browser just works.

To test inside Telegram, deploy the built app (`npm run build`, then host
`dist/` on any static host with HTTPS) and register the URL with
[@BotFather](https://t.me/BotFather) as your Mini App's web app URL.

## Project structure

```
src/
  components/
    ui/          # design system primitives — Button, Card, Modal, Toast, etc.
    layout/       # AnimatedBackground, Header, BottomNav, AppLayout, PageHeader
    dashboard/    # StatusRing, QuickActions, ModuleGrid, RecentActivity, Recommendations
  pages/          # Dashboard, Security, Marketplace, Vault, Profile
  hooks/          # useTelegram
  store/          # useAppStore (zustand)
  services/       # telegram.ts — all window.Telegram access lives here
  types/          # shared domain types
  styles/         # globals.css — base layer, .glass utilities, reduced-motion support
  utils/          # cn.ts — Tailwind class merging
```

## Design system

Every visual primitive is a real, documented component — not a one-off div.
Reach for these instead of hand-rolling styles:

`Button` · `Card` · `Badge` · `Tag` · `Switch` · `Input` · `Avatar` ·
`Skeleton` · `Loading` · `Modal` · `Toast` (`ToastContainer` + `useAppStore().pushToast`) ·
`Tooltip` · `Dropdown`

All colors, radii, shadows and animation timings are defined once in
`tailwind.config.ts` and consumed via Tailwind classes — there are no
hardcoded hex values in components.

## What's built vs. what's next

This delivers the full frontend product: design system, animated background,
navigation, and five fully realized screens (Dashboard, Security,
Marketplace, Vault, Profile) with realistic sample data and interaction
states (loading, empty, toggle, toast).

Not included, and the natural next slice of work:

- A real backend (auth, password/vault encryption, VPN provisioning,
  payments) — every screen is wired to local sample data so the UI can be
  connected to real endpoints without any component changes.
- Telegram payment flow (`Telegram.WebApp.openInvoice`) for the Marketplace
  "Get" buttons.
- Persisted state (the zustand store is in-memory only).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check and build for production
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint
