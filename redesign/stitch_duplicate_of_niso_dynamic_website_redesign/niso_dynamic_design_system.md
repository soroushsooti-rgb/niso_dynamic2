---
name: "NISO DYNAMIC Design System"
description: "Clean modern studio design system for NISO DYNAMIC aligned with nisodynamic.com, built on crisp white and soft cool-gray surfaces, deep slate-navy contrast sections, coral-red (#F04D5B) and sky-blue (#2396ED) accents, and expressive editorial typography."
---

## Overview

NISO DYNAMIC is an international software engineering, artificial intelligence, and digital product studio. The visual language pairs the **crisp, modern studio palette of nisodynamic.com** with **craft-driven digital product storytelling**: clean white and soft cool-gray daylight surfaces, deep slate-navy contrast bands, vibrant coral-red focal accents, sky-blue technical highlights, and organic rounded silhouettes.

- **Audience:** Enterprise technology leaders, founders, and product executives seeking a human-centered, self-managed engineering partner or dedicated technical extension.
- **Personality:** Crisp, confident, human-centered, modern, and approachable.

## Colors

The palette matches `nisodynamic.com`: a crisp **Pure White** (`#FFFFFF`) canvas paired with **Soft Studio Gray** (`#F8F7F7`) and **Light Neutral** (`#F2F2F2`) alternating bands, **Deep Slate-Navy** (`#1D202E`) primary ink, **Slate Gray** (`#585A62`) secondary copy, and Niso Dynamic's signature **Coral-Red** (`#F04D5B` / hover `#D93847`) primary accent alongside **Sky Blue** (`#2396ED`) for secondary technical highlights and interactive links. Deep Slate-Navy (`#1D202E`) also anchors high-contrast showcase sections and the dark footer.

- **Primary & Secondary Backgrounds:** `#FFFFFF` forms the clean white canvas; `#F8F7F7` defines alternating section bands and `#FFFFFF` forms elevated cards.
- **Contrast Showcase Surfaces:** `#1D202E` (Deep Slate-Navy) and `#262A3C` provide crisp dark contrast variation between sections.
- **Primary & Secondary Accents:** `#F04D5B` (Coral-Red) drives primary CTAs, brand highlights, and focal moments; `#2396ED` (Sky Blue) marks status indicators, category pills, and secondary links.
- **Hairlines & Tonal Borders:** `rgba(29, 32, 46, 0.08)` and `rgba(29, 32, 46, 0.16)` provide crisp, subtle separation.

```yaml
colors:
  primary-bg: "#FFFFFF"
  secondary-bg: "#F8F7F7"
  primary-text: "#1D202E"
  secondary-text: "#585A62"
  primary-accent: "#CE2D3D"
  on-primary-accent: "#FFFFFF"
  primary-accent-hover: "#B52230"
  on-primary-accent-hover: "#FFFFFF"
  secondary-accent: "#096BB8"
  on-secondary-accent: "#FFFFFF"
  surface-elevated: "#FFFFFF"
  on-surface-elevated: "#1D202E"
  dark-surface: "#1D202E"
  on-dark-surface: "#FFFFFF"
  dark-surface-elevated: "#262A3C"
  dark-surface-deep: "#141620"
  on-dark-muted: "#D1D5E0"
  on-dark-subtle: "#9CA0AC"
  warm-highlight: "#F15663"
  warm-highlight-soft: "#FDE8EA"
  border-subtle: "rgba(29, 32, 46, 0.08)"
  border-strong: "rgba(29, 32, 46, 0.16)"
  muted-ink: "#6B6F7D"
  primary-20: "#FCDADF"
  primary-40: "#F15663"
  primary-80: "#8F1D27"
  secondary-20: "#D6ECFC"
  secondary-90: "#0D3B66"
  error: "#DC3545"
  on-error: "#FFFFFF"
```

## Typography

An expressive editorial-modern pairing: **Bitter** (warm, contemporary serif) for architectural display statements and section headlines, **Instrument Sans** for clean, friendly UI controls, navigation items, and long-form body copy, and **Source Code Pro** for subtle technical metadata and indices.

Every display and headline level above `32px` includes a dedicated `-mobile` counterpart to preserve hierarchy on `390px` viewports.

```yaml
typography:
  display-xl:
    fontFamily: "Bitter"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 70px
    letterSpacing: -1.2px
  display-xl-mobile:
    fontFamily: "Bitter"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Bitter"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -0.8px
  display-lg-mobile:
    fontFamily: "Bitter"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Bitter"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.4px
  headline-lg-mobile:
    fontFamily: "Bitter"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Bitter"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 29px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  label-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

Desktop-first **12-column editorial grid** (`1320px` max container width, `24px` column gutters, `48px` outer page margins on `>=1280px` viewports), collapsing cleanly to an 8-column tablet grid (`1024px` / `768px`, `24px` margins) and a 4-column mobile grid (`390px`, `16px` gutters, `20px` margins).

All spacing derives from a strict `4px` / `8px` base unit. Component internal padding (`8px`–`24px`) remains strictly decoupled from macro section rhythm (`64px`–`128px`).

```yaml
spacing:
  space-1: 4px
  space-2: 8px
  space-3: 12px
  space-4: 16px
  space-6: 24px
  space-8: 32px
  space-12: 48px
  space-16: 64px
  space-24: 96px
  space-32: 128px
  grid-gutter: 24px
  page-margin: 48px
```

## Elevation & Depth

Clean studio daylight depth with soft, natural shadows. Hierarchy is communicated through **tonal surface stepping** (`#FFFFFF` crisp white → `#F8F7F7` soft studio gray → `#FFFFFF` elevated cards → `#1D202E` deep slate-navy showcase bands), **gentle hairlines** (`rgba(29, 32, 46, 0.08)`), and **diffused ambient shadows** (`0 12px 32px -12px rgba(29, 32, 46, 0.08)`).

## Shapes

Soft, organic editorial geometry. Cards and media frames use generous `16px` (`md`) or `24px` (`lg`) corner radii, while primary/secondary buttons, status tags, and badge pills use smooth pill (`9999px`) shapes.

```yaml
rounded:
  none: 0px
  xs: 10px
  sm: 14px
  DEFAULT: 16px
  md: 18px
  lg: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is fluid, natural, and unhurried. Interactive hover/focus transitions land in `180ms` with a gentle spring-like ease-out curve, while scroll-revealed editorial blocks enter smoothly over `750ms`. Only `transform`, `opacity`, and subtle `box-shadow` animate.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, assured, human-centered, and clear—combining strategic clarity with approachable studio craft.
- **Capitalisation:** Sentence case for headlines and body copy; Title Case for navigation items and service names; uppercase with `0.8px` tracking for micro section indices (`01 / WHO WE ARE`).
- **Button Labels:** Action-oriented verb phrases (`Start Your Project`, `Explore Our Work`, `Get in Touch`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
