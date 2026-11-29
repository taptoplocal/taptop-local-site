---
version: alpha
name: TapTop Local, Never-Miss System Selling Page
description: >-
  Design system for the TapTop Local marketing site that sells The Never-Miss
  System by TapTop Local. Navy, teal, and orange-gold brand palette. Archivo
  for display type, Inter for body text. Quiet, professional, mobile first,
  built to convert a local business owner to the $300/month subscription.
colors:
  primary: "#0B1127"
  primary-soft: "#141B38"
  secondary: "#4C9DAA"
  secondary-light: "#67CEDC"
  secondary-deep: "#285966"
  accent: "#E5A44D"
  accent-light: "#F4D36B"
  accent-deep: "#B05A29"
  surface: "#FFFFFF"
  surface-mist: "#F2F6F7"
  outline: "#D7DEEB"
  on-primary: "#FFFFFF"
  on-surface: "#1C2233"
  on-surface-muted: "#4A5468"
  nav-text: "#E8EDF5"
  hero-sub: "#D7DEEB"
  footer-text: "#C6CFDF"
  footer-dim: "#8E9BB3"
typography:
  display-xl:
    fontFamily: Archivo
    fontSize: clamp(2.5rem, 6vw, 4rem)
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: -0.015em
  display-lg:
    fontFamily: Archivo
    fontSize: clamp(1.875rem, 4vw, 2.5rem)
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.01em
  display-md:
    fontFamily: Archivo
    fontSize: 1.25rem
    fontWeight: 700
    lineHeight: 1.25
  body-lg:
    fontFamily: Inter
    fontSize: 1.1875rem
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Inter
    fontSize: 0.9375rem
    fontWeight: 400
    lineHeight: 1.55
  label-caps:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0.14em
  price:
    fontFamily: Inter
    fontSize: 1.0625rem
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: 0.01em
rounded:
  sm: 10px
  md: 12px
  lg: 18px
  full: 999px
spacing:
  section-y: 72px
  section-y-lg: 96px
  container-x: 20px
  container-max: 1160px
  card-padding: 28px 26px
  grid-gap: 20px
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.full}"
    padding: 16px 30px
  button-primary-hover:
    backgroundColor: "{colors.accent-light}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.card-padding}"
  card-on-light:
    backgroundColor: "{colors.surface-mist}"
    rounded: "{rounded.md}"
  panel-dark:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
  funnel-stage:
    backgroundColor: "{colors.surface-mist}"
    textColor: "{colors.primary}"
    typography: "{typography.display-md}"
    rounded: "{rounded.sm}"
  funnel-stage-final:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary}"
---

# TapTop Local: Never-Miss System Selling Page

## Overview

One page with one job: sell the subscription to The Never-Miss System by
TapTop Local at $300/month per location. The mode is Persuade. The visitor is
a local business owner, usually on a phone, deciding whether missed calls are
costing enough to fix. Every section moves that visitor one step closer to
the single call to action: subscribe. There is no second call to action.

The visual identity is the locked TapTop Local brand: deep navy grounds,
teal as the working accent, orange-gold reserved for the subscribe action and
the few moments that must be seen first. The page is faceless. Its product
visual is a CSS text-thread panel that shows a missed call becoming a booked
job. No photographs of people, no stock imagery, no invented proof.

## Colors

- **Navy `#0B1127`** is the ground for the header, hero, pricing band, final
  call to action, and footer. It is also the text color of the gold button.
- **Navy soft `#141B38`** fills panels that sit on navy: the text-thread
  panel, the pricing panel, the secondary offer cards.
- **Teal `#4C9DAA`** is the interactive accent: hover borders, funnel
  separators, small markers. **Teal light `#67CEDC`** appears only as a
  translucent edge on dark panels. **Teal deep `#285966`** carries text-level
  accents on light grounds (step numerals, included labels, focus outlines)
  because it holds contrast where teal cannot.
- **Orange-gold `#E5A44D`** is the action color. It is spent on subscribe
  buttons, the final funnel stage, the flagship flag, and focus rings on dark
  grounds, and almost nowhere else. **Gold light `#F4D36B`** is the button
  hover and the price text on navy. **Gold deep `#B05A29`** is price text on
  white only; on the mist surface it fails contrast at 4.45:1 and is never
  used there.
- **Mist `#F2F6F7`** is the light section ground and the card fill on white
  sections. **Line `#D7DEEB`** is the single border color on light grounds.
- Body text is ink `#1C2233` on light grounds and white on navy. Secondary
  text is `#4A5468` on light grounds (about 7:1) and `#D7DEEB` on navy.

## Typography

Archivo carries every heading, the brand name, step numerals, and funnel
stages: a sturdy grotesque that reads as a trades-friendly local business,
not a design studio. Inter carries body text, buttons, and prices; prices
are data, not display. The scale is fixed: display-xl for the one H1,
display-lg for section headings, display-md for card and panel headings,
17px body text at 1.6 line height. Nothing on the page renders under 14px.

## Layout

One container, 1160px maximum, equal left and right edges at every width.
Sections alternate navy, white, and mist so the rhythm is visible without
decoration. Section padding is 72px, rising to 96px at 960px and up. The
hero is two columns at 960px and up (copy to 640px, thread panel 380px) and
stacks on phones with the panel under the copy. Anchored sections carry an
84px scroll margin so headings never land under the 72px sticky header. On
mobile a sticky subscribe bar sits at the bottom of the screen with
safe-area padding, and the body reserves space for it.

## Components

- **Subscribe button.** Gold pill, navy Inter 800 text, 16px by 30px
  padding. Hover lightens to gold light; press moves it 1px down. It is the
  only button style that asks for money, and every instance points to the
  same Square checkout link.
- **Text-thread panel.** Navy soft panel, teal-tinted border, a small caps
  header line, four message bubbles (business in teal deep, caller in
  white), and a gold-outlined closing chip that reads as the booked result.
  Type and color only; it is exposed to assistive technology as one labelled
  image.
- **Cards.** One family: 12px radius, 1px line border, no stacked
  treatments, no colored top borders. White on mist sections, mist on white
  sections. On pointer devices a hover lifts the border to teal with a soft
  shadow; touch gets no hover.
- **Steps.** The numeral is type, not a badge: Archivo 800 at 1.75rem in
  teal deep over a 3px gold rule.
- **Funnel.** Five stages in a row that wraps on small screens: Calls,
  Missed, Texted back, Conversations, Booked. The first four sit on mist;
  Booked sits on gold. The counting rule is printed under the row in plain
  words.
- **FAQ.** Native details and summary elements, styled to the card family,
  so answers open with no script and stay keyboard accessible.

## Motion

Quiet and rare, per the audience. Buttons and links transition color in
150ms with a strong ease-out curve; buttons press down 1px. Nothing fades in
on scroll, nothing parallaxes, nothing loops. Smooth scrolling applies only
when the visitor has not asked for reduced motion; under reduced motion all
transitions are removed.

## Accessibility

Every interactive element shows a 3px focus outline: gold on dark grounds,
teal deep on light grounds, offset 3px. A skip link is the first element in
the body. Touch targets are at least 48px. Text contrast is at least 4.5:1
everywhere it is set; the two known traps are gold deep on mist (fails, so
prices sit on white or navy) and light note text over the hero gradient's
teal end (the gradient keeps teal to a corner glow, and note text uses the
brighter hero-sub token).

## Do's and Don'ts

- Do repeat the subscribe call to action after every value section, and keep
  it sticky on mobile.
- Do print the booked-counting rule on the funnel: a click or a reply alone
  never counts.
- Do not invent testimonials, reviews, client counts, revenue numbers, or
  guarantees. The page sells the mechanism and the math, not proof it does
  not have.
- Do not name a client, and do not label the product with a single industry.
  The positioning is universal for any local business.
- Do not use a second button style to ask for anything. Secondary one-time
  services are listed as plain cards under the pricing panel, with no
  buttons of their own.
- Do not use long dashes in copy. Simple punctuation only.
