# Portfolio site

Static site, live at https://santiagolabarca.vercel.app. Vercel login **`slabarcaf`**, team
`santiagos-projects-9ae9cb3c`, project `portfolio`. NOT `santiagolabarca-2093` (the login his
Chrome is usually signed into — it can't see this project). Pushing to `main` deploys (~30s).
Deployment Protection is OFF on purpose: recruiters must open it without a Vercel login.

- Edit copy only in `content.js`. Strings starting with `TODO` render with a dashed outline;
  grep for `TODO` before deploying.
- Page flow (redesign 2026-10-28, "draft B: bold dark"): intro (4-line bio with hover/tap tips: bio.line1, bio.line2, the lens's line2, bio.line3)
  → photo strip → journey (one stop per screen, `journey` in content.js; "Open the story" lists
  that stop's `results`, or the ids in its `story` list, in that order) → What I build → Off the clock + random-facts
  deck (`facts`) → Contact. Photo slots hold `PHOTOS.<name>` ({src, alt, pos}) from
  `assets/photos/` (resized, metadata stripped); a slot still labeled `TODO photo:` is not rendered.
  A stop's `photo` can be a list (Haas: logo above the S3 photo); `logo: true` (+ optional `bg`)
  shows the whole image, uncropped. BTG, Xepelin and Haas show logos; Consorcio has none on
  purpose. The "All the numbers" table was removed 2026-12-14 at Santiago's request (lens
  `order` is now unused).
- Experience data: `companies` and a flat `results` list (each result has one `theme` and one
  `company`). On 2026-12-14 Santiago lifted the old "CV only" rule after a fact-check by his
  career Project: the site now also uses <1% 90+ day delinquency, Agora's 80%+ share, SEA's 2×
  headcount at flat payroll-to-revenue, and Xepelin's $30M Series A → $111M Series B. Settled
  facts: Agora ~$1M (not $1M+), Series B $111M, SEA $10M is *potential*, the SEA automation was
  "top-ranked" (not "first"), he lived in Mexico City. Don't claim Sydney user counts (fewer than
  5). No aggressive wording ("lying" etc.). His CV PDF in assets/ may still say "unlocking $10M"
  and "over $1M" until he updates it. The Haas stop is about the MBA as a whole (SEA, S3 and
  Sydney weigh the same), per his edits doc of 2026-12-14; SEA title everywhere is
  "Consulting Intern, Strategy & Business Operations"; "Chile's first" at Consorcio is confirmed.
  `facts` came from his own "25 random things" list (2026-10-28); the partner-related items were
  left out on purpose.
- Four versions by link, behind opaque keys (`lensKeys` in content.js): `/k7q2` ops/BizOps,
  `/m3xd` strategy/consulting, `/f9tw` founder/startups, `/d4ph` AI deployment (added 2026-12-14;
  agent strategist / FDPM roles at Sierra, Decagon, Cresta); `/` and unknown keys get the default.
  A lens changes the eyebrow, the third bio line (`lens.line2`) and which journey stop opens ("Start here"). `vercel.json` rewrites any one-segment path to index.html, so asset paths in
  index.html must stay root-absolute (`/app.js`). `?lens=<name>` overrides for testing.
- Positioning: strategy first, "builder" second. Project copy is written for a strategy
  interviewer (problem → diagnosis → fix → result), tech detail lives under "Under the hood".
- Dark theme is the default regardless of OS setting; light only via the toggle.
- No résumé download on purpose (removed 2026-12-14): Santiago tailors his CV per application
  and doesn't want one version public. Don't add a PDF back. Old copies still exist in git history
  and in old Vercel deployment URLs.
- Local preview: launch config "portfolio" (`npx serve -s`, port 4322; `serve.json` turns off
  clean URLs). `-s` mimics the Vercel rewrite, so `localhost:4322/k7q2` works. Design drafts go
  in `drafts/` (gitignored, never deployed).
- Voice assistant: `voice.js` + the `voice` entry in `content.js` (labels, pop-up text, default engine). A small toast appears when the visitor reaches the first journey stop (once per visit, sessionStorage "voice-teaser", auto-hides after 12 s); the hero and contact buttons and the floating button open the panel (any `[data-voice-open]` element does).
  It iframes `https://voice-agent-three-sable.vercel.app/demo?embed=1` (repo slabarcaf/voice-agent);
  closing the panel blanks the iframe, which ends the call and frees the mic. The voice agent only
  allows being framed by this site and localhost:4322 (`frame-ancestors` in its vercel.json).
- Random-fact pop-up (added 2026-12-14): top-right card ~3.5 s after load, "Want a random fact about Santiago?" → Spin cycles through `facts`, slowing down, and lands on one. Dismiss hides it for the visit (sessionStorage "fact-popup"). Code in app.js (factPopup), styles `.fact-pop*`. The deck in Off the clock stays.
- Contact (2026-12-14): the Email button shows the address itself and copies it on click (no mailto). Haas stop: first story item `haas-roles` (course reader, S3 lead, Golf Club co-president, clubs, scholarship), and the stop line mentions reader + Golf Club.
- Journey order (2026-12-14): newest first, like a CV (Haas → Xepelin → Consorcio → BTG → Agora); section eyebrow "Today — 2014". Santiago wants a Consorcio photo; slot is `photo: null` until he provides the file.
