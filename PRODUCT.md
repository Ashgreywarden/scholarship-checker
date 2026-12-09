# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: first-generation, low-income students in India, at undergraduate or postgraduate level, mostly on budget Android phones and often outdoors or on slow connections. The typical trigger is a scholarship message forwarded on WhatsApp, or a college notice, and the question "does this apply to me?" They distrust paid consultants and aggregator sites.

Secondary (confirmed): college scholarship cells and counsellors who help many students at once.

## Product Purpose

ScholarPath turns a student's short profile (state, category, income, course, year, marks, and a few optional answers) into a list of scholarships they are likely eligible for, with the official rule quoted next to each verdict, whether the scheme is open, closed or from an old cycle, and a link to the official portal. It also reads a pasted notice and compares its rules with the profile, lists what could get an application rejected, and can search the web for schemes outside its data bank. Success is a student applying to a scheme they actually qualify for, before the deadline, with the right documents.

## Positioning

Every verdict comes from code checking the published rule, and the rule is quoted. AI (Gemini via OpenRouter) only ranks, explains, reads pasted notices and searches the web; it can never change a verdict, add a scheme or invent a rule. Every quote the AI produces is verified character for character against the source by code. ScholarPath never says "you will get it": the wording is "Likely eligible by the published rules. Confirm on the official portal."

## Operating Context

- Students arrive from WhatsApp forwards, college notices, NSP (scholarships.gov.in), state portals and foundation sites.
- Documents in play: income certificate (tehsildar-issued, under a year old), caste/category certificate in the student's own name, domicile certificate, marksheets, admission proof, Aadhaar-seeded bank account for DBT payment, institute verification by a nodal officer.
- Deadlines matter: NSP 2026-27 closed for students on 31 Oct 2026; many official pages still show last year's dates.
- Hackathon origin: ForgeX AI Hackathon, Mesa School of Business. Deployed at https://scholarship-checker-six.vercel.app.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind v4 (CSS-first theme in app/globals.css), lucide-react icons, recharts on the coverage page, vitest.
- Data bank: `databank/schemes/*.json`, 105 schemes (100 domestic shown, 5 abroad hidden). The databank directory is read-only for design work.
- Profile is saved in the browser (localStorage), sent to the server to check rules and not kept. Gender, disability and optional community ticks are never sent to the AI.
- The paste-a-notice tool (/notice) stays out of the main navigation; it is linked only at the bottom of results: "Got a scholarship message on WhatsApp? Check it here."
- No scheme counts on the landing page.
- Live web search results are labelled "Possible match", never "Eligible"; most official pages cannot be verified automatically.
- Verdict vocabulary: Likely eligible / Can't tell / Not eligible / Passes the rules we can check. Deadline vocabulary: Open / Closing soon / Closed / Old cycle, check portal / No closing date.
- Terminology to keep: "data bank", "rule checker", "official portal", "Check my application".

## Brand Commitments

- Name: ScholarPath. No logo asset beyond a lucide "Route" glyph.
- Voice: plain, sentence case, no hype, no promises. Errors say what went wrong and what to do.
- User-stated visual constraints (December 2026): a new theme colour, replacing the blue-ink palette; no boxes (content is not to be chopped into same-size cards); must not read as generic or AI-generated.

## Evidence on Hand

- Real scheme data with quotes from official pages (databank/).
- A demo notice at fixtures/demo-notice.txt (fictional foundation, labelled as such).
- Public figures cited in the pitch deck: Lok Sabha Unstarred Q. 2447 (central scholarships paid out 2024-25); NSP presentation on the Assam government site (23% of verified applications sent back, 4.88 lakh rejected).
- No testimonials, no partner colleges, no measured time-saved figures. Do not fabricate any.

## Product Principles

1. The rule, quoted, beats any summary of it.
2. Code decides; AI explains. Never let the interface suggest otherwise.
3. Say "Can't tell" rather than guess, and say why.
4. Ask only what decides eligibility; keep sensitive answers optional and away from the AI.
5. Point to the official portal for every action; never stand between the student and the provider.

## Accessibility & Inclusion

Budget Android phones, sun glare, slow networks: 16px minimum form text, visible focus, no reliance on colour alone for verdicts (every badge carries a label and an icon). Fonts must cover Devanagari for a planned Hindi version.
