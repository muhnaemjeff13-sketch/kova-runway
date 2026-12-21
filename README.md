# KOVA — Capsule 01

Architectural streetwear storefront, interactive 3D runway, and dedicated 5-angle Product Detail Page built with **plain HTML5, CSS3, and vanilla JavaScript Web Components** (zero frameworks, zero build step).

## Highlights

- **Editorial Hero ("Form in Motion.")**: Asymmetric architectural split hero with vertically centered typography, a mid-stride studio campaign visual, and a shoppable **"Worn in this frame"** strip linking directly to featured pieces.
- **Dual 3D Interactive Runway (`Men 07` / `Women 07`)**: Critically-damped 3D ring carousel on desktop and touch-friendly queue on mobile with live look titles (`01 · The City Edit` / `01 · Studio Minimal`), FLIP lightbox inspection with anatomically aligned Top → Bottoms → Footwear pins, a unified 3-piece **"Add full look"** bundle size picker with automatic 10% savings, and full playback controls (`Prev / Next / Play / Pause`).
- **23-Piece Flagship Archive (`Shop All`)**:
  - Uniform 4-column desktop grid (`3-col` tablet, `2-col` mobile) showing 12 curated pieces by default with a one-click **`View all 23 pieces →`** toggle.
  - Synchronized department tabs (`All 23`, `Women`, `Men`, `Unisex`), category & sort filters, live search with one-click reset, clickable colorway swatch dots, feathered seamless footwear studio plinths, and zero-shift bottom photo-overlay **Quick Add**.
- **Dedicated Product Detail Page (`product.html`)**:
  - 5-angle editorial gallery with desktop hover/click zoom loupe, seamless Studio Flatlay / Profile plinths, and mobile `Stage → Thumbnails → Runway Note` hierarchy.
  - Credible architectural Buy Box with model fit context (`Model is 183cm wearing L`), colorway switcher, dynamically filtered **Size Guide** (`S–XL` / `XS–XL` / `EU 36–46` matched to each piece's actual inventory), **Fabric & Care / Size & Fit / Shipping & Returns** tabs, and **"You May Also Like"** recommendations.
- **Slide-Over Styling Bag & Saved Wishlist**:
  - Full-height slide-over **Styling Bag** with quantity steppers, `₱2,500+` free express shipping progress bar, `KOVA10` promo code, automatic 10% 3-piece look bundle math, `.txt` shortlist export, and 3-step preview checkout.
  - Persistent **Saved Pieces** drawer (`localStorage`) synced across `index.html` and `product.html` with Pulse Heart overlays.
- **Brand Story, FAQ & Flagship Footer**:
  - Streamlined `#about` atelier narrative (`"Quiet proportion. Built to last."`), expandable FAQ, full-bleed closing campaign banner, and a 4-column flagship footer with **Capsule Dispatch** email signup (`KOVA10` instant welcome confirmation).
- **Light & Gallery Dark Mode + Architectural Polish**:
  - Zero-FOUC theme persistence in `localStorage` (`#ffffff` limestone Light / `#0e0e0e` obsidian Dark), sharp `0px–2px` architectural geometry, `6px` flush custom scrollbars, `≥44×44px` mobile touch targets, and Philippine Peso (`₱` / `PHP`) formatting via `Intl.NumberFormat('en-PH')`.

## Project Structure

```text
kova-runway/
├── index.html          # Main storefront: Hero, <runway-section>, Shop All, About, FAQ, Closing & Footer
├── product.html        # Dedicated 5-angle Product Detail Page (PDP)
├── styles.css          # Design tokens, Light/Dark themes, 6px architectural scrollbars, responsive layout & modals
├── pdp.css             # PDP gallery, Buy Box, tabs, Size Guide modal, Saved drawer & Pulse Heart styles
├── kova-core.js        # Shared 23-piece catalog, colorway/fit metadata, StylingBag, SavedList & Size Guide helpers
├── runway.js           # 3D Ring Runway Web Component, FLIP lightbox, ShopCatalog, Bundle Picker & Footer Dispatch
├── pdp.js              # PDP gallery controller, colorway/size state, loupe zoom, tabs & related pieces
└── assets/             # KOVA wordmark, favicon, campaign photography, studio pieces & Men/Women runway cutouts
```

## Run Locally

Because KOVA uses zero build tools, serve the folder with any static HTTP server:

```cmd
cd kova-runway
npx serve .
```

Or with Python:

```cmd
python -m http.server 4173
```

Then open `http://localhost:4173` in your browser.
