# Design System Document

## 1. Overview & Creative North Star: "The Digital Keepsake"
This design system moves away from the sterile, modular "SaaS" look and toward a **High-End Digital Scrapbook**. The Creative North Star is **"The Digital Keepsake"**—an editorial experience that feels curated, tactile, and intentionally nostalgic. 

We break the "template" look by treating the browser as a canvas for physical layers. Through the use of massive retro typography, organic undulating section dividers, and "die-cut sticker" UI elements, we create a signature visual identity for a local coffee shop that feels both premium and approachable.

## 2. Colors & Tonal Depth
The palette is a sophisticated mix of warm, sun-drenched neutrals and vibrant "dessert" pastels.

### The "No-Line" Rule for Layout
To maintain an editorial feel, **1px solid borders are strictly prohibited for defining layout sections.** Boundaries must be created through background shifts.
- Use `surface` (#fff8f3) for the primary background.
- Use `surface-container-low` (#fff2e2) or `surface-container-highest` (#f9dfb9) for section blocks.
- Transition between these sections using organic wave shapes rather than straight horizontal lines.

### Surface Hierarchy & Layering
Treat the UI as a series of physical layers. 
- **Base Layer:** `surface`
- **Section Layer:** `surface-container` tiers to define content blocks.
- **Component Layer:** "Die-cut" elements (like buttons or cards) sit on top using `surface-container-lowest` (#ffffff) with a solid white border to simulate sticker backing.

### Signature Gradients & Glassmorphism
- **CTAs:** Use a subtle linear gradient from `primary` (#002c27) to `primary-container` (#14433d) to provide a "velvet" depth.
- **Floating Elements:** For navigation or overlays, use `surface-container-lowest` with a 70% opacity and a `backdrop-blur` of 20px to create a frosted-glass effect that lets the warm background tones bleed through.

## 3. Typography
The typography strategy relies on high-contrast scales to convey an "internet-culture editorial" vibe.

- **Display & Headlines (`notoSerif`):** This is our "Massive Retro" voice. Use `display-lg` (3.5rem) for hero statements. Tighten letter-spacing slightly (-0.02em) to give it a "bubble" feel.
- **Titles & Body (`plusJakartaSans`):** This acts as the clean, functional anchor. While headlines are expressive and rounded, the body text remains legible and modern.
- **Labeling:** Use `label-md` in all-caps with increased letter-spacing (+0.1em) for category tags or small "sticker" text.

## 4. Elevation & Depth: The Sticker Aesthetic
Instead of standard Material elevation, we use "Tonal Layering" and "Die-Cut Shadows."

- **The Die-Cut Effect:** Every primary image, card, or prominent button must feature a 2px solid `white` border and a "Warm Ambient Shadow."
- **Ambient Shadows:** Shadows must be extra-diffused. Use a shadow color tinted with the `secondary` (#785a00) value at 8% opacity. 
    *   *Example Shadow:* `box-shadow: 0 12px 24px rgba(120, 90, 0, 0.08);`
- **The Layering Principle:** Place a `surface-container-lowest` card on a `surface-container-low` section. The subtle shift in warmth creates a natural lift without visual clutter.
- **Ghost Borders:** If a border is required for accessibility on inputs, use the `outline-variant` token at 20% opacity. Never use 100% opaque dark borders.

## 5. Components

### Buttons
- **Primary:** Rounded `full` (9999px), `primary` background, white text. Must have the "Die-Cut" white border and a warm shadow.
- **Secondary:** `secondary-container` (#feca4b) background with `on-secondary-container` (#725500) text. 
- **States:** On hover, the button should "lift" (decrease shadow blur, scale 102%) to mimic a physical sticker being peeled.

### Polaroid Containers (Cards)
- Forbid standard divider lines.
- **Structure:** Use `surface-container-lowest` as the card base. Wrap images in a thick white frame with an asymmetrical bottom margin (simulating a Polaroid). 
- **Accents:** Use a "Digital Tape" asset (a semi-transparent `tertiary-fixed` rectangle) placed at a 5-degree angle on one corner.

### Input Fields
- **Styling:** Softly rounded `md` (1.5rem). Background should be `surface-container-lowest`. 
- **Interaction:** On focus, transition the background to `surface-bright` and add a subtle `primary` glow.

### Section Dividers
- Never use `<hr>` or straight lines. Use SVG paths that create undulating wave patterns. 
- Use `surface-container-high` for the wave fill to create a "paper-cut" transition between the header and the main content.

### Decorative Accents
- **Stars & Bows:** Sprinkle `secondary-fixed-dim` (#f2bf40) star icons and `primary-fixed` (#bdece3) digital bows around the edges of containers to lean into the curated feminine aesthetic.

## 6. Do's and Don'ts

### Do
- **Do** lean into asymmetry. Tilt images and "stickers" by 1-2 degrees.
- **Do** use massive type scales. If a headline feels "too big," it’s likely the correct size for this system.
- **Do** use `surface-tint` for small decorative icons to maintain color harmony.

### Don't
- **Don't** use 1px black or grey borders. This immediately destroys the premium "scrapbook" feel.
- **Don't** use standard "Drop Shadows" (0,0,5,black). Always tint shadows with warm secondary tones.
- **Don't** align everything to a rigid vertical grid. Allow assets like "tape" and "stars" to break the container bounds to create depth.
- **Don't** use high-contrast dividers between list items; use `Spacing-8` (2.75rem) to let the "white space" act as the separator.