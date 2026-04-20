# Design System Document: The Artisanal Churn

## 1. Overview & Creative North Star: "The Velvety Editorial"
The Creative North Star for this design system is **The Velvety Editorial**. This aesthetic rejects the clinical coldness of traditional "Modern Minimalist" frameworks in favor of something more tactile, appetizing, and fluid. We are not just building an interface; we are recreating the sensory experience of artisanal ice cream—the soft melt, the rich texture, and the premium craft.

To break the "template" look, this system utilizes **intentional asymmetry** and **tonal layering**. Elements should feel like they are floating in a pool of cream rather than locked into a rigid grid. Overlapping images, oversized typography, and staggered layouts are encouraged to create a high-end, editorial feel that mimics a luxury food magazine.

---

## 2. Colors: Tonal Depth & The No-Line Rule
Our palette is rooted in the warmth of dairy and the vibrancy of natural ingredients, utilizing an "expressive" color variant to ensure the brand feels energetic and premium.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning. Structural boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section should sit on a `surface` background to create a "dip" in the interface.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Depth is achieved by stacking surface tiers:
* **Base Layer:** `surface` (#fffbff) – The canvas.
* **Interactive Cards:** `surface-container-lowest` (#ffffff) – Used for elements that need to "pop" forward.
* **In-Page Sections:** `surface-container-low` (#fefdc1) – Used for secondary content blocks to create a soft, recessed look.

### The "Glass & Gradient" Rule
To elevate the experience, use **Glassmorphism** for headers and floating navigation bars. Use `surface` at 70% opacity with a `20px` backdrop-blur.
* **Signature Textures:** For primary CTAs, do not use flat colors. Apply a subtle radial gradient from `primary` (#ba586a) to `primary-container` (#ffa9bc) to mimic the soft sheen of a strawberry sorbet.

---

## 3. Typography: The Bold & The Elegant
The hierarchy relies on the high-contrast pairing of a sophisticated serif and a contemporary sans-serif.

* **Display & Headlines (Noto Serif):** These are the "hero" moments. Use `display-lg` and `headline-lg` with generous tracking and tight line-heights. This font conveys heritage and premium quality.
* **Body & Titles (Plus Jakarta Sans):** A clean, geometric sans-serif that ensures legibility. Its open apertures maintain a "playful" and "modern" breathability even at small sizes like `body-sm`.
* **Editorial Spacing:** Always lead with more white space than you think you need. The "breath" between a `headline-md` and `body-lg` is what makes the layout feel high-end, utilizing a `spacing` setting of 2 (Normal).

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are often too harsh for a "Soft UI" aesthetic. We utilize **Tonal Layering** to create volume.

* **The Layering Principle:** Place a `surface-container-highest` (#edee83) element inside a `surface-container` (#f8f8ae) to create a soft, natural lift without relying on heavy shadows.
* **Ambient Shadows:** If a floating effect is required (e.g., a "Buy Now" FAB), use a shadow with a `32px` blur and `6%` opacity. The shadow color must be a tinted version of `on-surface` (#3a3a00), never pure black.
* **The "Ghost Border" Fallback:** If a border is required for accessibility, use `outline-variant` (#bebe59) at **15% opacity**. High-contrast, 100% opaque borders are strictly forbidden.
* **Glassmorphism Depth:** For headers, use the glass effect to allow the chromatic tones of the scrollable content to bleed through, creating an integrated, fluid atmosphere.

---

## 5. Components: Soft & Tactile

### Buttons
* **Primary:** Roundedness-3 (Pill-shaped/Maximum). Gradient fill (Primary to Primary-Container). No border. High-diffuse ambient shadow on hover.
* **Secondary:** `surface-container-lowest` background with `primary` (#ba586a) text. This creates a "Neumorphic-light" look where the button looks carved out of the surface.

### Cards & Lists
* **Forbid Dividers:** Do not use lines to separate list items. Use vertical white space from the `md` spacing scale or alternating background tints (`surface-container-low` vs `surface-container`).
* **Card Styling:** Use `roundedness: 3`. Images should bleed to the top edges of the card, mimicking a scoop of ice cream overflowing its container.

### Input Fields
* **States:** Default state should be `surface-container-low`. On focus, the field should transition to `surface-container-lowest` with a subtle `primary` ghost-border (20% opacity). This "lifting" animation feels responsive and premium.

### Signature Component: The "Flavor Chip"
* **Selection Chips:** Use `secondary-container` (#527e85 at container tone) or `tertiary-container` (#0cb7c3 at container tone) for variant highlights. Use `3` (maximum) roundedness. When selected, add a subtle `2px` inner-glow rather than an outer stroke.

---

## 6. Do’s and Don’ts

### Do:
* **Use Asymmetry:** Place a large product image offset to the right, with a `display-lg` headline overlapping it slightly to the left.
* **Embrace Softness:** Adhere to `roundedness: 3` for all large containers to maintain the "creamy" brand personality.
* **Prioritize Hierarchy:** Use `primary` (#ba586a) sparingly—only for the most critical actions. Let the neutral and secondary tones do the heavy lifting for the layout.

### Don't:
* **No Hard Edges:** Avoid sharp or subtle roundedness (0-1). It breaks the organic, artisanal feel.
* **No Dark Mode Defaults:** This system is designed for a "Light & Airy" experience under `color_mode: light`. Avoid dark grey backgrounds; if a dark section is needed, use a tinted variant of the neutral palette to maintain tonal warmth.
* **No Crowding:** If an interface feels "busy," remove an element rather than shrinking it. In high-end design, space is luxury.