# Portfolio upgrade — phase plan + Claude agent prompt

Repo checked 2026-12-27: `maanitshah25/maanitshah.com` (main), live at maanitshah.vercel.app.
Stack: Next.js 16.3.5, React 19, Tailwind CSS 3.4, TypeScript, react-icons, three.js (installed).
Scope decided by Maanit: reel ideas 1, 2, 3, 5 + UI upgrade. **No guestbook.** Color: A+B hybrid (warm neutrals, orange identity, electric-blue interactive), light/dark toggle kept — see Color decision.

## What the code actually looks like today (why the UI feels basic)

- Identity exists — orange accent, serif headings, circular gradient-ring portrait, light/dark — but it is applied inconsistently.
- Three font systems fight: Inter loaded in `app/layout.tsx`, `font-serif` (browser default serif) on almost every heading/label, and a global `body { font-family: 'Poppins' }` in `globals.css` that overrides Inter. Poppins is never loaded.
- `globals.css` has leftover template CSS: global `h1,h2,h3,p` margins, global `button:hover { background:#f97316; transform:scale(1.05) }`, global link hover, duplicate `body` rules, unused Bebas Neue class. These fight Tailwind utilities and make components unpredictable.
- `app/page.tsx` imports `ThreeDShape` and `Analytics` but renders neither; it uses `next/head` inside the App Router (metadata belongs in `layout.tsx`, which already has it — duplicated and weaker).
- No design tokens: orange-500, black/white opacities and spacing are repeated ad hoc per component. No shared section shell, no scroll reveal, no hover states beyond image scale, no focus-visible states outside Caesar.
- Content is stale: About says "Computer Science student at UC Davis"; Hero rotates six generic roles ("Leader", "Creative Problem Solver"); Projects has two "TBD / Coming Soon" placeholder cards (WorkforceOS, ASAI); Achievements is an unlabeled certificate carousel with empty alt text; resume button points at an old Google Drive file — verify it is the current resume before keeping it.
- Hidden asset: `CaesarChat` (in layout, with `lib/caesar-profile.ts` + `docs/caesar.md`) is already your "something unique to you" and something playable — but nothing on the page tells a visitor it exists.

## Color decision (Maanit, 2026-12-27): A+B hybrid, keep light/dark

Principle from the @pierredelcourr reel: calm base + one surprise color. Maanit already has the surprise (orange); it is currently overused (every eyebrow/tag/hover) on flat pure black/white, so it stops surprising. Decided palette — **light/dark toggle stays exactly as-is**, only token values + usage rules change:

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#FAF6EF` warm sand | `#141210` warm charcoal | page background |
| `--surface` | `#FFFFFF` | `#1E1B18` | cards |
| `--text` | `#1C1917` | `#F5EFE6` | body/headings (16.2:1 / 16.4:1) |
| `--muted` | `#6B6259` | `#A89F93` | secondary text |
| `--line` | `#E7DFD3` | `#2E2A26` | borders/dividers |
| `--accent` (identity orange, text) | `#C2410C` burnt orange (4.8:1 on sand) | `#FB923C` (8.3:1 on charcoal) | headline highlight word, stats, name moments — rationed to ~5% of screen |
| `--accent-solid` (filled buttons) | `#C2410C`, white text (5.2:1) | `#C2410C`, white text; hover `#FB923C` with `#1C1917` text | primary CTA only |
| `--interactive` (electric blue) | `#0057FF` (5.1:1 on sand) | `#7FB2F0` (8.5:1 on charcoal) | ONLY clickable/playable: demo controls, Caesar entry points, text links |

Usage rules (non-negotiable):
- Orange is identity, blue is affordance. Never swap their jobs; never use blue decoratively, never use orange for ordinary links.
- Eyebrows/tags/labels become `--muted`, not orange. Hover states use surface/line shifts, not orange floods. Delete the global orange button/link hover rules (Phase 1 cleanup).
- Current `orange-500 #F97316` on white is 2.8:1 — banned for text. Large graphics/gradient ring may keep a brighter orange ramp.
- Caesar keeps its own neutral surface; only its entry points (hero CTA, Phase 5 card) use `--interactive`.

## Phase 0 decisions (Maanit, 2026-12-28) — settled, do not re-ask
1. **ASAI: simple public line only** (idea protection — no institution, coach, athlete count, wearable brands, recruiting mechanics, or detailed demo). Approved copy: "ASAI — an athlete-performance platform I'm building, currently piloting with track & football teams and test athletes." Card gets a simple abstract visual, not a feature demo.
2. **WorkforceOS is renamed "Straw"**, still in progress, not ready to show. Keep ONE suspense placeholder card titled "Straw" (TBD / coming soon), and mention Straw in the Phase 5 "Currently working on" card. No invented description.
3. **Resume Drive link is old.** Host the current master resume in the repo at `public/resume.pdf`; all Resume buttons link to `/resume.pdf`; remove Google Drive links. Maanit supplies the current master PDF file to Claude (or drops it in the repo) — Claude must not reuse the old Drive PDF.

## UI verdict

Yes, it can look dramatically better without a rebuild or new heavy libraries, and it should: recruiters do judge a frontend/AI candidate's own site. The winning move is **not** a flashy WebGL/Awwwards clone (slow, generic-AI-looking, hurts readability). It is: one coherent type system, design tokens, generous spacing rhythm, a bento-style hero/stats layout, tasteful micro-interactions (scroll reveal, magnetic/hover states, animated counters), and the playable demos. Keep orange + serif as your identity; make it intentional. Target: Rauno/Brittany-level restraint with your demos as the memorable part.

---

# Phase-by-phase plan

Each phase = one commit on a new branch `portfolio-v2`, build + lint green, screenshot check (desktop + mobile, light + dark) before the next phase. Nothing merges or deploys without Maanit's approval.

## Phase 0 — Baseline & guardrails
- Branch `portfolio-v2` off main. Run `npm install`, `npm run build`, `npm run lint`; record current state (fix only blockers).
- Screenshot current site: 1440px + 390px, light + dark. These are the before/after proof.
- Phase 0 decisions are already settled (see above): ASAI simple line only, Straw placeholder kept, resume hosted in repo. Claude does not re-ask these; it only needs Maanit to supply the current master resume PDF.

## Phase 1 — Design system cleanup (the UI foundation)
- Fonts via `next/font`: one serif display (e.g. Fraunces or Newsreader) + Inter body. Wire as CSS variables `--font-display`, `--font-sans`; map in `tailwind.config.ts` (`fontFamily.display/sans`). Remove Poppins global, Bebas class, template globals (global margins, global button/link hover), duplicate body rules. Keep Caesar CSS untouched.
- Tokens in `globals.css` + Tailwind config: implement the decided A+B palette exactly (see Color decision above): warm sand/charcoal neutrals, burnt-orange `--accent`, electric-blue `--interactive` for clickable/playable only. Light/dark toggle behavior unchanged. Components use tokens instead of repeated black/white opacity + orange-500 classes where touched; eyebrows/tags become `--muted`.
- Shared `Section` shell component (eyebrow, title, spacing, max-w-6xl container) used by About/Projects/Experience/Achievements/Contact; consistent vertical rhythm (py-20/24), scroll-margin for anchored sections under fixed nav.
- `Reveal` component: IntersectionObserver fade/translate-up, `prefers-reduced-motion` respected, no new dependency.
- Fix `app/page.tsx`: remove `next/head`, unused `ThreeDShape`/`Analytics` imports (Analytics already in layout). Strengthen metadata in `layout.tsx`: title, description, OpenGraph/Twitter, metadataBase.
- Navbar: token colors, focus-visible rings, active-section underline optional; mobile menu (currently links just disappear on mobile).
- Gate: build/lint green, screenshots show same content, visibly cleaner type/spacing, no layout shift, Caesar still works.

## Phase 2 — One-line intro + hero (reel #1)
- Replace rotating generic roles with one strong line, e.g. eyebrow "Hey, I'm Maanit Shah" → display headline: "Software engineer building AI products — from local LLM agents to athlete-performance tools." Subline: "UC Davis Computer Science '26 · Bay Area · open to SWE / AI Engineer / Forward Deployed roles." Keep "Compiling ideas into impact." as a small signature line, not the headline.
- CTAs: "See my work" (scroll), "Resume", and "Ask Caesar ↓" that opens the existing CaesarChat (dispatch a custom event Caesar listens for; do not break its API).
- Portrait: keep gradient ring, add subtle parallax/tilt on hover (transform only, reduced-motion safe). Status pill: "Open to work — Jan 2027" (only if Maanit confirms wording).
- Update About copy: graduated, not student; keep soccer/cricket/gym/hiking personality line.

## Phase 3 — Real statistics (reel #3)
- Stats strip under hero (animated count-up on reveal, reduced-motion = static): `$27k+ raised for HackDavis`, `1,000+ hackathon attendees`, `10 live Signal users`, `1 product acquired (StenoStudy → CourseAssist)`. Every number must trace to the approved list below — no invented metrics.
- Project cards gain a stat/outcome line each (see Phase 4 data). Experience keeps its detail; stats are the headline version, not a replacement.
- Achievements: label the carousel items (certificate names, real alt text) or replace with a compact awards list (3× GDSC Best-in-category + certifications). Pause carousel on hover; respect reduced motion.

## Phase 4 — Something playable (reel #2)
- Extend `ProjectItem` type: `stat`, `stack[]`, `demo?: 'pomodoro' | 'signal'`, `liveUrl?`. Cards: image/demo area, title, tag, description, stat line, stack chips, GitHub + live links.
- **StudySpace demo** (`components/demos/PomodoroDemo.tsx`, client): working timer (demo lengths 0:10 focus / presets), start/pause/reset, points increment + mini leaderboard that reorders. Pure client state, no backend.
- **Signal demo** (`components/demos/SignalDemo.tsx`): mock sidebar; click a researcher/lab chip → feed updates with sample papers/grants/patents (clearly sample data). Shows the product idea in 5 seconds.
- **ASAI card**: simple approved line only — "An athlete-performance platform I'm building, currently piloting with track & football teams and test athletes." Abstract visual only; NO feature demo, institution/coach/counts/brands/recruiting detail (idea protection, Maanit's call).
- **Straw** (renamed from WorkforceOS): keep one TBD/coming-soon suspense placeholder card, no invented description.
- Demos lazy-load (`next/dynamic`, ssr false where needed), keyboard accessible, work at 390px, no layout shift (fixed aspect containers).

## Phase 5 — Something unique to you (reel #5)
- Surface Caesar: hero CTA (Phase 2) + a small "Ask Caesar about me" section/card before Contact with 3 suggested questions that open Caesar prefilled. Caesar is the memorable, personal element — name it, explain it in one line.
- "Currently" card in About: building ASAI, building Straw (teaser only), job hunting for Jan 2027, soccer/cricket — updated by hand, dated.
- Keep the personal photo strip; add captions/alt text and hover labels so it reads as story, not filler.
- Optional, only if performance budget holds: reuse existing `ThreeDShape` subtly in hero background (lazy, paused off-screen, reduced-motion off). If it costs LCP/CLS, cut it — demos matter more.

## Phase 6 — Polish, a11y, performance, ship check
- Accessibility pass: heading order (one h1), alt text everywhere, focus-visible, verify token contrast pairs from the Color decision table, aria-labels on icon links, keyboard path through demos + Caesar.
- Performance: images sized/`sizes` correct, demos code-split, no new heavy deps; Lighthouse mobile target ≥90 performance/accessibility; check CLS from counters/reveals.
- SEO/social: OG image (static, generated from portrait + headline), favicon, sitemap/robots if trivial.
- Final screenshots desktop/mobile × light/dark vs Phase 0; summary of every copy/stat change with its source; open PR `portfolio-v2 → main`, **do not merge/deploy** — Maanit reviews preview first.

## Approved facts (the only stats/copy claims allowed)
- UC Davis B.S. Computer Science (Technology Management minor), graduated Dec 2026; based Bay Area / Redwood City, open to relocate; targeting entry-level SWE / AI Engineer / Forward Deployed / Frontend from Jan 2027.
- HackDavis Director (sponsorship): 1,000+ attendees, ~$27,000 raised, 10–12 sponsors incl. Anthropic, Figma, Reconstruct; personally closed sponsors.
- TechEquity AI Systems Engineer: local LLM benchmark harness (qwen3:8b primary, phi4-mini backup), local agent stack (ClawMax/OpenClaw, WSL, Ollama bridge), AI meeting-notes agent with guardrails.
- Icarus Development: built core of StenoStudy; later acquired by CourseAssist. (Do NOT claim professor-test usage.)
- GDSC Technical Lead: 3 led projects earned Best-in-category (UX, Design, Advanced Project).
- Signal: Chrome sidebar extension, TinyFish agents, 10 live users.
- ASAI (public wording, settled): "An athlete-performance platform I'm building, currently piloting with track & football teams and test athletes." Nothing more detailed on the public site — no institution, coach, counts, brands, or recruiting mechanics.
- StudySpace / FOMO: not live yet — say so honestly ("in development"), never invent users.
- Links: GitHub github.com/maanitshah25, LinkedIn linkedin.com/in/maanit-shah.

---

# Master prompt for Claude (paste into Claude Code in the repo)

```text
You are upgrading my personal portfolio in this repo (maanitshah25/maanitshah.com,
Next.js 16 App Router, React 19, Tailwind 3.4, TypeScript). Live site:
maanitshah.vercel.app. Work phase by phase, one commit per phase, on a new
branch `portfolio-v2`. Do NOT merge, do NOT deploy, do NOT push to main.
Do NOT build a guestbook. Do NOT invent any metric, user count, employer,
date, or claim — only use the APPROVED FACTS at the end of this prompt.
If a fact you need is not listed, stop and ask me instead of guessing.

Before coding: read app/page.tsx, app/layout.tsx, app/globals.css,
tailwind.config.ts, and every file in components/ (including CaesarChat.tsx,
ThreeDShape.tsx) plus lib/caesar-profile.ts and docs/caesar.md. Caesar is my
existing chat widget — preserve its behavior and API exactly; you may add a
way to open it via a custom window event.

PHASE 0 — Baseline
- Create branch portfolio-v2. npm install, npm run build, npm run lint.
  Report results; fix only blockers.
- Screenshot the current site at 1440px and 390px, light and dark
  (Playwright or equivalent if available; otherwise tell me how to capture).
- These decisions are already settled — do not re-ask: (1) ASAI gets a
  simple public line only (exact copy in Phase 4), no detailed demo or
  pilot specifics. (2) WorkforceOS is renamed Straw, still in progress;
  keep one TBD suspense placeholder + a Currently-card mention, no
  invented description. (3) The resume Google Drive link is OLD: I will
  supply the current master resume PDF; host it at public/resume.pdf,
  point every Resume button to /resume.pdf, remove Drive links. If I
  haven't supplied the PDF yet, ask me for the file — never reuse the
  old Drive PDF.

PHASE 1 — Design system (no content changes yet)
- Fonts with next/font/google: a serif display font (Fraunces or Newsreader)
  + Inter. Expose --font-display/--font-sans, map fontFamily.display/sans in
  tailwind.config.ts. Replace font-serif usage with font-display.
- globals.css cleanup: delete the Poppins body override, Bebas Neue class,
  global h1/h2/h3/p margins, global button/link hover rules, duplicate body
  rules and template gradient vars. Keep ALL .caesar-* CSS untouched.
- Add design tokens for light and .dark with EXACTLY these values (my
  decided palette; light/dark toggle behavior must not change):
  light: --bg #FAF6EF, --surface #FFFFFF, --text #1C1917, --muted #6B6259,
  --line #E7DFD3, --accent #C2410C, --accent-solid #C2410C,
  --interactive #0057FF.
  dark: --bg #141210, --surface #1E1B18, --text #F5EFE6, --muted #A89F93,
  --line #2E2A26, --accent #FB923C, --accent-solid #C2410C,
  --interactive #7FB2F0.
  Color usage rules: orange (--accent) is my identity color — headline
  highlight word, stats, name moments only, ~5% of screen. Blue
  (--interactive) is ONLY for clickable/playable things: demo controls,
  Caesar entry points, text links. Never blue decoratively, never orange
  for ordinary links. Eyebrows/tags/labels use --muted, not orange.
  Hover states shift surface/line, no orange floods. orange-500 (#F97316)
  is banned for text (2.8:1 contrast); brighter orange only in large
  graphics/gradient ring. Filled primary buttons: --accent-solid with
  white text. Use tokens in every component you touch, replacing
  black/white-opacity and orange-500 classes.
- Create components/Section.tsx (eyebrow, title, children; max-w-6xl,
  consistent py rhythm, scroll-mt for anchors) and components/Reveal.tsx
  (IntersectionObserver fade-up, respects prefers-reduced-motion, no new
  dependencies). Apply Section to About/Projects/Experience/Achievements/
  Contact without changing their copy.
- app/page.tsx: remove next/head and unused ThreeDShape/Analytics imports.
  layout.tsx: full metadata (title, description, metadataBase, OpenGraph,
  Twitter card).
- Navbar: token colors, focus-visible rings, and a working mobile menu
  (links currently vanish on mobile).
- Verify: build + lint green, screenshots 1440/390 × light/dark, Caesar
  opens and answers. Commit: "Phase 1: design system + cleanup".

PHASE 2 — Hero one-line intro
- Hero.tsx: remove the rotating ROLES array. New structure: eyebrow
  "Hey, I'm Maanit Shah", display headline "Software engineer building AI
  products — from local LLM agents to athlete-performance tools.", subline
  "UC Davis Computer Science '26 · Bay Area · open to SWE / AI Engineer /
  Forward Deployed roles from Jan 2027.", keep "Compiling ideas into
  impact." as a small italic signature. CTAs: "See my work", "Resume",
  "Ask Caesar" (opens CaesarChat via custom event). Keep the portrait with
  gradient ring; add subtle hover tilt, reduced-motion safe. One h1 only.
- About.tsx: rewrite "Computer Science student" copy to graduated/engineer
  using approved facts; keep the soccer/cricket/gym/hiking personality.
- Verify + commit: "Phase 2: one-line hero intro".

PHASE 3 — Real statistics
- components/StatsStrip.tsx under the hero: $27k+ raised for HackDavis /
  1,000+ hackathon attendees / 10 live Signal users / StenoStudy acquired
  by CourseAssist. Count-up animation on reveal; static under reduced
  motion; no layout shift.
- Achievements.tsx: real alt text + visible labels for each certificate,
  pause carousel on hover and under reduced motion. Or replace with a
  compact awards list if cleaner — show me which you chose and why.
- Verify + commit: "Phase 3: real statistics".

PHASE 4 — Playable demos (wait for my Phase 0 answers first)
- Projects.tsx: extend ProjectItem with stat, stack[], demo?, liveUrl?.
  Card shows demo or image, title, tag, description, stat line, stack
  chips, GitHub/live links with aria-labels.
- components/demos/PomodoroDemo.tsx ("use client"): StudySpace mini demo —
  timer with short demo preset (10s) + 25:00 option, start/pause/reset,
  points earned on completion, mini leaderboard that reorders. Client
  state only.
- components/demos/SignalDemo.tsx: mock Signal sidebar — researcher/lab
  chips; selecting one updates a feed of sample papers/grants/patents,
  labelled "Sample data".
- ASAI: replace the TBD placeholder with a simple card using EXACTLY this
  line: "An athlete-performance platform I'm building, currently
  piloting with track & football teams and test athletes." Abstract
  visual only — no feature demo, no institution/coach/athlete counts/
  wearable brands/recruiting details. I am deliberately keeping this
  vague to protect the idea.
- Rename the WorkforceOS placeholder to "Straw" and keep it as a single
  TBD/coming-soon suspense card. No invented description.
  StudySpace/FOMO must say "in development" — they are not live.
- Demo controls/links use --interactive blue; demo headings/stats may use
  --accent orange. Lazy-load demos with next/dynamic; keyboard accessible; 390px-safe;
  fixed aspect containers to avoid CLS.
- Verify + commit: "Phase 4: playable project demos".

PHASE 5 — Unique to me
- "Ask Caesar about me" card before Contact (entry points in --interactive
  blue): one-line explanation + 3
  suggested questions that open Caesar (prefill if its API allows, else
  just open it). Do not change Caesar's answering behavior.
- About: "Currently" card (building ASAI; building Straw — teaser only; job hunting Jan 2027;
  soccer/cricket) with a date. Photo strip: captions + real alt text.
- Optional: reuse ThreeDShape as a subtle lazy hero background ONLY if
  Lighthouse mobile performance stays ≥90 and CLS ~0; otherwise skip and
  say so.
- Verify + commit: "Phase 5: Caesar surfacing + personal touches".

PHASE 6 — Polish + PR (no merge)
- A11y: heading order, alt text, focus-visible everywhere, orange small-text
  contrast, aria-labels. Performance: image sizes, code-split demos, no new
  heavy dependencies; report Lighthouse mobile scores.
- OG image + favicon check. Final screenshots vs Phase 0.
- Open a PR portfolio-v2 → main summarizing each phase, every copy/stat
  change with its source fact, and anything you skipped. Do NOT merge.
  Wait for my review of the Vercel preview.

Rules for every phase: build + lint must pass before committing; show me
screenshots (desktop/mobile, light/dark) after each phase and stop for my
approval before starting the next phase; keep diffs scoped to the phase;
never fabricate facts; if something in the repo contradicts this prompt,
flag it instead of silently "fixing" it.

APPROVED FACTS (only claims you may publish)
- UC Davis B.S. CS (Tech Management minor), graduated Dec 2026; Bay Area,
  open to relocate; entry-level SWE/AI Engineer/Forward Deployed/Frontend
  from Jan 2027.
- HackDavis sponsorship Director: 1,000+ attendees, ~$27,000 raised,
  10–12 sponsors incl. Anthropic/Figma/Reconstruct; personally closed them.
- TechEquity AI Systems Engineer: LLM benchmark harness (qwen3:8b primary,
  phi4-mini backup), local agent stack (ClawMax/OpenClaw, WSL, Ollama),
  meeting-notes agent with guardrails.
- Icarus Development: built core of StenoStudy, later acquired by
  CourseAssist. Never claim professor-test usage.
- GDSC Technical Lead: 3 projects won Best-in-category (UX/Design/Advanced).
- Signal: Chrome extension, TinyFish agents, 10 live users.
- ASAI public line only: "An athlete-performance platform I'm building,
  currently piloting with track & football teams and test athletes."
  Publish nothing more detailed about ASAI.
- StudySpace/FOMO: in development, not live. No invented users.
- GitHub: github.com/maanitshah25 · LinkedIn: linkedin.com/in/maanit-shah
```

## How to run it (recommended)
Paste the master prompt, but let Claude stop after each phase for your approval — same gate pattern as ASAI. Review screenshots, approve, say "Phase N approved, continue". Bring each phase report back here and I'll sanity-check it against the repo/PR before you approve the next one.
