# KOVA Capsule 01 — Gemini Nano Banana 3 PDP Asset Workflow

This workbook tracks the exact **pose-locked multi-colorway** prompts and folder structure used for KOVA's 5-image Product Detail Page (`product.html`).

## Asset Folder Convention

Each product has 5 gallery slots on `product.html`:

```text
assets/pdp/<product-id>/
├── front.png   # Slot 01: Waist-up editorial portrait wearing the piece
├── side.png    # Slot 02: Same model & studio, 90° side profile showing drape
├── back.png    # Slot 03: Same model & studio, back view showing dropped shoulder
└── fabric.png  # Slot 04: Extreme macro close-up of textile weave/rib/stitching
# Slot 05 automatically uses existing studio shot: assets/kova-<product-id>.jpg
```

---

## Batch 1 — Ribbed Knit (3 Colors · 12 Images)

### Anchor Colorway: `knit-charcoal` (Attach `assets/kova-knit-charcoal.jpg`)

1. **`assets/pdp/knit-charcoal/front.png` (Waist-Up Front):**
   > Create a high-fashion minimalist editorial studio photograph (3:4 vertical framing, waist-up portrait) of an athletic East Asian male model (height ~183cm, relaxed calm expression, clean modern short dark hair) wearing the exact dark charcoal 5-gauge vertical ribbed crewneck sweater from the attached reference image. Keep the boxy cropped silhouette, dropped shoulders, thick ribbed crewneck collar, and zero exterior logos faithful to the reference. Style with dark relaxed trousers barely visible at the bottom edge. Plain smooth warm limestone off-white seamless studio backdrop (`#f1f0ea`), soft diffused natural gallery lighting from the left, subtle crisp shadow depth, sharp knit texture, COS / Fear of God editorial photography aesthetic, no text, no watermark.

2. **`assets/pdp/knit-charcoal/side.png` (Same Model, Side View):**
   > Using the exact same model, face, hair, lighting, `#f1f0ea` seamless limestone studio backdrop, and dark charcoal 5-gauge vertical ribbed sweater from the reference, capture a waist-up 90-degree side profile view (facing left). Show the dropped shoulder seam, structured sleeve volume, ribbed cuff, and clean boxy drape at the waist. Same editorial COS / Fear of God studio photography, sharp knit texture, no text, no watermark.

3. **`assets/pdp/knit-charcoal/back.png` (Same Model, Back View):**
   > Using the exact same model, hair, lighting, `#f1f0ea` seamless limestone studio backdrop, and dark charcoal 5-gauge vertical ribbed sweater from the reference, capture a waist-up straight back view. Show the back of the head and neck, clean ribbed crewneck collar, dropped shoulder seams, vertical knit rib texture across the back, and cropped waist ribbing. Minimalist editorial studio photography, no text, no watermark.

4. **`assets/pdp/knit-charcoal/fabric.png` (Fabric Macro Zoom):**
   > Extreme macro architectural textile photography (4:3 framing) showing a dramatic angled close-up fold of the exact dark charcoal 5-gauge merino-cotton vertical ribbed knit fabric from the attached reference. Soft directional studio light grazing across the chunky knit ribs to highlight dense organic cotton-wool fibers and matte texture. Clean minimalist luxury fashion lookbook aesthetic, ultra-sharp depth of field, zero logos, no text, no watermark.

### Pose-Locked Colorway Swaps: `knit-olive` & `knit-rust`

For each pose (`front`, `side`, `back`), attach **Image 1 = `knit-charcoal/<pose>.png`** and **Image 2 = `assets/kova-knit-olive.jpg`** (or `assets/kova-knit-rust.jpg`):

> Keep Image 1 100% identical in every detail — exact same model, face, hair, posture, hand position, camera angle, framing, trousers, soft shadows, and `#f1f0ea` seamless limestone studio backdrop. Replace ONLY the color and yarn tone of the ribbed crewneck sweater so it matches the exact muted studio olive (or warm sienna rust) 5-gauge ribbed knit shown in Image 2. Preserve natural fabric folds, rib texture, and studio lighting seamlessly. No text, no watermark.

And for `fabric.png` of each sibling colorway, attach `assets/kova-knit-olive.jpg` (or `assets/kova-knit-rust.jpg`) with the macro prompt adjusted to muted studio olive / warm sienna rust!

---

## 3D Runway Model Face-Lock Workflow (Batch 2+)

For all upcoming Gemini Pro Nano Banana 3 batches, lock the model's exact face and identity to KOVA's existing **3D Runway models** using the **1-Drop + Auto-Batch** handshake:

1. Open a fresh chat at `https://gemini.google.com/u/1/image` (Nano Banana 3 active).
2. Drag-and-drop **ONE** existing 3D Runway model photo from `assets/` as the face/identity anchor:
   - **Ribbed Knit (Men):** `assets/model-m-1.webp` (Men Look 01)
   - **520gsm Crewneck (Batch 2 options):** `assets/model-m-7.png` (Men Look 07 — Midnight Street), `assets/model-m-6.webp` (Men Look 06 — Studio Day), or `assets/model-w-1.png` (Women Look 01 — Studio Minimal)
3. Once dropped, run all 12 prompts sequentially inside that **exact same chat** (4 anchor angles + 8 same-pose colorway edits) so Gemini preserves the exact uploaded face, hair, skin tone, build, and `#f1f0ea` limestone studio lighting across all 3 colors.

---

## Batch 2 — 520gsm Crewneck (3 Colors · 12 Images)

- **Anchor Colorway (`crew-heather` — Ash Heather `#b8b9bb`):**
  1. `front.jpg` (Waist-Up Front): *"Using the EXACT person, face, hairstyle, skin tone, and build from the uploaded reference photo, generate a high-fashion minimalist editorial studio photograph (3:4 vertical portrait, waist-up framing) wearing a flagship heavyweight 520gsm loopback cotton crewneck sweatshirt in ash heather grey (#b8b9bb). Boxy oversized architectural drape, dropped shoulders, dense double-ribbed collar, cuffs, and waist hem, zero exterior logos. Dark relaxed wide trousers barely visible at bottom edge. Plain smooth warm limestone off-white seamless studio backdrop (#f1f0ea), soft diffused gallery lighting from the left, sharp fleece texture, COS and Fear of God editorial aesthetic, no text, no watermark."*
  2. `side.jpg` (90° Side Profile): *"Using the EXACT same person, face profile, hair, lighting, #f1f0ea seamless limestone studio backdrop, and ash heather (#b8b9bb) 520gsm crewneck sweatshirt from the previous image, generate a waist-up 90-degree side profile view (facing left, natural relaxed posture) showing the dropped shoulder seam, sculptural sleeve volume, and clean boxy drape. 3:4 vertical framing, no text, no watermark."*
  3. `back.jpg` (Straight Back View): *"Using the EXACT same person, hair, lighting, #f1f0ea seamless limestone studio backdrop, and ash heather (#b8b9bb) 520gsm crewneck sweatshirt from the previous images, generate a waist-up straight back view showing the back of the head and neck, ribbed crewneck collar, dropped shoulder seams, and structured fleece drape across the back. 3:4 vertical framing, no text, no watermark."*
  4. `fabric.jpg` (Macro Zoom): *"Generate an extreme macro architectural textile photograph (4:3 horizontal framing) showing a dramatic angled close-up fold of heavyweight 520gsm ash heather grey (#b8b9bb) loopback cotton fleece with soft directional studio light grazing across the fine matte jersey grain and double-needle seam. Ultra-sharp depth of field, zero logos, no text, no watermark."*
- **Pose-Locked Swaps (`crew-navy` Midnight Navy `#24314a` & `crew-sand` Limestone Sand `#cfc1ab`):**
  - Edit Turns 1–4 sequentially in the same chat: *"Keep the exact person, face, hair, posture, framing, trousers, lighting, and #f1f0ea studio backdrop 100% identical — change ONLY the 520gsm crewneck sweatshirt color to deep midnight navy (#24314a) [or warm limestone sand (#cfc1ab)]. Preserve natural fleece folds and matte texture. Zero logos, no text, no watermark."*

## Batch 3 — Footwear (3 Styles · 12 Images)
- `kova-low-01`, `kova-court-02`, `kova-noir-03`: On-foot low-angle (Slot 1), 90° side profile on-foot (Slot 2), heel/back view on-foot (Slot 3), Italian suede & calfskin macro zoom (Slot 4).
