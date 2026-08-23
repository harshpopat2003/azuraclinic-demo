# Azura Clinic — concept site

A demo site built for **Azura Clinic** (Healing Touch Clinics LLC), a specialist
dermatology, laser and aesthetic clinic in Sarooj, Muscat. Pitched against their
live site at [azura-clinic.com](https://azura-clinic.com/).

Not affiliated with or authorised by the clinic — this is a speculative concept
for a client pitch.

```bash
npm install
npm run dev     # http://localhost:3000
```

## Stack

Matches `demo-websites/55Coffee_Beyond`:

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Styling | Tailwind CSS v4 (`@theme` tokens, no config file) |
| Motion | GSAP 3 + ScrollTrigger + SplitText, via `@gsap/react` |
| Scroll | Lenis, driven from the GSAP ticker |
| Type | Outfit (display) · Inter (body) · Instrument Serif (accent italic) |

## What this changes about the live site

The pitch isn't "the same site, prettier". Four things are structurally
different:

**1. Treatments are found by concern, not by device name.**
The live site lists 28 treatments alphabetically, which assumes the visitor
already knows that "Endolift" is the thing they want. Nobody arrives knowing
that — they arrive saying *"my skin breaks out"*. `Concerns.tsx` maps the same
28 treatments onto the five sentences people actually say.

**2. The booking form composes a real WhatsApp message.**
There's no backend and no fake submit. `Book.tsx` builds a pre-filled
`wa.me` deep link carrying the name, concern and preferred time, so reception
receives a structured enquiry. In Oman that's how clinic bookings actually
happen — the demo path and the production path are the same path. Nothing
leaves the device until the visitor taps send.

**3. The devices are explained.**
Patients get told "Fotona" or "Splendor X" with no way to know what that means.
`Technology.tsx` says what each of the eight platforms does and why it's in the
building — including why Splendor X is the reason hair removal is safe on
deeper Fitzpatrick types.

**4. The visit is described before it's sold.**
`Visit.tsx` names all five steps with durations. Aesthetic clinics lose more
bookings to uncertainty than to price. `Clinic.tsx` then shows the building
— most clinics in Muscat are a floor in a tower, and Azura's restored villa
is a real differentiator that the live site never shows you.

## Motion

Everything scroll-driven runs off **one** Lenis instance feeding ScrollTrigger
from the GSAP ticker (`lib/motion.ts`). Components never touch Lenis or
ScrollTrigger directly — they call primitives from `useGSAP()` and let the
scope handle cleanup.

The 3D is real 3D: one `perspective` per scene (`.scene-3d`) with layers placed
at actual `translateZ` depths, so they share a vanishing point instead of being
stacked parallax divs.

- **Hero** — five-layer 3D stage (bloom → floor grid → ring → clinicians →
  credential chips) with pointer-tracked parallax per layer.
- **Technology** — pinned coverflow. Each card's `rotationY` is derived from its
  distance to a focal line, computed once per frame on the ticker rather than
  through eight separate ScrollTriggers.
- **Visit** — sticky cards that tip back on X and dim as the next one arrives.
- **Cards** — `tilt3d()` drives independent per-axis springs via `quickTo`, so
  fast cursor movement retargets instead of jumping.

Curves and durations come from the `animate` skill's tables — nothing
hand-rolled. `prefers-reduced-motion` and `prefers-reduced-transparency` are
handled in every primitive, and pointer effects are gated behind
`(hover: hover) and (pointer: fine)`.

The two scroll-hijacking scenes are deliberately separated in `page.tsx` so the
page never grabs the scrollbar twice in a row.

## Content

Everything in `lib/content.ts` is sourced from azura-clinic.com — the 28
treatments, the team and their titles, the device inventory, MOH Licence No.
5087, and the Oman CX Forum awards (2025 and 2026). Nothing clinical is
invented.

**Reviews are real.** The rating (4.8), the count (1,052) and all six
quotes come from the clinic's public Google Business listing, captured
23 August 2026. Quotes are verbatim, trimmed only where an ellipsis marks
it — never reworded. Two things before launch: confirm the clinic is
happy to feature those specific named patients, and re-pull the count,
because it climbs.

## Assets

`public/assets/` — the clinic's own imagery, nothing stocked:

- **Logo** — the official artwork. The blue lockup was extracted from the
  PNG embedded inside `Azura-Clinic.svg` (that file is a raster wrapper,
  not real vector); the white one is the clinic's white export. Both are
  padded onto the same 558×178 canvas so the nav can cross-fade between
  them without the mark shifting.
- **Treatments** — one photograph per treatment, pulled from
  azura-clinic.com. These are the same creative the clinic posts to
  Instagram: blue gradient frame, logo watermark.
- **Team** — all ten portraits, cut out on pale-blue plinths.
- **Building** — two exterior shots of the villa from the Google listing.
- **Award** — the 2026 CX ceremony photograph.

Instagram itself is behind a login wall and returned no post media.

## Structure

```
app/
  layout.tsx        fonts, metadata, MedicalClinic JSON-LD
  globals.css       design tokens, type ramp, materials, 3D utilities
  page.tsx          section order
components/         one file per section + Nav, Loader, ActionBar, Logo
lib/
  content.ts        all clinic data
  motion.ts         Lenis + GSAP primitives, incl. the 3D helpers
```

## Before this goes live

- Confirm the six named Google reviewers can be featured, and re-pull the
  review count.
- Point the booking WhatsApp number at whichever line reception actually
  monitors (currently the main clinic number).
- Confirm every treatment description with the clinical team — the copy
  paraphrases the live site and should be signed off by a dermatologist.
- Add Arabic. The clinic serves an Arabic-first market and the live site is
  bilingual; this concept is English-only.
