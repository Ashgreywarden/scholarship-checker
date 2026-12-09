---
name: ScholarPath
description: Lavender serif headlines on indigo black. A dark theme of rows under hairlines, flat square verdict stamps and quotes hung from a rose mark; no boxes.
colors:
  brand: "#b3abff"
  brand-dark: "#cfc9ff"
  brand-light: "#1d1b2c"
  accent: "#f2a4bb"
  accent-dark: "#e27f9d"
  margin: "#ff8d9d"
  paper: "#13121b"
  ink: "#f2eff9"
  muted: "#aaa5bd"
  line: "#312e42"
  status-green: "#8fdcb0"
  status-greenBg: "#17302a"
  status-amber: "#f3cf7c"
  status-amberBg: "#3b2f12"
  status-red: "#ff9c9c"
  status-redBg: "#3d1a20"
  status-grey: "#b5b0c6"
  status-greyBg: "#27253a"
  status-blue: "#93d3ea"
  status-blueBg: "#142c37"
typography:
  display:
    fontFamily: "Rozha One, Mukta, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 2rem + 3vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0em"
  headline:
    fontFamily: "Rozha One, Mukta, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0em"
  title:
    fontFamily: "Rozha One, Mukta, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "0em"
  body:
    fontFamily: "Mukta, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Rozha One, Mukta, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.375
    letterSpacing: "0em"
rounded:
  none: "0px"
  sm: "4px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  band: "80px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.paper}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.brand-dark}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.brand}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.paper}"
  field:
    backgroundColor: "{colors.brand-light}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 16px"
    height: "48px"
  stamp:
    backgroundColor: "{colors.status-greenBg}"
    textColor: "{colors.status-green}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "8px 16px"
    height: "44px"
  chip-filter-selected:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.paper}"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "8px 8px 4px"
    height: "44px"
  nav-link-active:
    backgroundColor: "transparent"
    textColor: "{colors.brand}"
  band-wash:
    backgroundColor: "{colors.brand-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "48px 16px"
  lettering:
    backgroundColor: "transparent"
    textColor: "{colors.brand}"
    typography: "{typography.display}"
---

# Design System: ScholarPath

## Overview

**Creative North Star: "The Night Notice Board"**

ScholarPath is a dark board read at night: lavender serif headlines on indigo black, a slightly lighter indigo wash where the hero sits, and everything else laid out as rows under hairlines. The one display face, Rozha One, is a high-contrast Devanagari-and-Latin serif, so headlines, buttons, nav links and painted verdict words all carry the same lettered voice; Mukta does the reading. Small marks (numerals, icons, the quote mark a rule hangs from) are rose, so the eye finds the structure before it reads the text. This is a replacement world, built after the blue-ink-on-paper look and the painted-signboard experiment; nothing of either palette survives, and it is not seeded from a catalog world.

The density is calm and the hierarchy is loud. There is one filled button per screen, lavender with dark text, and it is the only object painted solid lavender. Content never sits in boxes: a result is a row under a single lavender rule at 40%, a form is a section under the same rule, rows inside are divided by a hairline, and quotes are indented under an oversized rose quote mark. The surface is flat at every depth; depth is only ever a step from indigo black to the indigo wash. Students arrive on budget Android phones, so contrast is high, type is large, every control is at least 44px tall, and no status relies on colour alone.

The system refuses the category's arrangement: no hero split beside a device, no grid of rounded scheme cards, no gradient, no drop shadow, no glassy surface, no light mode.

**Key Characteristics:**
- Dark ground: indigo black with the hero on a lighter indigo wash; `color-scheme: dark`.
- One lavender fill per screen: the primary action. Headlines and the wordmark are lavender text.
- Rose for small marks only: numerals, icons, the quote mark; bright rose when a quote is flagged.
- No boxes: rows under hairlines and a single lavender rule to open a section.
- Verdicts and deadlines are flat square stamps, each with a word and an icon.
- Rozha One and Mukta, both covering Latin and Devanagari.
- One authored motion: the hero headline paints in once on load; the rules panel slides open.

## Colors

A dark palette of two indigos, one lavender, two roses and an ivory, with five dim status tints behind bright status words.

### Primary
- **Lavender** (`brand`): headlines, the wordmark, the one filled button, the active nav underline, text links, the progress stripe fill, the amount in a result row, selected filter chips and radio rows, the step markers in the profile rail, the rule that opens a section (at 40%), the caret and the scrollbar thumb.
- **Lavender, lit** (`brand-dark`): the primary button on hover. Despite its token name it is the lighter of the two.
- **Indigo Wash** (`brand-light`): the hero band and footer ground, the fill of fields, and the chart tooltip. One step lighter than the page.

### Secondary
- **Rose** (`accent`): small marks only: the step numerals in the hero strip, the check and lock icons beside the proof lines, and the focus ring.
- **Rose, deep** (`accent-dark`): the oversized quote mark a quote hangs from.

### Tertiary
- **Bright Rose** (`margin`): the quote mark of a quote that could not be verified, and the closed and closing-soon series in the coverage charts.

### Neutral
- **Indigo Black** (`paper`): the page ground, the header ground, and the text colour on lavender fills. Also the browser theme colour.
- **Ivory** (`ink`): body text, headline text where not lavender, nav links at rest, chart axis labels.
- **Dim Ivory** (`muted`): secondary text, hints, quote bodies, the lead paragraph under the hero headline, the footer disclaimer.
- **Hairline** (`line`): the rule between rows, under the header, between documents, the rail joining rule rows, the chart grid, field and chip borders at rest.

### Status paints (verdict and deadline words)
Each stamp is a dim tint behind a bright word of the same hue, and the word is always accompanied by an icon: green (`status-green` on `status-greenBg`) for Likely eligible, Open and Rule met; amber (`status-amber` on `status-amberBg`) for Can't tell, Closing soon and Not counted; red (`status-red` on `status-redBg`) for Not eligible, Closed and Rule not met; grey (`status-grey` on `status-greyBg`) for Old cycle, No closing date and Also check; blue (`status-blue` on `status-blueBg`) for Passes the rules we can check. The grey tint is also the progress track and the chart hover cursor.

### Named Rules
**The One Lavender Fill Rule.** On any screen exactly one object is painted solid lavender: the primary action. Lavender may be text, an underline or a hairline; it is a fill only on the primary button, a pressed chip and the step markers.

**The Rose Mark Rule.** Rose is never a fill behind text and never a headline. It marks: numerals, icons, the quote mark, the focus ring.

**The Word and Icon Rule.** A status colour never carries meaning on its own; every stamp and every rule marker has a word and a glyph.

## Typography

**Display Font:** Rozha One (with Mukta, then system sans)
**Body Font:** Mukta (with system-ui, Segoe UI, sans-serif)

**Character:** Rozha One is a high-contrast display serif drawn for Devanagari and Latin together, used at its single weight for every headline, button, stamp, nav item and numeral; on the dark ground its thin strokes read as lettering, not as print. Mukta (Ek Type) is a quiet humanist sans for reading. Both are loaded with Latin and Devanagari subsets via next/font, a requirement so that a Hindi version keeps the same voice. Nothing is set in caps or tracked out.

### Hierarchy
- **Display** (400, 2.75rem on phones rising to 4.5rem on desktop, line-height 1.05): the hero headline only, lavender, painted in on load.
- **Headline** (400, 1.875rem to 2.25rem, line-height 1.25; 2.25rem to 3rem on the coverage page): page titles on Operate routes and scheme names in result rows; the wordmark at 1.875rem.
- **Title** (400, 1.5rem, line-height 1.25): section headings ("Your best matches", "More scholarships"), hero step names, the current step title in the profile form. The same face at 1.125rem to 1.25rem sets buttons, nav links, filter chips and expanders; at 2.25rem it sets the rose step numerals; at 3rem the coverage totals (tabular figures).
- **Body** (400, 1rem, line-height 1.625): all reading text. Lead copy under headlines is 1.125rem to 1.25rem; hints, quotes and metadata are 0.875rem. Form controls never drop below 16px. Reading measure is capped at about 65ch.
- **Label** (400 Rozha One, 0.875rem, line-height 1.375, sentence case): the painted word inside a stamp.

### Named Rules
**The One Weight Rule.** Rozha One is used at 400 only. Hierarchy comes from size and colour, never from a bolder cut, caps, or letter-spacing.

**The Lettered Word Rule.** Anything that acts (buttons, nav, chips, expanders) and anything that judges (verdict and deadline stamps, readiness lines) is set in Rozha One. Explanation is set in Mukta.

## Layout

The page is a vertical stack of full-bleed bands on indigo black. A band is edge-to-edge colour (`band`) with its content held in a centred measure (`band-inner`: max-width 72rem, horizontal padding 16px, 24px from 640px, 32px from 1024px). Operate routes use the same measure as a single `page` with 32px vertical padding (48px from 640px).

The landing's first viewport is one indigo-wash band from under the header to roughly 70% of the viewport height: a two-column grid at 1024px and above (1.25fr headline column, 0.75fr step strip, 64px gap, 80px vertical padding), collapsing to one column with 40px gaps and 48px padding on phones, where the step strip follows the button as a full-width list divided by lavender hairlines at 30%. Below it the disclaimer line and the coverage link sit side by side from 640px.

Results and the profile form are single columns of rows: each result opens with a lavender rule at 40% and carries 20px to 24px of padding; the profile form puts a 250px step rail beside the form from 1024px. The coverage page is the one place a grid appears: four totals in a row from 1024px (two from 640px), each under its own rule, and two chart sections side by side. Vertical rhythm uses the 8px scale: 8px between related lines, 16px to 24px between groups, 32px to 48px between sections, 80px of air inside the hero band. The header is a 56px band on indigo black under a hairline, wordmark left and two nav links right; it wraps on narrow phones.

Touch targets are at least 44px tall (`min-h-11`); buttons and fields are 48px.

## Elevation & Depth

There are no shadows. `--shadow-card` is `none`, and no component elevates or glows on hover or focus. Depth is read from two indigos only: the page is indigo black, and the hero band, footer, fields and chart tooltip step up to the indigo wash. Beyond that, structure is drawn with rules: a lavender rule at 40% opens a section, a hairline separates rows, and a vertical hairline rail joins rule rows into one list.

### Named Rules
**The Two Indigos Rule.** Depth is one step, from indigo black to indigo wash, and never more. No `box-shadow`, no blur, no translucent surface, no backdrop filter, no gradient.

## Shapes

Edges are square. Bands, rules, quotes and rows have no radius at all. Buttons, fields, stamps, filter chips and the 36px squares that hold a rule's result icon or a profile step number carry a barely-there 4px corner (`rounded-sm`); nothing is a pill, and the system has no 8px, 12px or 16px corners on components. Edges are hairlines, not strokes: the secondary button, fields and chips use a 1px to 2px hairline that turns lavender on focus, hover or selection; the primary button has no border at all. Quotes have no border; they hang from an oversized quote mark. The two round shapes are incidental: the 12px legend dots in the coverage tables and the 6px rounded ends of chart bars.

## Components

### Buttons
Flat lavender rectangles with dark text; confident, large, and never more than one filled per screen.
- **Shape:** near-square (4px radius), no border, 48px minimum height, 12px 20px padding, Rozha One at 1.125rem (1.25rem on the hero button).
- **Primary:** lavender fill, indigo-black text, optional trailing lucide icon at 17-22px.
- **Hover / Focus:** hover lightens the fill to lit lavender (`brand-dark`) over a colour transition; focus is the global 3px rose outline offset 3px. No lift, no shadow.
- **Disabled:** 60% opacity, not-allowed cursor; the label changes to say why ("Applications closed").
- **Secondary:** same shape with a transparent fill, 1px lavender border and lavender text; on hover it fills lavender with dark text. Used for Back, Clear filters, Review my profile.
- **Text link:** lavender, semibold Mukta, 2px underline at 50% lavender offset 4px, solid on hover, 44px tall; used for secondary navigation ("Read official source", "Edit my profile").

### Chips
Filter toggles in the results list, drawn like small outlined buttons.
- **Style:** transparent fill, 2px hairline border, ivory text in Rozha One, 4px radius, 44px tall, 8px 16px padding.
- **State:** hover turns the border lavender; selected (`aria-pressed`) fills solid lavender with dark text. A "Clear" text link appears when any chip is selected.

### Cards / Containers
There are none. What a web app would box is a section under a rule (the `.card` class name survives in code, but it is only a 1px lavender top rule at 40%).
- **Corner Style:** none.
- **Background:** inherits the band it sits on.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px lavender rule at 40% opens a section; hairline (`line`) separates the rows inside it.
- **Internal Padding:** 20px to 24px below the rule; rows inside carry 12px to 16px vertical padding.

### Inputs / Fields
- **Style:** indigo-wash fill, 1px hairline border, 4px radius, 48px minimum height, 12px 16px padding, 16px Mukta text in ivory, dim-ivory placeholder. Labels sit above in semibold; hints below the label in 0.875rem dim ivory; "(optional)" in regular weight.
- **Focus:** border turns lavender, plus the global 3px rose outline.
- **Error:** message in `status-red` below the field, 0.875rem; storage warnings in `status-amber`.
- **Radio / checkbox rows:** options are rows with a 2px bottom rule (hairline at rest, lavender and semibold when selected); native controls at 20px with `accent-color` lavender.
- **Progress:** a stripe, 8px tall, grey-tint track (`status-greyBg`) with a lavender fill, labelled "Step n of m" above in lavender semibold. On desktop a step rail lists the steps beside the form: 36px square markers, lavender fill with a tick when done and lavender fill with the number when current (the two states share one look as built), a hairline outline when ahead.

### Navigation
- **Style:** a 56px band on indigo black under a hairline. The wordmark is Rozha One at 1.875rem in lavender. Links are Rozha One at 1.125rem in ivory with a 4px bottom border: transparent at rest, hairline on hover, lavender border and lavender text when current (`aria-current="page"`). A skip link appears as a lavender block at the top left on focus. The paste-a-notice tool is not in the nav.
- **Mobile:** the wordmark and links wrap onto two lines inside the same band; no drawer.
- **Footer:** an indigo-wash band (`.band-ink`, identical to `.band-wash`) with the wordmark in lavender Rozha One and a one-line disclaimer in dim ivory.

### Stamps (signature)
A verdict or deadline painted as a word: flat, square-cornered, a dim tint behind a bright word of the same hue, Rozha One at 0.875rem, 4px 10px padding, 4px radius, with a 16px lucide icon before the word. Nine stamps exist (Likely eligible, Passes the rules we can check, Open, Closing soon, Can't tell, Not eligible, Closed, Old cycle check portal, No closing date). Stamps never animate and never appear without their word.

### Lettering (signature)
The hero headline and the wordmark: Rozha One in lavender (`lettering`), no shadow or offset. The hero copy paints in once on load with a left-to-right clip-path wipe over 700ms on an ease-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`), skipped entirely under reduced motion.

### Result row (signature)
One scholarship, as a row under a lavender rule, not a card: stamps first, then provider and state in dim ivory, the scheme name in Rozha One at 1.5rem to 1.875rem, the amount in lavender semibold on the right, the plain-language reason and its hanging quote, the one primary button ("Apply on official portal") beside a text link to the source, and an expander in lavender Rozha One. Opening the row slides a rules panel in (180ms fade and 6px rise) beneath a hairline, where each rule is a 36px tinted square (status tint and icon, 4px corner) on a vertical hairline rail with its label, result word, explanation and quoted rule. Warnings ("Quote not found in your text. Not counted.") are amber semibold with a 16px triangle icon.

### Quotes (signature)
The official rule, quoted character for character, set in 0.875rem dim ivory and hung from an oversized quote mark (`painted-quote`): a 3rem bold Mukta opening quote in deep rose, absolutely placed at the left with the text indented 32px. The mark turns bright rose (`painted-quote-flagged`) when the quote could not be verified against the source. Quotes have no border and no background.

### Coverage charts
Recharts bars on the dark ground: hairline grid, ivory category labels, dim-ivory axis figures, tooltip on the indigo wash with a hairline border, bars with 6px rounded ends and no animation. Series colours reuse the status paints (green, blue, amber, bright rose, lavender, grey) plus three chart-only values for state, foundation and old-cycle series that are not theme tokens.

## Do's and Don'ts

### Do:
- **Do** keep the ground indigo black and step up to the indigo wash only for the hero band, footer, fields and tooltips.
- **Do** give each screen exactly one lavender filled button, the primary action; everything else is an outlined secondary or a lavender text link.
- **Do** separate content with rules (a lavender rule at 40% to open a section, a hairline between rows) instead of enclosing it.
- **Do** set every acting or judging word (buttons, nav, chips, stamps, readiness lines) in Rozha One at 400, and everything that explains in Mukta.
- **Do** use rose only for small marks: numerals, icons, the quote mark, the focus ring.
- **Do** pair every status colour with its word and a lucide icon; stamps are flat, square-cornered, and never pills.
- **Do** quote the rule next to the verdict, hung from the deep-rose quote mark, bright rose if unverified.
- **Do** keep form text at 16px or larger, targets at 44px or taller, and the rose 3px focus ring on everything focusable.
- **Do** load both typefaces with the Devanagari subset so Hindi copy can share the same voice.

### Don't:
- **Don't** put content in cards, panels or boxes, or arrange schemes in a grid of same-size tiles.
- **Don't** cast a shadow, blur anything, add a glow, or use a translucent or glass surface.
- **Don't** use pills, 8px-plus corners on components, gradients, a light mode, or either palette this world replaced.
- **Don't** fill anything with rose, or set a headline in rose; don't add colours beyond the two indigos, lavender, the roses, ivory and the five status tints.
- **Don't** animate verdict words, stamps, or anything other than the hero headline's single paint-in and the rules panel's short slide.
- **Don't** set Rozha One in caps, in a heavier weight, or tracked out; don't use Mukta for a button or a stamp.
- **Don't** split the hero beside a device mock-up or put scheme counts on the landing page.
