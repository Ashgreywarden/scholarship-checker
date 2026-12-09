---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/results/page.tsx","app/profile/page.tsx","app/notice/page.tsx","app/coverage/page.tsx"]
---

# Surface brief: landing (app/page.tsx) and the shared world

Scope: the landing page (Persuade) plus the shared chrome and components every route uses: header, results list, profile form, notice checker, coverage, application check. Related routes are Operate; they inherit the world at reduced energy.

Audience and job: first-generation, low-income Indian students on budget Android phones, often forwarded a scheme on WhatsApp, asking "does this apply to me?" Action: start the profile. Proof: the official rule, quoted, next to every verdict. Constraints: no scheme counts on the landing page; never "you will get it"; the notice tool stays out of the main nav; databank is read-only.

Chosen direction and memorable moment: the painted signboard. The memorable thing is the hero band: bottle-green enamel with the headline in signpainter lettering, yellow with a red offset shadow, painted in once on load.

Unresolved: Hindi copy (fonts chosen to allow it); a real logo mark.

## Direction contract

THESIS: ScholarPath is a signpainter's board, not a web app: flat enamel bands stacked down the page, bold brush lettering, every verdict painted as a word. It refuses the category's arrangement of a hero split beside a device and a grid of rounded scheme cards.

OWN-WORLD: Bottle-green enamel #0f5a3c as the ground of every major band, whitewash #f6f1e6 between them, chrome-yellow #f3c13a for the one action and the lettering, signal red #c8352b for "not eligible" and the lettering's offset shadow, ink #16201b for text. Display: Yatra One (Indian signboard lettering, Latin + Devanagari). Body: Mukta. Buttons are flat yellow rectangles with ink text and a 2px ink edge. Verdict and deadline badges are flat painted rectangles, not pills. Results are rows under hairline ink rules; nothing is a card. Quotes hang from an oversized painted quote mark. Progress is a painted stripe.

STORY: A student lands, reads "Find scholarships that may fit you" as a painted sign, understands within seconds that rules are quoted and answers stay on the phone, and taps the one yellow button to start the profile. On results they scan painted verdict words down a ruled list, open a row to read the quoted rule, and leave for the official portal.

FIRST VIEWPORT: Full-width green band from under the header to roughly 70% of the viewport. Left two-thirds: headline in Yatra One at 4.5-6rem, yellow with a 4px red offset shadow, over one line of whitewash subcopy; beneath it the yellow "Find my scholarships" button (primary action) and two short proof lines in whitewash with icons. Right third on desktop: the three steps painted as a vertical strip of numbered lines in yellow and whitewash, divided by painted hairlines; on phones the strip follows the button as a full-width band. Below the green band, a whitewash band with the "A match is a starting point" line.

FORM: the painted signboard, position 6 of 7 on the grounded list (notice board, office memorandum, NCERT textbook, Employment News classifieds, bank passbook, painted signboard, WhatsApp forward). seed:cd243b5c51e2296e

Signature interaction and motion: the hero lettering paints in once on load (a left-to-right clip-path wipe, 700ms, ease-out, skipped under reduced motion). Opening a results row slides its rules panel down; verdict words do not animate.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
