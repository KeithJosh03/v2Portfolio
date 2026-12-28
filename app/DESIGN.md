---
name: Cyber-Minimalist Portfolio
colors:
  surface: '#131315'
  surface-dim: '#131315'
  surface-bright: '#39393b'
  surface-container-lowest: '#0e0e10'
  surface-container-low: '#1c1b1d'
  surface-container: '#201f22'
  surface-container-high: '#2a2a2c'
  surface-container-highest: '#353437'
  on-surface: '#e5e1e4'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#e5e1e4'
  inverse-on-surface: '#313032'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#c8c6c5'
  on-secondary: '#303030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#c6c6cf'
  on-tertiary: '#2f3037'
  tertiary-container: '#909099'
  on-tertiary-container: '#282930'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1b1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e2e1eb'
  tertiary-fixed-dim: '#c6c6cf'
  on-tertiary-fixed: '#1a1b22'
  on-tertiary-fixed-variant: '#45464e'
  background: '#131315'
  on-background: '#e5e1e4'
  surface-variant: '#353437'
typography:
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Space Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
  mono-ui:
    fontFamily: Space Grotesk
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  unit: 8px
---

## Brand & Style
The design system embodies a **Cyber-Minimalist** aesthetic, blending high-end technical precision with a sophisticated dark-mode editorial feel. It is designed to evoke a sense of professional authority, technical mastery, and future-forward innovation.

The visual language is characterized by:
- **Sophisticated Darkness:** Utilizing a range of deep blacks and charcoal grays to create depth without relying on pure black `#000000` for all surfaces.
- **Glassmorphism & Transparency:** Subtle frosted-glass layers and background blurs create a tiered informational hierarchy that feels light despite the dark palette.
- **Precision UI:** Sharp edges, ultra-thin borders, and monospaced accents that mimic developer tools and high-tech interfaces.
- **Focal Accents:** A signature high-vibrancy blue is used sparingly for critical actions, status indicators, and subtle glowing effects.

## Colors
The palette is rooted in a "void" philosophy, where the interface emerges from the dark background through subtle lighting and tonal shifts.

- **Primary Blue:** A crisp, electric blue used for badges, active states, and focus indicators.
- **Neutral Scale:** The system uses a specialized scale of grays. Backgrounds sit at the darkest level, with "surfaces" and "containers" stepping up in luminosity to create a logical hierarchy of information.
- **Accents:** Use gradients sparingly, specifically within the "Access Card" component or high-impact call-to-actions, blending blue with deep purples or teals.

## Typography
The typography strategy relies on a "Technical vs. Humanist" contrast. 

**Space Grotesk** is used for headlines and UI labels to provide a geometric, slightly futuristic character. It should be used for technical data, category headers, and the "Access Card" details.

**Inter** handles long-form content and body descriptions. Its high legibility and neutral tone balance the more aggressive geometry of the headlines, ensuring the portfolio remains readable and professional. 

Maintain tight tracking (letter-spacing) on large headings and increased tracking on all-caps labels for a "blueprint" feel.

## Layout & Spacing
This design system utilizes a **Structured Fluid Grid**. The layout is anchored by a centered container for desktop, with a clear 12-column vertical rhythm.

- **The 8px Rule:** All dimensions, padding, and margins are multiples of 8px to ensure mathematical harmony.
- **Sectioning:** Content is grouped into distinct modules with clear separation. Use `64px` to `80px` of vertical spacing between major sections to allow the design to "breathe" within the dark canvas.
- **Mobile Reflow:** On mobile devices, the 2-column "About" and "Experience" sections collapse into a single vertical stack. Margins reduce to `16px`, but the internal card padding remains consistent at `24px`.

## Elevation & Depth
Depth is created through **Tonal Stacking** and **Glassmorphism**, rather than traditional heavy shadows.

1.  **Base Layer:** The deepest background level (`#09090B`).
2.  **Container Layer:** Slightly elevated surfaces (`#121214`) with a `1px` solid border (`#27272A`).
3.  **Glass Layer:** Used for floating headers or specific cards. Use a backdrop blur of `12px` and a semi-transparent background (`rgba(255, 255, 255, 0.03)`).
4.  **Interactive States:** When a card is hovered, the border color should shift to a brighter gray or the primary blue, and a very subtle outer glow (blue tint, 10% opacity) can be applied.

## Shapes
The shape language is "Soft-Precision." While the aesthetic is technical, the corners are slightly rounded to feel modern and accessible.

- **Standard Elements:** Use a `4px` (0.25rem) radius for buttons and input fields.
- **Cards:** Use an `8px` (0.5rem) radius for main content containers and the "Access Card" to differentiate them from the smaller UI elements.
- **Avatars:** Profile images should use a `12px` radius or be perfectly square depending on the specific component context.

## Components

### The Access Card
The signature component of this system. It features a vertical gradient background (Dark Gray to Black), a `1px` subtle inner stroke, and a "frosted" glass effect. It must include a monospaced "Developer" ID, a QR code placeholder, and technical metadata in `label-caps`.

### Buttons
- **Primary:** Solid white background with black text for maximum contrast. No rounded corners beyond `4px`.
- **Secondary/Ghost:** Transparent background with a `1px` border (`#27272A`). On hover, the border brightens.
- **Ghost with Arrow:** Used for "View All" or "Read More" links. Features a trailing chevron that moves `4px` on hover.

### Chips & Badges
Small, low-contrast containers for "Tech Stack" items. Background: `#18181B`, Text: `#A1A1AA`. They should use a `4px` radius and `mono-ui` typography.

### Input Fields
Dark backgrounds with a subtle border. The focus state must use a `1px` primary blue border with no "glow" to maintain the minimalist feel.

### Lists (Experience Timeline)
Vertical lists use a custom `2px` wide track in a muted gray. Active or current roles feature a solid square node in the primary blue.