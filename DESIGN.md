---
name: Cyber-Minimalist
colors:
  surface: '#111317'
  surface-dim: '#111317'
  surface-bright: '#37393e'
  surface-container-lowest: '#0c0e12'
  surface-container-low: '#1a1c20'
  surface-container: '#1e2024'
  surface-container-high: '#282a2e'
  surface-container-highest: '#333539'
  on-surface: '#e2e2e8'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e2e2e8'
  inverse-on-surface: '#2f3035'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#aac7ff'
  on-secondary: '#003064'
  secondary-container: '#3e90ff'
  on-secondary-container: '#002957'
  tertiary: '#fff5de'
  on-tertiary: '#3b2f00'
  tertiary-container: '#fed639'
  on-tertiary-container: '#715d00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#d6e3ff'
  secondary-fixed-dim: '#aac7ff'
  on-secondary-fixed: '#001b3e'
  on-secondary-fixed-variant: '#00468d'
  tertiary-fixed: '#ffe179'
  tertiary-fixed-dim: '#eac324'
  on-tertiary-fixed: '#231b00'
  on-tertiary-fixed-variant: '#554500'
  background: '#111317'
  on-background: '#e2e2e8'
  surface-variant: '#333539'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 34px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  mono-label:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  display-pixel:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '800'
    lineHeight: '1'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-padding: 20px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  card-padding: 24px
---

## Brand & Style

The design system is a fusion of **high-performance minimalism** and **cyber-retro aesthetics**. It aims to present a Junior Web Developer as a precise, technical professional while retaining the playful "hacker" personality of their early career.

The style leverages a **Deep-Dark UI** base (inspired by IDE default themes) with **Bento-box layout** structures. It utilizes high-contrast typography and subtle glowing effects to create a sense of depth and technical sophistication. The vibe is focused, clean, and developer-centric, avoiding unnecessary decoration in favor of functional data density and crisp information architecture.

## Colors

The palette is anchored in true blacks and deep navies to provide an infinite background depth.

- **Primary (Electric Cyan):** Used for critical highlights, "pixel" typography accents, and active states. It represents the "energy" of the code.
- **Secondary (Professional Blue):** Used for interactive elements, links, and secondary badges. It softens the high-contrast cyan for better readability in UI components.
- **Surface & Neutral:** Surfaces use a desaturated navy-black to differentiate cards from the pure black background. Borders are kept tight and low-contrast unless highlighted.
- **Success/Warning/Error:** Standardized semi-transparent fills with high-saturation strokes to maintain the "glass" aesthetic.

## Typography

The system uses a triple-threat font strategy:
1. **Space Grotesk (Headlines):** A geometric sans with technical quirks that mimic the "pixel" aesthetic while remaining modern and legible.
2. **Inter (Body):** The industry standard for UI clarity, used for all long-form descriptions and project details.
3. **JetBrains Mono (Labels/Technical):** Used for "code-like" metadata (tech stacks, dates, shell prompts).

**Style Note:** For "Personality Headlines" (like the hero section), use `display-pixel` with a 1px text-stroke or a subtle drop-shadow glow in the primary cyan.

## Layout & Spacing

This design system uses a **Fluid Bento Grid** model. On mobile, elements stack vertically within a single column, but maintain consistent side margins of 20px. 

The rhythm is strictly based on a 4px baseline. Components like tech stack chips use `stack-sm`, while logical sections (e.g., "Experience" to "Projects") use `stack-lg`. 

**Grid rules:**
- All cards must align to the vertical rhythm.
- Use "Visual Anchors": Small icons or mono-labels should sit at the top-left of sections to guide the eye through the technical data.
- Vertical timelines use a centered or left-aligned 1px dotted border with 8px "nodes".

## Elevation & Depth

Hierarchy is achieved through **Tonal Layering** and **Subtle Glows** rather than traditional heavy shadows.

- **Level 0 (Background):** #050505.
- **Level 1 (Cards/Bento):** #12141A with a 1px solid border of #222630.
- **Level 2 (Interactive/Floating):** Surfaces have a 0.5px "inner glow" stroke (Primary color at 20% opacity) and a very soft, large-radius outer blur.
- **Backdrop Blur:** Modals and navigation bars should use a 12px blur with a 70% opacity fill of the surface color.

## Shapes

The design system uses **Soft-Industrial** corners. 

- **Cards:** 0.75rem (12px) for a modern, approachable feel.
- **Buttons/Inputs:** 0.5rem (8px) to maintain a precise, technical look.
- **Chips/Badges:** 4px or fully square to lean into the "blocky" developer aesthetic.
- **Images:** Should have a subtle 1px inner stroke to prevent them from "bleeding" into the dark background.

## Components

### Buttons
- **Primary:** Solid Primary fill with Black text. No shadow, but a "pulsing" outer glow on hover/active.
- **Secondary:** Transparent fill with 1px Primary stroke. Text uses Primary color.
- **Ghost:** Monospaced text with an arrow icon (`->`).

### Cards (Bento Style)
- All cards feature a `mono-label` in the top right corner indicating the "Category" (e.g., `PROJECT_01`).
- Experience cards use a vertical line on the left, which becomes Primary Cyan when that card is in focus.

### Input Fields
- Darker than the card surface (#0A0B0E).
- 1px border that glows Primary Cyan on focus.
- Labels use `mono-label` style and sit above the field.

### Tech Stack Chips
- Subtle background (#1A1D24).
- No border.
- Leading icon (e.g., React logo) is color-coded to the brand, while the text remains White/Neutral.

### Navigation
- A "Floating Dock" at the bottom of the screen with a glassmorphic background and cyan-active indicator dots below icons.