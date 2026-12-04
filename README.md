# KOVA — Capsule 01

Architectural streetwear storefront and interactive 3D runway built with **plain HTML, CSS, and vanilla JavaScript Web Components** (zero frameworks, zero build step).

## Highlights

- **Dual 3D Interactive Runway (`Men 06` / `Women 06`)**: Critically-damped 3D ring carousel on desktop, smooth classic queue on mobile, FLIP pin lightbox with anatomically aligned Top → Bottoms → Footwear pins, and live 10% full-look bundle math.
- **18-Piece Curated Archive (`All 18 · Women 6 · Men 6 · Unisex 6`)**: Uniqlo-style sticky department navigation synchronized with the 3D Runway, gliding underline filter bar, dynamic category filtering (`Tops & Knitwear`, `Bottoms`, `Footwear`), search, sort, inline `Quick add +`, and subtle bidirectional scroll-reveal.
- **Editorial Modals & Slide-Over Styling Bag**:
  - Full-height slide-over cart drawer with symmetrical open/close animations, quantity steppers, `₱15,000+` free express shipping bar, `KOVA10` promo code, automatic 10% 3-piece bundle savings, optional single-piece pairing, and `.txt` shortlist export.
  - Fixed-height split-screen Product Detail modal with click-to-zoom loupe, Studio + Men/Women runway view switcher, dual Men/Women Size Guides (`EU 36–46`, Women `24–32`, Men `28–36`, `XS–XL`), and single-open detail accordions.
  - Widescreen `Men 06` / `Women 06` Lookbook Contact Sheet and 3-step preview checkout.
- **Light & Gallery Dark Mode**: Persisted in `localStorage` with zero-FOUC bootstrap and uniform `#f1f0ea` studio plinth backgrounds across all 18 product photos.
- **Philippine Peso (`₱` / `PHP`) Pricing**: Localized formatting via `Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })`.

## Project Structure

```text
kova-runway/
├── index.html          # Semantic storefront, <runway-section>, modals & cart drawer
├── styles.css          # Design tokens, Light/Dark themes, responsive Hero & animations
├── runway.js           # 18-piece catalog, StylingBag, ShopCatalog & RunwaySection Web Component
└── assets/             # KOVA wordmark, favicon, campaign photography, 18 studio pieces & 6 Women's runway cutouts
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
