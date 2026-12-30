---
name: Havenworth & Co.
description: A spacious white, forest green and gold identity for financial services.
colors:
  ink: "#183326"
  muted: "#455a4d"
  green: "#17603c"
  deep: "#092419"
  gold: "#b18a36"
  gold-light: "#e2bd70"
  white: "#ffffff"
  pale: "#f3f6f1"
  line: "#dce3d9"
  dark-surface: "#102b1d"
  dark-panel: "#153625"
  dark-rule: "#38513e"
  dark-ink: "#f3eedc"
  dark-muted: "#c8d1bd"
typography:
  display:
    fontFamily: '"Manrope Variable", sans-serif'
    fontSize: "clamp(52px, 5.3vw, 88px)"
    fontWeight: 750
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: '"Manrope Variable", sans-serif'
    fontSize: "clamp(34px, 3.7vw, 58px)"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.04em"
  title:
    fontFamily: '"Manrope Variable", sans-serif'
    fontSize: "clamp(28px, 2.6vw, 42px)"
    fontWeight: 750
    lineHeight: 1.12
    letterSpacing: "-0.04em"
  body:
    fontFamily: '"Manrope Variable", sans-serif'
    fontSize: "16px"
    lineHeight: 1.65
  label:
    fontFamily: '"Manrope Variable", sans-serif'
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  small: "2px"
  button: "4px"
  panel: "8px"
  circle: "50%"
spacing:
  small: "8px"
  medium: "16px"
  large: "24px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "#fffaf0"
    rounded: "{rounded.button}"
    padding: "0 23px"
    height: "52px"
  button-header:
    backgroundColor: "#123b29"
    textColor: "#fffaf0"
    rounded: "{rounded.button}"
    padding: "0 19px"
    height: "44px"
  navigation-link:
    textColor: "#365244"
    height: "44px"
  text-link:
    textColor: "{colors.green}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "#123426"
    rounded: "{rounded.circle}"
    size: "42px"
  service-tab:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "12px"
    padding: "clamp(14px, 1.6vw, 25px)"
  service-preview:
    backgroundColor: "#123b29"
    textColor: "#f6f2df"
    rounded: "12px"
    padding: "clamp(26px, 4vw, 60px)"
  form-field:
    backgroundColor: "#fffdf7"
    textColor: "{colors.ink}"
    rounded: "{rounded.small}"
    padding: "12px 13px"
---

# Design System: Havenworth & Co.

## Overview

**Creative North Star: Light, clear financial services**

White space and strong green typography give the site a clear, approachable character. The supplied horizontal logo identifies the firm in the header, and the supplied stacked logo appears in the footer. The header and footer retain light surfaces in both themes to preserve the artwork.

The home page pairs a large headline with an original green and gold geometric SVG clipped along a diagonal. Illustrated service cards let visitors explore the firm's work in place. Scroll-linked artwork, a reading indicator and pointer-responsive details bring depth to the experience.

**Key Characteristics:**

- White is the main surface, with pale green for supporting sections.
- Strong sans-serif headings establish a clear hierarchy.
- Green carries actions and selected states, with gold used for small accents.
- The geometric artwork brings depth to the angled hero.

## Colors

The palette combines clean white, forest green and restrained gold.

### Primary

- **Forest green** (#17603c) carries primary actions, links and selected tabs.
- **Forest ink** (#183326) supplies the main text color.
- **Deep green** (#092419) is available in the palette and used in selection text.

### Secondary

- **Antique gold** (#b18a36) appears in focus outlines and small details.
- **Light gold** (#e2bd70) appears in text selection and dark-theme accents.

### Neutral

- **White** (#ffffff) is the default page and header surface.
- **Pale green** (#f3f6f1) separates introductory sections and service previews.
- **Muted green** (#455a4d) supports secondary text.
- **Soft rule** (#dce3d9) separates sections and outlines the service preview.

The dark theme uses deep green surfaces (#102b1d), lighter panels (#153625), soft green rules (#38513e), cream text (#f3eedc) and muted text (#c8d1bd).

**The Green Action Rule.** Use green for primary buttons, links and active service tabs. Reserve gold for fine accents and visible focus.

## Typography

Manrope Variable supplies all interface typography. The locally served sans-serif family uses heavier weights for headings and controls, with more relaxed leading for supporting text.

### Hierarchy

- **Display** uses weight 750 and tight tracking for the home headline. Its size scales with the viewport and adjusts at smaller breakpoints.
- **Headline** uses weight 750 at 34–58px with 1.15 line height for major sections.
- **Title** uses weight 750 at 28–42px with 1.12 line height for service and form headings.
- **Body** uses 16px text with 1.65 line height in longer passages. Introductory copy scales up to 21px.
- **Label** uses 14px bold text for form labels. Navigation and buttons generally use 15px.

## Layout

The content width is capped at 1360px, with gutters that grow from 24px to 96px. The home hero places copy on the left and angled geometric artwork on the right. The artwork moves beneath the copy at 720px and below.

The service heading sits above four illustrated cards and a two-column preview. The cards switch to two columns at narrower widths. Editorial sections and previews stack at 720px. The header switches to a menu at 820px, and the smallest form and footer grids stack at 420px.

The services page displays complete service cards in three columns, two columns below 1050px and one below 640px. Each card retains its detail anchor, included work and enquiry link.

## Elevation & Depth

The interface uses flat surfaces, fine borders and subtle changes in background color. The sticky header is separated by a bottom rule. Layered green and gold shapes add visual depth within the hero crop.

## Shapes

Buttons have 4px corners, fields have 2px corners and the service preview has 8px corners. Theme and menu controls are circular. The hero artwork is clipped along a diagonal, which changes shape on smaller screens.

## Components

- **Primary button** uses green fill, warm white text and a 52px minimum height. Hover darkens the green. The compact header action is 44px high.
- **Text link** pairs bold green text with an arrow. Hover underlines the text and shifts the arrow slightly.
- **Navigation** uses a sticky white header and a gold underline for the active destination. The mobile menu opens below the header and supports Escape dismissal.
- **Icon button** uses a 42px circular outline for theme and menu controls.
- **Service card** uses a distinct vector illustration, a title and caption. Selection adds a gold border and a green arrow. Arrow keys, Home and End move between cards.
- **Service preview** uses a deep green background and a 12px radius. The two-column panel pairs a service description with a ruled list of inclusions.
- **Service page card** uses a colored illustration header, service description, included work and an enquiry link. The 14px corners and restrained hover border follow the existing palette.
- **Motion** links the hero and section artwork to scroll position. Cards respond to pointer movement, and the preview animates when the selected service changes. Reduced-motion preferences disable spatial effects.
- **Form field** uses a warm white fill, a fine border and 12px by 13px padding. Labels sit above fields, with native required-field validation.

## Do's and Don'ts

### Do:

- **Do** use the supplied horizontal logo in the header and the stacked logo in the footer.
- **Do** use original green and gold geometric artwork for the hero.
- **Do** preserve visible gold focus outlines with a 4px offset.
- **Do** respect reduced-motion preferences and retain readable text contrast in both themes.

### Don't:

- **Don't** introduce unsupplied photography.
- **Don't** use heavy shadows to separate content sections.
- **Don't** replace the clear sans-serif hierarchy with a separate display face.

## Assets

The supplied logo files are preserved in `brand/source`. The 1600 × 600 horizontal header master, stacked footer logo and monogram favicon are in `public`.

The hero uses locally authored artwork in `src/components/HeroArtwork.tsx`, built from layered green planes, gold edges and fine diagonal lines. Service illustrations live in `src/components/ServiceArtwork.tsx`. Run `python scripts/prepare-brand-assets.py` with Pillow installed to regenerate the logo assets.
