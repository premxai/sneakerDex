# 👟 SneakerDex

> A Pokédex-style mobile app for sneaker collectors. Scan or search any sneaker, get an AI-powered digital card with rarity tier, market value, and key facts — then build your collection.

---

## Screenshots

| Collection | Sneaker Dex | Card Detail |
|-----------|-------------|-------------|
| Dashboard with total worth | Camera scan + AI identify | Legendary / Vintage / Common cards |

---

## Features

- **Digital Sneaker Cards** — 3 rarity tiers with unique visual designs
  - 👑 **LEGENDARY** — Gold foil gradient + animated holographic shimmer (collabs, $500+ value)
  - 🏺 **VINTAGE** — Sepia aged-paper aesthetic (pre-2000, OG colorways)
  - ✦ **COMMON** — Clean dark gradient (general releases)
- **My Collection** — Animated grid of all your cards, total worth, rarity filter
- **Sneaker Dex** — Point camera at any sneaker → Claude AI identifies it instantly
- **Search by Name** — Type a sneaker name, get its card and pricing
- **Wishlist** — Save desired sneakers, one-tap to mark as owned
- **Profile** — Collection stats and total worth
- **Supabase Auth** — Email/password sign up and login

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Expo SDK 55 + React Native 0.83 |
| Language | TypeScript |
| Routing | Expo Router (file-based) |
| Styling | NativeWind v4 + Tailwind CSS v3 |
| Backend | Supabase (Auth + Postgres + Storage) |
| AI Vision | Claude `claude-sonnet-4-6` via Supabase Edge Function |
| Sneaker Data | SneakerDB API |
| Animations | React Native Reanimated v4 |
| Lists | @shopify/flash-list |
| Camera | expo-camera + expo-image-picker |

---

## Project Structure

```
sneakerdex/
├── app/
│   ├── _layout.tsx              # Root layout + auth guard
│   ├── (auth)/
│   │   ├── login.tsx            # Sign in screen
│   │   └── register.tsx         # Sign up screen
│   ├── (tabs)/
│   │   ├── index.tsx            # My Collection dashboard
│   │   ├── dex.tsx              # Sneaker Dex (camera + search)
│   │   ├── wishlist.tsx         # Wishlist
│   │   └── profile.tsx          # Profile + stats
│   └── sneaker/[id].tsx         # Sneaker detail modal
├── src/
│   ├── components/
│   │   ├── cards/               # SneakerCard, LegendaryCard, VintageCard, CommonCard
│   │   ├── collection/          # CollectionGrid, FilterBar, WorthBadge
│   │   ├── dex/                 # CameraCapture, SearchBar
│   │   └── ui/                  # RarityBadge, PriceTag, EmptyState, ErrorBoundary
│   ├── hooks/
│   │   ├── useAuth.ts           # Supabase auth state
│   │   ├── useCollection.ts     # Collection CRUD
│   │   ├── useWishlist.ts       # Wishlist CRUD
│   │   └── useIdentify.ts       # Claude Vision + SneakerDB orchestration
│   ├── lib/
│   │   ├── supabase.ts          # Supabase client
│   │   ├── claude.ts            # Claude Vision API caller
│   │   ├── sneakerdb.ts         # SneakerDB API client
│   │   └── rarity.ts            # Rarity determination algorithm
│   ├── types/sneaker.ts         # TypeScript types
│   ├── constants/rarityConfig.ts
│   └── utils/
│       ├── formatCurrency.ts
│       └── imageUtils.ts        # Image compress before API call
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql   # Full DB schema + RLS policies
│   └── functions/
│       └── identify-sneaker/
│           └── index.ts         # Claude Vision Edge Function (Deno)
├── app.json                     # Expo config (bundle IDs, permissions)
├── eas.json                     # EAS Build + Submit config
├── tailwind.config.js
├── babel.config.js
└── metro.config.js
```

---

## Setup Guide

### 1. Clone & Install

```bash
git clone https://github.com/premxai/sneakerDex.git
cd sneakerDex/sneakerdex
npm install
```

### 2. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) → New Project
2. Open **SQL Editor** and run the full migration:
   ```
   supabase/migrations/001_initial_schema.sql
   ```
3. Copy your **Project URL** and **anon public key** from:
   `Settings → API`

### 3. Configure Environment Variables

Create a `.env` file in the `sneakerdex/` folder:

```bash
EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

> `.env` is gitignored — never commit it.

### 4. Set Up Claude Vision (AI Identification)

The sneaker identification runs as a **Supabase Edge Function** to keep your API key secure.

**a) Install Supabase CLI:**
```bash
npm install -g supabase
```

**b) Link your project:**
```bash
supabase login
supabase link --project-ref your-project-ref
```

**c) Add your Anthropic API key as a secret:**
```bash
supabase secrets set ANTHROPIC_API_KEY=sk-ant-your-key-here
```
Or via Supabase Dashboard → `Settings → Edge Functions → Secrets`

**d) Deploy the edge function:**
```bash
supabase functions deploy identify-sneaker
```

### 5. Run the App

```bash
# Start dev server
npm start

# Scan QR with Expo Go app (limited — no camera native module)
# OR build a dev client (recommended):
npx expo run:android
npx expo run:ios   # macOS only
```

---

## Building for App Store & Play Store

### Prerequisites

| Store | Requirement |
|-------|------------|
| App Store (iOS) | Apple Developer Account — $99/year at [developer.apple.com](https://developer.apple.com) |
| Play Store (Android) | Google Play Console — $25 one-time at [play.google.com/console](https://play.google.com/console) |

```bash
# Install EAS CLI
npm install -g eas-cli
eas login

# Add env secrets for cloud builds
eas secret:create --scope project --name EXPO_PUBLIC_SUPABASE_URL --value "https://xxxx.supabase.co"
eas secret:create --scope project --name EXPO_PUBLIC_SUPABASE_ANON_KEY --value "your-anon-key"
```

### Build

```bash
# Build both platforms (runs in EAS cloud, no Mac needed for Android)
eas build --platform all --profile production

# iOS only
eas build --platform ios --profile production

# Android only
eas build --platform android --profile production
```

### Submit to Stores

```bash
# Submit to App Store Connect
eas submit --platform ios

# Submit to Google Play
eas submit --platform android
```

After submission:
- **App Store**: Go to [appstoreconnect.apple.com](https://appstoreconnect.apple.com) → fill description, screenshots, privacy policy → Submit for Review (1–3 days)
- **Play Store**: Go to Play Console → Production → fill store listing → Roll out (3–7 days for first release)

### Required before submission

- [ ] App icon (already in `assets/icon.png` — replace with your design)
- [ ] Splash screen (already in `assets/splash-icon.png` — replace with your design)
- [ ] Screenshots — at least 3, taken on iPhone 6.7" + one Android device
- [ ] Privacy policy URL — generate free at [privacypolicygenerator.info](https://privacypolicygenerator.info)
- [ ] Short description (80 chars) and full description for both stores

---

## Rarity System

| Tier | Criteria | Card Design |
|------|----------|-------------|
| 👑 LEGENDARY | Market value > $500, OR known collab (Travis Scott, Off-White, Sacai, etc.), OR limited/numbered edition | Gold foil gradient + holographic shimmer animation |
| 🏺 VINTAGE | Released ≤ 1999, OR "OG" / "Retro" / "Original" in name | Sepia aged-paper texture, corner ornaments, year stamp |
| ✦ COMMON | All other general releases | Clean dark blue gradient |

### Known Legendary Collabs
Travis Scott, Off-White, Fragment, Sacai, Union, KAWS, Supreme, Cactus Jack, Dior, CDG, Fear of God, Acronym, A-Cold-Wall, Virgil Abloh, Ben & Jerry's, Concepts, Atmos, Patta, Bodega, Pharrell, Kanye, Drake, J Balvin, Eminem, Grateful Dead, Doernbecher, and more.

---

## Database Schema

```sql
sneakers         -- Collection + wishlist (is_wishlist flag)
profiles         -- User profiles (auto-created on signup)
collection_snapshots  -- Daily worth snapshots for charting
```

All tables have **Row Level Security** — users can only access their own data.

---

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `EXPO_PUBLIC_SUPABASE_URL` | ✅ | Your Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | ✅ | Supabase anon/public key |
| `ANTHROPIC_API_KEY` | ✅ | Set in Supabase secrets only — never in the app |

---

## License

MIT
