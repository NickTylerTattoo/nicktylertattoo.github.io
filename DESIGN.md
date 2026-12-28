---
version: alpha
name: Nick Tyler Tattoo
description: Brand rules for everything Nick Tyler Tattoo puts out. Near-black, one warm cream, one champagne, Space Grotesk and Space Mono, square corners, two overlapping rings.
colors:
  primary: "#B8A98A"
  ink: "#0A0A0B"
  panel: "#141414"
  panel-2: "#1B1B1C"
  bone: "#F2ECE1"
  bone-dim: "rgba(242, 236, 225, 0.66)"
  bone-faint: "rgba(242, 236, 225, 0.52)"
  body-on-graphics: "#B5ADA2"
  champagne: "#B8A98A"
  champagne-light: "#D6C8A9"
  champagne-dark: "#9A8A68"
  line: "rgba(184, 169, 138, 0.16)"
  line-strong: "rgba(184, 169, 138, 0.34)"
  good: "#93AB86"
  warn: "#C98550"
  urgent: "#C4564A"
  paper: "#F5EFE7"
  paper-panel: "#EDE5DA"
  paper-text: "#1E1C1A"
  paper-accent: "#6F5E3E"
typography:
  wordmark:
    fontFamily: Space Grotesk
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: -0.03em
  headline:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: -0.03em
  body:
    fontFamily: Space Grotesk
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Space Mono
    fontSize: 13px
    fontWeight: 400
    letterSpacing: 0.12em
  button:
    fontFamily: Space Mono
    fontSize: 14px
    fontWeight: 400
    letterSpacing: 0.12em
rounded:
  none: 0px
  full: 9999px
spacing:
  gutter-phone: 18px
  gutter-desktop: 64px
  section-phone: 64px
  section-desktop: 120px
  tap-target: 44px
motion:
  standard:
    duration: 350ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
components:
  button-primary:
    backgroundColor: "{colors.champagne}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 14px 26px
  button-primary-hover:
    backgroundColor: "{colors.champagne-light}"
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.bone}"
    borderColor: "{colors.line-strong}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: 14px 26px
  card:
    backgroundColor: "{colors.panel}"
    borderColor: "{colors.line}"
    rounded: "{rounded.none}"
    padding: 20px
---

# Nick Tyler Tattoo brand file

Read this before building anything branded: a page, a graphic, a carousel, a card, an email, a dashboard.
If another note, skill or script disagrees with this file, this file wins. Change a value here first.

## Overview

A private, one-client-at-a-time tattoo studio on Long Island. Quiet, precise, dark and warm, like fine line work.
Most of the work is fine line, florals, lettering and ornamental, and the brand should feel at home beside it.
One accent color, two typefaces, hairlines, lots of black space. The tattoo photo is always the loudest thing.

## Logo

The permanent logo is two fine overlapping rings over NICK TYLER. Use it anywhere a logo goes, once. Reel covers carry no logo.

- **Files:** Drive, NTT > Brand > Logo. Three versions: Dark-Backgrounds, Light-Backgrounds, Over-Photos (PNG, PDF, SVG).
- **Build:** ring radius 25, centers 26 apart, line 1. NICK TYLER in Space Grotesk 600 at 16.667, no kerning, centered, baseline 52.78 below the ring centers.
- **Color:** champagne `#B8A98A` rings, bone `#F2ECE1` name. On light backgrounds, all ink `#0A0A0B`.
- **On a 1080 x 1350 carousel cover:** ring line 2.16px, ring centers at y 895, name baseline at y 1009, rings at 80 percent and name at 75 percent.
- The website header keeps its small ring mark beside NICK TYLER TATTOO.
- On graphics, don't lay large fine-line rings over a photo behind words. It gets busy and fights the lettering. The homepage film of the dark rings is the one place they sit behind the name.
- The ring mark with the small diamond is for the private events page only.

## Colors

- **Ink `#0A0A0B`** is the background. **Panel `#141414`** and **panel-2 `#1B1B1C`** lift cards off it.
- **Bone `#F2ECE1`** is the only cream. Headlines and main text.
- **Bone-dim** is secondary text. **Bone-faint** is the dimmest text allowed on a page. Nothing people should read goes fainter.
- **Champagne `#B8A98A`** is the only accent: main buttons, the accent word in a headline, labels, the rings. Hover is `#D6C8A9`.
- **Good, warn, urgent** (sage, amber, red) are for dashboards and reports only.
- **Paper colors** are for the light fine line page and light print pieces.

## Typography

- **Space Grotesk** for headlines and body. **Space Mono Regular** for labels, buttons, prices and dates. No third typeface.
- Space Mono Bold fills in its N and M, so labels stay Regular.
- Page headlines are sentence case, 700. Section titles on the homepage drop to 500, and the light fine line page uses 400. Covers and graphics are uppercase, 700.
- The accent word in a headline changes color, not font. No italics.
- **Smallest text on a page or email:** 13px.
- **Smallest text on a graphic:** one thirtieth of the canvas width. That is 36px on 1080 wide and 72px on 2160. It covers every line, footers and fine print too.
- On graphics, no text dimmer than `#B5ADA2`.
- If words do not fit at that size, cut words. Never shrink the type.

## Layout

- Design the phone first, at 375px wide, then widen.
- Side gutters are 18 to 22px on phones, up to 64px on desktop. Content stops at 1280px.
- One idea per section. One clear next step per page.
- A small uppercase label above a heading has to add a fact the heading does not have, like a date, a place or a price. If it only repeats the heading, leave it out.
- No slide counters on carousels.

## Elevation & Depth

Depth comes from panel steps and hairlines. No drop shadows and no glows. The homepage carries a film grain at 3 percent.

## Shapes

Square corners on buttons, cards, inputs, tags and images. Circles are for the rings, small dots and portraits.

## Motion

Short and soft, about a third of a second. Content is visible before any animation runs, and reduced motion settings are respected.

## Voice & Content Strategy

- First person, plain and local. It should sound like Nick talking to a client.
- No em dashes. No hype words.
- Say the brand once per graphic: the name or @nicktylertattoo, not both.
- Leave the location off anything going to people who are already clients.
- Every number is real and comes from its source:
  - **Google reviews:** `<span data-rv="count">` plus `/assets/js/reviews.js`. Never type the count into a page.
  - **Designs available:** `/assets/js/catalog.js`.
  - **Next opening:** the Full Session calendar only.

## Components

- **Main button:** champagne fill, ink text, Space Mono uppercase, square. One per screen.
- **Second button:** hairline outline, bone or champagne text.
- **Card:** panel fill, one hairline border, 20px padding. No cards inside cards.
- **Anything people tap:** at least 44px tall.
- **Finished tattoo photos in carousels:** seamless dark charcoal backdrop, a little lighter behind the subject, darker at the edges.
- **Photos behind words:** black and white, blurred, dark enough that the words sit on flat ground.

## Do's and Don'ts

- Do let one photo carry the piece.
- Do keep champagne rare, so it still means something.
- Don't use purple or blue gradients, or gradient text.
- Don't use emoji in place of icons.
- Don't line up three identical cards because there are three things to say.

## Exceptions Already Approved

- **Reel covers:** cream `#EFE7D8` and champagne `#CBB994`. Three left-aligned lines, headline only.
- **Scheduled client review graphics:** labels at 32px, and the quoted review can drop to 28px, on a 1080 canvas.
- **/fineline:** the light version, using the paper colors.
- **/goldenticket:** its own gold foil.
- **/otaat and /events:** their own serif look (Instrument Serif and DM Sans).
- **Homepage:** a few cards still have 12px corners. New work is square.
- **Older pages:** /custom, /flash, /book and the info pages still carry the earlier cream, `#EDEAE3`. Anything new uses `#F2ECE1`.
- **Concept pieces on the feed:** may be type-only on the paper ground, with a torn champagne highlight, a simple ink line drawing, and one guest typeface when the idea is a letter or a form. Everything else in this file holds.

## Before It Ships

Run this on every page and graphic before it goes out.

1. **Numbers are real.** Reviews, prices, openings and design counts match their source today.
2. **It reads on a 375px phone.** Nothing cut off, nothing scrolls sideways, header included.
3. **Text is big enough and bright enough.** Sizes as above. Contrast at least 4.5 to 1, or 3 to 1 for large headlines.
4. **One clear next step.**
5. **No em dashes, no filler labels, no emoji icons.**
6. **Any logo is the permanent one, once.** Reel covers carry none.
7. **Graphics only:** shrink it to 270px wide. Every word still reads.
