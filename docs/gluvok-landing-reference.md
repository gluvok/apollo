# Gluvok Landing Reference (Content & Design Tokens Only)

> Source repository: `/Users/d/Documents/repos/gluvok_landing` (Mesto — Unmanned Weighbridge Automation)
> Snapshot date: `2026-12-27`
> Scope: Active landing page **text, copy, structured data, animation labels, and design-token summary only** (no TSX, SVG, or CSS code dumps). The **Transit Evidence (4)** subsection and evidence photos are intentionally omitted.

## Table of Contents

1. [Overview & Page Flow](#1-overview--page-flow)
2. [Header & Navigation](#2-header--navigation)
3. [Hero & Weighbridge Animation Copy](#3-hero--weighbridge-animation-copy)
4. [Before / After](#4-before--after)
5. [Audit Proof (Slip #3)](#5-audit-proof-slip-3)
6. [Get Started (Deployment Steps)](#6-get-started-deployment-steps)
7. [Features](#7-features)
8. [Contact CTA](#8-contact-cta)
9. [FAQ](#9-faq)
10. [Footer](#10-footer)
11. [Design Tokens & Visual System Summary](#11-design-tokens--visual-system-summary)
12. [Assets, Skipped Items & Apollo Notes](#12-assets-skipped-items--apollo-notes)

---

## 1. Overview & Page Flow

```mermaid
flowchart TD
  Header["Header (Nav + Talk to Sales / Book a Demo)"] --> Hero["Hero + Animated Weighbridge Story"]
  Hero --> D1["BrushDivider"]
  D1 --> BA["Before / After Comparison"]
  BA --> Proof["Audit Proof (Slip #3 + Blank PDF)"]
  Proof --> D2["BrushDivider"]
  D2 --> Steps["Get Started (3 Steps, 4 Hours)"]
  Steps --> Features["Features (3 Cards)"]
  Features --> D3["BrushDivider"]
  D3 --> CTA["Contact CTA (Email Form)"]
  CTA --> FAQ["FAQ (6 Items)"]
  FAQ --> Footer["Footer (3 Columns + Copyright)"]
```

### Site Metadata & Accessibility (`src/app/layout.tsx`)

| Field | Value |
| --- | --- |
| HTML `lang` | `en` |
| `<title>` | `MESTO \| Intelligent Automated Weighbridge Systems` |
| `<meta name="description">` | `Industrial edge automation, synchronized dual-angle ANPR, and cloud telemetry for modern unmanned weighbridges. Built with mathematical restraint and sub-second edge arbitration.` |
| `<meta name="theme-color">` | `#ECE9E0` |
| Skip link text | `Skip to main content` (targets `#main-content`) |

---

## 2. Header & Navigation

Source: `src/components/landing/Header.tsx`, `src/components/brand/MestoLogo.tsx`

- **Brand logo mark:** `/mesto-logo.png` + wordmark `MESTO`
- **Brand link:** `#top` (`aria-label`: `Mesto home`)
- **Primary navigation (`aria-label`: `Primary`):**
  - `How it works` → `#how-it-works`
  - `Audit proof` → `#proof`
  - `Features` → `#features`
  - `FAQ` → `#faq`
- **Header CTAs:**
  - Secondary (`hidden` below `sm`): `Talk to Sales` → `#contact`
  - Primary: `Book a Demo` → `#contact`
- **Mobile menu:**
  - Toggle button `aria-label`: `Open menu` / `Close menu`
  - Nav `aria-label`: `Mobile` (repeats the 4 primary navigation links)

---

## 3. Hero & Weighbridge Animation Copy

Source: `src/components/landing/sections.tsx`, `src/components/hero/WeighbridgeAnimation.tsx`, `src/components/hero/Truck.tsx`

### Hero Copy (`#top`, `aria-label`: `Introduction`)

- **Headline (`h1`):**
  - Line 1: `Every weighment.`
  - Line 2: `Verified at the edge.`
  - *(Motion: word-by-word ink-in stagger on load, `0.08s` per word.)*
- **Subtitle:**
  > Mesto runs your weighbridge without an operator. Dual-angle ANPR reads the plate, load cells settle in under a second, and every slip lands in your ERP with photo proof.
- **Primary CTA:** `Book a Demo` → `#contact`
- **Secondary CTA:** `See How It Works` → `#how-it-works`
- **Trust footnote:** `Retrofits existing load cells in 4 hours`

### Weighbridge Animation Copy & Storyboard (`27.2s` loop, `1.2s` repeat delay)

- **SVG `aria-label`:**
  > Animated weighbridge: an empty truck drives on from the left and its tare weight is recorded, leaves to be loaded, returns loaded from the right for its gross weight, and the net weight is calculated before it drives off.
- **Top-left status pills (hidden on small screens):**
  - `DUAL CAMERAS // FRONT & REAR`
  - `60 FPS LIVE`
- **Top-right perimeter safety pill (hidden on small screens):**
  - Scanning / clear: `PERIMETER CLEAR · 0 HUMANS`
  - Human detected: `PERIMETER ALERT: HUMAN DETECTED`
- **Overlay card — Official System Export Slip:**
  - Header: `MESTO` | badge `OFFICIAL SYSTEM EXPORT` | `Record #89` | sync badge `Synced to Cloud ✓`
  - Fields:
    - `Vehicle`: progressive reveal `Scanning…` → `DL1L` → `DL1LAV` → `DL1LAV0581`
    - `Gross`: `—` → `Pending` (after tare) → `6,750 kg`
    - `Tare`: `—` → `3,550 kg`
    - `Net Weight`: `—` → `3,200 kg`
  - Attachment strip: `Photos attached:` `(from every camera)` — 5 mini tiles:
    - `F` — Front Plate
    - `R` — Rear Plate
    - `D` — Driver Cab
    - `A` — Axle Scan
    - `M` — Manifest
- **Hardware & SVG overlay labels:**
  - Load cells: `LC-01`, `LC-02`, `LC-03`, `LC-04`, `LC-05`, `LC-06`
  - Edge hub: `RPi-4B HUB`, `TX/RX`
  - ANPR reticle pill: `DL1LAV0581`
  - Safety inspector alert badges: `HUMAN DETECTED • HOLD`, `ZONE #01 · CONFIDENCE 99.2%`, `ZONE CLEAR • 0 HUMANS ✓`
- **Off-screen loading badge:** `Loading at bay` + (on `sm+`) ` · returning for gross weight`
- **Playback control `aria-label`:** `Pause animation` / `Play animation`

| Beat | Time | What happens |
| --- | --- | --- |
| 1. Empty arrival | `0 – 3.0s` | Empty truck enters from left, triggers load cells, brakes, entry light turns red. |
| 2. Tare weight | `3.0 – 7.6s` | Front laser sweeps, dual shutter flash, plate revealed, Tare counts to `3,550 kg`, Gross shows `Pending`. |
| 3. Out to loading | `7.6 – 10.8s` | Empty truck exits right; `Loading at bay` badge appears; truck flips and gains cargo off-screen. |
| 4. Loaded return & safety | `10.8 – 17.2s` | Loaded truck returns nose-first from right; human detected (`HOLD`), moves clear (`ZONE CLEAR`). |
| 5. Gross & net weight | `17.2 – 23.2s` | Shutter flash + thumbnails fly to hub; Gross counts to `6,750 kg`, Net to `3,200 kg`; photo strip appears. |
| 6. Sync & exit | `23.2 – 27.2s` | `Synced to Cloud ✓` sweep; loaded truck exits left; lane resets for next loop. |

*(Reduced motion: renders static final state with loaded truck on deck, plate `DL1LAV0581`, Tare `3,550 kg`, Gross `6,750 kg`, Net `3,200 kg`, exit signal green.)*

---

## 4. Before / After

Source: `src/components/landing/sections.tsx` (`#how-it-works`, `aria-label`: `Manual versus Mesto`)

- **Heading:** `No operator at the window. No arguments about the weight.`
- **Subtitle:** `Manual weighbridges leak money in typos, waiting trucks and missing paperwork. Mesto takes the human step out of the loop.`

| Column | Badge | Item title | Item subtitle |
| --- | --- | --- | --- |
| Manual weighbridge | `TODAY` | `Operator types the plate by hand` | `Typos and swapped trucks` |
| Manual weighbridge | `TODAY` | `3–5 minutes per weighment` | `Queues back up at the gate` |
| Manual weighbridge | `TODAY` | `Paper slip, rubber stamp` | `No proof of what was on the deck` |
| Manual weighbridge | `TODAY` | `Re-keyed into ERP at day end` | `Numbers drift, disputes follow` |
| With Mesto | `AUTOMATED` | `ANPR reads front and rear plates` | `Matched to the PO automatically` |
| With Mesto | `AUTOMATED` | `About 10 seconds per truck` | `Boom barrier opens on a stable reading` |
| With Mesto | `AUTOMATED` | `Slip with every camera photo attached` | `As many cameras and angles as your site runs` |
| With Mesto | `AUTOMATED` | `Pushed to ERP instantly` | `Signed with a SHA-256 hash` |

---

## 5. Audit Proof (Slip #3)

Source: `src/components/landing/sections.tsx` (`#proof`, `aria-label`: `Audit proof`), `src/components/audit/AuditSlipViewer.tsx`

- **Heading:** `Every kilogram backed by photo proof`
- **Subtitle:** `Open a real weighment. Flip through the synced camera frames, check axle placement and verify the ledger hash.`
- **Toolbar button:** `Download Official PDF`
  - Links to `/official-weighment-slip.pdf` (`download="Official-Weighment-Slip-DL1LAV0581.pdf"`)
  - *Note: `public/official-weighment-slip.pdf` in this repo is currently a blank 1-page placeholder PDF to replace later.*

### Receipt Card Copy

- **Company header:** `Mesto Automations`
- **Factory subtitle:** `Meow Meow factory name` *(placeholder — replace before shipping)*
- **Slip meta:**
  - Title: `Slip #3`
  - Badges: `Automatic`, `Void` *(placeholder status — verify/replace before shipping)*
  - Timestamp: `Recorded: Nov 26, 2026, 10:05 PM`
- **Row 1 — Vehicle & Timestamps:**
  - `Vehicle No.`: `DL1LAV0581` (`Entries #5 → #6`)
  - `Scale In`: `Nov 26, 2026, 9:25 PM` (`#3 East Gate Outbound`)
  - `Scale Out`: `Nov 26, 2026, 10:10 PM` (`#4 Terminal 1 Bulk Scale`)
- **Row 2 — Weights:**
  - `Gross Weight`: `6,750 kg` (`Total platform weight`)
  - `Tare Weight`: `3,550 kg` (`Unladen weight`)
  - `Net Weight (Gross - Tare)` *(parenthetical hidden on mobile)*: `3,200 kg` (`Certified net payload`)
- **Footer bar:** `Official Weighment Slip • Mesto Automations` | `Page 1 of 1`

> **Removed per your request:** The **Transit Evidence (4)** photo grid subsection, all 4 evidence photo titles/descriptions, the lightbox modal copy, and `evidence-1..4-*.jpg` are excluded from this document and were not copied into `public/`.
>
> **Copy consistency note:** If you keep the Transit Evidence section out of the new landing page, consider also revising the camera/photo-proof phrasing in the Hero subtitle, Audit Proof heading/subtitle, Before/After item 3, and FAQ item 5.

---

## 6. Get Started (Deployment Steps)

Source: `src/components/landing/sections.tsx` (`aria-label`: `Deployment steps`)

- **Heading:** `Live on your weighbridge in 4 hours`
- **Subtitle:** `A non-intrusive retrofit. Your existing platform, load cells and indicator stay in place.`

| Step | Kanji mark (gloss) | Title | Description | Card visual labels / data |
| --- | --- | --- | --- | --- |
| 1 | `一` (`Step 1`) | `We survey and fit the hardware` | `Two ANPR cameras, a DIN-rail edge gateway and a boom barrier, wired to your current indicator.` | 3 icon circles: camera, CPU, truck |
| 2 | `二` (`Step 2`) | `Calibrate and connect your ERP` | `Legal-for-trade calibration, then we map slips to your POs, vendors and materials.` | 6 badges: `Plate read` (green), `Load stable` (blue), `Photos` (amber), `Hash signed` (purple), `ERP synced` (cyan), `Fraud flag` (red) |
| 3 | `三` (`Step 3`) | `Trucks weigh themselves` | `Drivers roll on, the barrier lifts on a stable reading and the slip prints itself.` | Preview card `Slip #20481` (`SYNCED`): Gross `32,440 kg`, Tare `6,700 kg`, Net `25,740 kg` |

---

## 7. Features

Source: `src/components/landing/sections.tsx` (`#features`, `aria-label`: `Features`)

- **Heading:** `Built for how a yard actually runs`
- **Subtitle:** `Dust, rain, patchy internet and trucks that try their luck. Mesto is designed for all of it.`

| Title | Description | Mini-UI labels / data |
| --- | --- | --- |
| `Keeps weighing when the internet drops` | `The edge gateway stores 100,000+ slips offline and syncs the moment the link is back.` | `Link down` → `Caching locally` (red); `Slips queued` → `1,284` (amber); `Link restored` → `Synced` (green) |
| `Catches the usual tricks` | `Plate swaps, partial axles on the deck and re-weighs are flagged before the slip is issued.` | 5 camera tiles (4th highlighted red) + badge `AXLE OFF DECK · FRAME 4` |
| `See every site from one dashboard` | `Live throughput, idle time and calibration health across all your weighbridges.` | 10-bar spark chart heights: `38, 52, 44, 70, 62, 86, 74, 92, 68, 80` (bar 8 / `92` highlighted `#4A6741`) |

---

## 8. Contact CTA

Source: `src/components/landing/ContactCTA.tsx` (`#contact`, `aria-label`: `Book a Demo`)

- **Heading:** `Run your weighbridge without an operator. Start with a 4-hour pilot.`
- **Subtitle:** `Tell us where your site is. We'll come back within 24 hours with a pilot plan and calibration specs.`
- **Form:**
  - Hidden label (`sr-only`): `Work email`
  - Input placeholder: `you@company.com…` (`type="email"`, `required`, `autoComplete="email"`)
  - Submit button: `Book a Demo` (submitting: `Sending…`)
  - Success state (`role="status"`): `Request received` — `We'll be in touch at {email}.`
  - Reset button: `Send another request`
  - *Implementation note:* Source form currently simulates submission with a `600ms` timeout (`TODO: wire to a real endpoint (CRM / email)`).
- **Trust strip items:**
  - `✓ OIML R76 legal metrology`
  - `✓ No software licence fee`
  - `✓ 4-hour retrofit`

---

## 9. FAQ

Source: `src/components/landing/sections.tsx` (`#faq`, `aria-label`: `Frequently asked questions`)

- **Heading:** `Frequently asked questions`

1. **Q:** `Do we need to replace our existing weighbridge?`
   **A:** `No. Mesto retrofits your current platform, load cells and indicator. We add cameras, an edge gateway and a barrier, usually in about four hours, with the bridge back in service the same day.`
2. **Q:** `Which load cells and indicators are supported?`
   **A:** `All major manufacturers, including Avery, Mettler Toledo and Rice Lake. If your indicator has a serial or Ethernet output, we can read it.`
3. **Q:** `What happens if our internet goes down?`
   **A:** `Weighing carries on. The gateway caches more than 100,000 slips locally and syncs them in order once the connection returns.`
4. **Q:** `Which ERPs can Mesto push slips into?`
   **A:** `SAP S/4HANA, Oracle NetSuite and Microsoft Dynamics out of the box. Other systems connect through our REST API or a scheduled CSV export.`
5. **Q:** `How does Mesto stop weighment fraud?`
   **A:** `Every slip is tied to synced photos from every camera on the bridge, however many you install, plus the plate read from both ends of the truck. Axle position is checked against the deck, and each record is hashed so it can't be edited after the fact.`
6. **Q:** `Is there a software licence fee?`
   **A:** `No per-site software licence. Talk to us about the pilot and hardware pricing for your sites.`

---

## 10. Footer

Source: `src/components/landing/sections.tsx`

- **Brand lockup:** `/mesto-logo.png` + `MESTO`
- **Tagline:** `Unmanned weighbridge automation. Edge computing, dual ANPR and cloud telemetry for industrial sites.`
- **Link columns:**
  - **Product:** `How it works` (`#how-it-works`), `Audit proof` (`#proof`), `Features` (`#features`)
  - **Support:** `FAQ` (`#faq`)
  - **Company:** `Book a Demo` (`#contact`), `Talk to Sales` (`#contact`)
- **Bottom bar:**
  - Left: `© 2026 Mesto Automations. All rights reserved.`
  - Right: `Unmanned weighbridge systems`

---

## 11. Design Tokens & Visual System Summary

Synthesized from `src/app/tailwind-base.css`, `src/app/layout.tsx`, `src/components/landing/ui.tsx`, `DESIGN.md`, and `anthropic.design.md`.

### Active Washi / Matcha Palette

| Role | Token / Usage | Hex |
| --- | --- | --- |
| Page background (washi base) | `body`, `.washi`, `theme-color` | `#ECE9E0` |
| Primary card / canvas surface | `--color-canvas` | `#F5F3EC` |
| Inner card footer / subtle surface | Illustration panel, slip tiles | `#F0EDE5` |
| Card tray / secondary surface | `CardShell` (`70%` opacity), `--color-surface-secondary` | `#E4E0D5` / `#E5E2D8` |
| Secondary hover | `--color-surface-secondary-hover` | `#DEDAD0` |
| Warm surface | `--color-surface-warm` | `#D9D5CA` |
| Hairline borders | `--color-hairline` / dividers | `#CBC6B9` / `#DAD6CB` / `#DDD9CE` |
| Primary ink | `--color-ink` | `#1E1D1B` |
| Soft ink | `--color-ink-soft` | `#3A3834` |
| Nav / muted text | Nav links, `--color-text-muted` | `#4A4844` / `#5A5751` / `#6B6862` |
| Tertiary / helper text | `--color-text-tertiary`, `--color-text-secondary` | `#8A867E` / `#A9A49A` |
| Primary accent (matcha) | Primary CTAs, `SumiStroke`, checkmarks | `#4A6741` (hover `#3E5736`) |
| CTA banner tint (matcha wash) | `ContactCTA` background, selection | `#DCE1C8` / `#D6DCC0` |
| Inline danger / red | Before card icons, Void dot | `#d4515b` / `#B33A2B` |
| Status dot green (Scale In / Clear) | Receipt & animation LEDs | `#5E7F4A` |

### Badge Tones (`ui.tsx` — flat, no gradients)

| Tone | Border | Background | Text |
| --- | --- | --- | --- |
| `green` (matcha) | `#4A6741/25` | `#DCE1C8` | `#3E5736` |
| `blue` (ai) | `#2E4A62/20` | `#DADFE3` | `#2E4A62` |
| `amber` (kohaku) | `#9A6B1E/20` | `#EEE2C6` | `#86591A` |
| `red` (shu) | `#B33A2B/20` | `#F0D9D2` | `#9C3224` |
| `purple` (fuji) | `#6D5D86/20` | `#E2DDE6` | `#5D4F74` |
| `cyan` (asagi) | `#2F7676/20` | `#D6E3DF` | `#2A6766` |
| `gray` (nezumi) | `#1E1D1B/12` | `#E2DED3` | `#4A4844` |

### Underlying Reference Palette (`DESIGN.md` / `anthropic.design.md`)

- Core editorial inspiration: Slate ink `#141413` on ivory cream `#faf9f5`, secondary `#f0eee6`, warm `#e3dacc`, cloud medium `#b0aea5`, inverse full-bleed black `#000000`.
- Dormant accent swatches: clay `#d97757`, coral `#ebcece`, fig `#c46686`, deep `#c6613f`, cactus `#bcd1ca`, olive `#788c5d`, sky `#6a9bcc`, heather `#cbcadb`.
- Core principles: surface value stepping + 1px hairlines instead of heavy drop shadows; restrained monochrome chrome punctuated by matcha accent; generous vertical spacing.

### Typography

| Role | Font Family | Notes |
| --- | --- | --- |
| Sans / headings / body | `Manrope` (`next/font/google`, `--font-manrope`) | Replaces default sans; `display: "swap"` |
| Kanji accents (`一二三`) | `Shippori Mincho` (`next/font/google`, `--font-mincho`) | Weights `600`, `800`; `preload: false` |
| Mono (weights, record IDs, HUD) | `"JetBrains Mono", Menlo, Monaco, Consolas, ...` | Paired with `tabular-nums` (`.tabular-numbers`) |

### Layout, Radii & Surface Utilities

- **Containers:** Standard content `max-w-6xl`; hero & header wide `max-w-[1400px]`.
- **Section rhythm:** `py-12 md:py-20`, `scroll-mt-20` for anchored sections.
- **Border radii:** Badges/small chips `6px`; buttons/inputs `8px`; inner cards `10px`–`14px`; outer shells `18px`–`22px`.
- **Named CSS utilities (`src/app/tailwind-base.css`):**
  - `.washi` — fixed dual-layer SVG fractal-noise paper fiber texture over `#ECE9E0`.
  - `.seigaiha` — repeating matcha wave pattern (used with radial fade mask in `ContactCTA`).
  - `.architectural-dot-grid` / `.architectural-dot-grid-dark` — 24px radial dot grid overlay (used in Hero animation stage).
  - `.anthropic-card`, `.anthropic-card-warm`, `.anthropic-card-dark` — flat surface-step card presets.
  - `.tabular-numbers` — `font-variant-numeric: tabular-nums`.
  - `.tategaki` — vertical right-to-left upright Japanese text helper.
- **Custom SVG accent:** `BrushDivider` (`SumiStroke`) renders a matcha calligraphic `一` stroke with rough displacement and dry-brush masking as a pause between major sections.

---

## 12. Assets, Skipped Items & Apollo Notes

### Assets in `apollo/public/`

| File | Status | Format / Dimensions | Size | Reference |
| --- | --- | --- | --- | --- |
| `public/logo.png` | Replaced with high-res mark | PNG, `2048×2048` RGBA | ~1.3 MB | `Header`, `Footer`, `MestoLogo` |
| `public/official-weighment-slip.pdf` | Generated blank placeholder | PDF 1-page blank (A4) | `414` B | `Audit Proof` `"Download official PDF"` link (replace later) |

### Skipped / Removed Items (Not Copied / Not Extracted)

- **Removed slip raster images:** `public/official-weighment-slip.jpg` and `public/official-weighment-slip.png` (deleted per user request).
- **Evidence photos:** `public/evidence-1-in-cam1.jpg`, `public/evidence-2-in-cam2.jpg`, `public/evidence-3-out-cam1.jpg`, `public/evidence-4-out-cam2.jpg` (and the `Transit Evidence (4)` section/lightbox copy).
- **Original PDF:** `gluvok_landing/public/official-weighment-slip.pdf` (replaced with blank placeholder above).
- **Identical starter SVGs:** `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` (already byte-for-byte identical in `apollo/public/`).
- **App icon:** `src/app/icon.png` (`96×96`).
- **Build/CSS boilerplate:** `src/app/globals.css` (2,275-line compiled output), `scripts/build-css.js`, `package-lock.json`, `.agents/`, `.claude/`, `skills-lock.json`, `AGENTS.md`.
- **Unused/legacy components (filenames only):** `src/components/hero/HeroSection.tsx`, `src/components/hero/Navbar.tsx`, `src/components/hero/AnprScanner.tsx`, `src/components/hero/JanusCloud.tsx`, `src/components/hero/WeighmentTicket.tsx`, `src/components/hero/WeightIndicator.tsx`, `src/components/shaders/TelemetryShader.tsx`.

### Apollo Setup & Porting Notes

- **Installed packages:** Latest `gsap` and `@gsap/react` installed via `pnpm`.
- **Icons:** `lucide-react` was **not** installed — map icons to Apollo's existing `@hugeicons/react` + `@hugeicons/core-free-icons` (configured in `components.json`).
  - Active page icons used in `gluvok_landing`: `AlertTriangle`, `ArrowRight`, `Camera`, `Check`, `CheckCircle2`, `Clock`, `CloudUpload`, `Cpu`, `Download`, `Eye`, `FileCheck2`, `KeyRound`, `Loader2`, `Maximize2`, `Menu`, `Pause`, `Play`, `ScanLine`, `ShieldCheck`, `Truck`, `UserCheck`, `WifiOff`, `X`, `XCircle`, `Zap` (`Maximize2` is only needed if you later re-add lightbox expansion).
- **Directory & styling differences:** `gluvok_landing` uses `src/` (`@/*` → `./src/*`) and a manual CSS compile script; `apollo` uses repo-root `app/`, `components/`, `lib/` (`@/*` → `./*`) with `@tailwindcss/turbopack` already configured.
- **Next.js config parity:** `cacheComponents: true` and `partialPrefetching: true` are already enabled in `apollo/next.config.ts`.
