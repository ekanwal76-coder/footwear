---
name: Haute Monochrome
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e3e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#4c4546'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfde'
  on-secondary-container: '#636262'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1c1c'
  on-tertiary-container: '#838484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e3e2e2'
  optic-white: '#FFFFFF'
  charcoal-border: '#262626'
  platinum-muted: '#F4F4F4'
  hairline-gray: '#E0E0E0'
typography:
  display-hero:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: 0.15em
  display-hero-mobile:
    fontFamily: Montserrat
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: 0.12em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
    letterSpacing: 0.1em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 22px
    fontWeight: '500'
    lineHeight: 30px
    letterSpacing: 0.08em
  headline-md:
    fontFamily: Montserrat
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: 0.08em
  headline-sm:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '500'
    lineHeight: 24px
    letterSpacing: 0.06em
  body-lg:
    fontFamily: Montserrat
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0.02em
  body-md:
    fontFamily: Montserrat
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.02em
  body-sm:
    fontFamily: Montserrat
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-caps:
    fontFamily: Montserrat
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.18em
  label-sm:
    fontFamily: Montserrat
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.14em
spacing:
  gutter: 1.5rem
  gutter-desktop: 2.5rem
  margin: 1.25rem
  margin-desktop: 4rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 2rem
  space-xl: 4rem
---

## Brand & Style

This design system channels the uncompromising Parisian luxury and rebellious elegance quintessential to contemporary haute couture. Rooted in pure architectural minimalism, the aesthetic strips away all superfluous ornamentation to elevate luxury footwear and couture silhouettes through stark tension, precision geometry, and gallery-grade white space.

The target audience comprises discerning high-fashion connoisseurs, collectors, and editorial stylists who demand uncompromising craft and refined digital restraint. The emotional response is one of austere exclusivity, tactile tension, and effortless modern sophistication.

Visual principles:
- **Absolute Monochrome Dominance:** The UI serves as an understated architectural frame for cinematic photography and stark silhouettes.
- **Architectural Negative Space:** Whitespace is not empty space; it acts as a structural volume that commands reverence.
- **Razor-Sharp Precision:** Interfaces exhibit strict geometric discipline, sharp corners, hairline dividers, and flawless typographical alignment.

## Colors

The palette is an uncompromising, high-contrast monochrome system. Color is deliberately absent to ensure that product materiality, leather textures, and photography capture total attention.

- **Primary (`#000000`):** Pitch black used for primary actions, structural typography, prominent brand marks, and high-contrast bounding boxes.
- **Secondary (`#1A1A1A`):** Deep off-black applied to subheadings, refined icons, and secondary buttons.
- **Tertiary (`#E5E5E5`):** Subtle pale platinum utilized for light structural dividing lines and inactive states.
- **Neutral (`#767676`):** Mid-tone neutral gray reserved strictly for secondary metadata, product SKUs, dimensions, and disabled UI elements.
- **Named Colors:**
  - `optic-white` (`#FFFFFF`): Pristine, glare-free canvas background ensuring high dynamic contrast.
  - `charcoal-border` (`#262626`): Deep charcoal for deliberate, razor-thin borders and stark focus frames.
  - `platinum-muted` (`#F4F4F4`): Barely-there gray for product gallery stage backgrounds and subtle container fills.
  - `hairline-gray` (`#E0E0E0`): Hairline boundary lines between dense specs or editorial modular grids.

## Typography

The typographical framework relies entirely on **Montserrat**, chosen for its geometric precision, pure modernist letterforms, and structural impact when set in tracked uppercase. 

- **Display & Headlines:** Set predominantly in uppercase with generous tracking (`0.08em` to `0.18em`). Headlines must feel sculpted and authoritative, avoiding heavy weights in favor of clean medium (`500`) and semi-bold (`600`) balances.
- **Body Text:** Clean, legible sentence-case with light letterspacing (`0.02em`) to ensure effortless reading across editorial footwear narratives and craftsmanship descriptions.
- **Labels & CTAs:** Mandatory uppercase with extreme letterspacing (`0.14em` – `0.18em`) at small font sizes (`10px` – `11px`), evoking timeless luxury catalog typesetting.

## Layout & Spacing

The layout model is governed by an asymmetrical 12-column editorial grid on desktop and a clean 4-column framework on mobile devices. 

- **Outer Margins:** Expansive outer framing (`4rem` on desktop; `1.25rem` on mobile) anchors content tightly within generous white borders, creating a curated gallery effect.
- **Vertical Cadence:** Editorial sections breathe with vast vertical margins (`space-xl` / `4rem` to `8rem`), allowing full-bleed product hero shots to command immediate focus before revealing technical specifications.
- **Reflow & Alignment:** On mobile, product grids collapse from 3 or 4 columns down to single or paired columns with hairline dividers (`1px` width) separating image modules. Flush grid alignments and rigid border anchors replace floating cards.

## Elevation & Depth

True to high-fashion minimalism, elevation is achieved strictly through **two-dimensional framing, optical contrast, and razor-thin outlines**, entirely rejecting skeuomorphic dropshadows or heavy blurs.

- **No Drop Shadows:** Shadows are strictly prohibited throughout the interface. Flatness reinforces tactile, high-fashion print editorial qualities.
- **Low-Contrast Hairlines:** Modals, persistent banners, and interactive drawers are defined by `1px` solid hairline borders (`#000000` or `#E0E0E0`).
- **Surface Layering:** Elevated overlays (e.g., size selectors, shopping bag slide-outs, filter sheets) use pure `#FFFFFF` backdrops bound by a stark `1px solid #000000` perimeter, hovering over dimmed, stark overlays (`rgba(0, 0, 0, 0.4)`).

## Shapes

The design system enforces a zero-radius philosophy (`roundedness: 0`). Every element—buttons, input fields, image frames, badges, modals, and dropdown menus—features crisp, knife-edge 90-degree corners.

- **Sharp Geometry:** No curves, pill shapes, or rounded chamfers are permitted.
- **Framing:** Product media boxes, buttons, and popovers maintain strict orthogonal symmetry, honoring brutalist architectural lines and haute couture editorial layouts.

## Components

### Buttons
- **Primary Button:** Solid pitch-black background (`#000000`), pure white text (`#FFFFFF`), zero border-radius, `label-caps` typography, `1.25rem` vertical and `2.5rem` horizontal padding. On hover, inverts instantly to white background with a `1px solid #000000` stroke and black text.
- **Secondary / Ghost Button:** Transparent background, `1px solid #000000`, black uppercase text. On hover, fills solid black with white text.
- **Text Action:** Simple uppercase link (`label-caps`) with an animated hairline underline (`1px solid #000000`) spanning full text width.

### Cards (Product & Editorial)
- **Product Display Unit:** Frameless or resting on a muted platinum canvas (`#F4F4F4`). Pure 1:1 or 4:5 vertical aspect ratio images showing footwear silhouetted on clean white or stark architectural sets. Zero box-shadows. Details (model name, material, price) are stacked below in flush left-aligned typography (`label-caps` for brand, `body-sm` for silhouette, `body-md` for price).

### Form Inputs & Text Fields
- **Input Fields:** Minimalist single hairline bottom border (`1px solid #000000`) or a 4-sided sharp hairline frame (`1px solid #E0E0E0`). Background is transparent or `#FFFFFF`. Placeholder text in `#767676`, shifting to pure black on active focus with an immediate transition to a `1px solid #000000` border. Zero rounded corners.

### Checkboxes & Radio Selectors
- **Selection Controls:** Custom razor-sharp squares (`16px × 16px`) with `1px solid #000000`. Checked state renders as a solid black square with a micro white inset or inverted center. Radio buttons remain strictly square with an inner solid square indicator.

### Chips & Badges
- **Status Markers (e.g., "NEW ARRIVAL", "EXCLUSIVE"):** Sharp rectangular containers with `1px solid #000000` or solid `#000000` fill with `#FFFFFF` text. Micro typography (`label-sm`), strictly uppercase, minimal inner padding (`4px 8px`).

### Lists & Drawers
- **Accordion / Spec Lists:** Border-top and border-bottom composed of `1px solid #E0E0E0`. Expansion indicators are minimalist `+` and `−` symbols in `12px` hairline weights.
- **Cart & Filter Drawer:** Flush-right full-height panel framed on the left by `1px solid #000000`. Rapid sliding reveal with zero deceleration bounce.