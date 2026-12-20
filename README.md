# SmartHire AI — Candidate Ranking System

**SmartHire AI** is an AI-powered candidate ranking system built for the
**Redrob Hackathon**. It matches and ranks candidates against any job
description using semantic search over profile text plus an explainable
skill-gap analysis — every score shows its working, so a recruiter can see
exactly why a candidate ranked where they did.

The repo previously held only a placeholder README; this is now a complete,
working application with a seeded candidate pool, three JD presets, live
graphs and CSV export. The interface follows a strict sharp-edge design
system: flat ink black, warm stone and signal orange, square corners
everywhere, hard offset shadows — no gradients, no soft effects.

**Repository:** https://github.com/adityawadibhasme00-dot/smarthire-ai
**License:** MIT (see `LICENSE`)

---

## How ranking works (`lib/rank.ts`)

No black box, no API key required. Final score (0–100):

| Component | Points | How it is computed |
|---|---:|---|
| Skill match | 50 | Required skills extracted from the JD (with alias canonicalisation — `js → JavaScript`, `k8s → Kubernetes`, …) intersected with the candidate's skills |
| Semantic fit | 30 | Cosine similarity between JD text and candidate text (title + skills + summary + project), tokenised with stopword removal and light stemming |
| Experience fit | 20 | Candidate years vs the preset's required years |

For the selected candidate the UI explains the score in plain language:
matched skills, missing skills ("gaps to probe in interview"), experience
vs the bar, and the top shared keywords behind the semantic score.

## Features

- **JD console** — 3 presets (Senior Frontend Engineer, Backend Engineer,
  Machine Learning Engineer) or paste any custom job description; required
  skills are auto-extracted live as you type.
- **Ranked list** — all candidates ranked instantly, with match bars,
  tier colours (strong ≥80 orange, borderline ≥55 amber, otherwise brick
  red) and 5/5-style skill coverage.
- **Explainable detail panel** — click any candidate for their score
  breakdown graph, matched/gap skill chips and generated reasons.
- **Filters** — minimum-score slider and skill/name search.
- **Add a candidate** — the ranking pool is open: add a profile (name,
  title, years, skills, summary) and it is scored immediately.
- **Export** — one-click CSV of the currently visible ranked list
  (rank, name, title, location, score, matched and missing skills).

## Graphs

Recharts panels with square bars (radius `0`), square tooltips and
screen-reader data summaries (`components/ScoreCharts.tsx`):

1. **Score distribution** — every candidate's score, coloured by tier.
2. **Shortlist funnel** — how many candidates clear 90+ / 80+ / 70+ / 60+ / 50+.
3. **Score breakdown** — horizontal per-component bars (skill / semantic /
   experience) for the selected candidate.

## Design system

- **Palette:** ink `#0B0B0B`, panel `#141210`, paper `#F2EDE3`, warm stone,
  signal orange `#FF4D00` (`primary`), amber `#EAAA00` (`secondary`),
  brick `#C1272D` (`danger`) — see `tailwind.config.ts`.
- **Shape:** `border-radius: 0` enforced globally; 2px accent borders and
  hard `8px 8px 0` offset shadows.
- **Type:** Archivo (uppercase display headings), Inter (body),
  JetBrains Mono (scores and labels, tabular figures).
- **Background:** solid ink with a square SVG grid.

## Tech stack

Next.js 15 (App Router) · React 18 · TypeScript · Tailwind CSS 3 ·
Recharts · Lucide icons. Ranking runs 100% client-side — deterministic,
private, and free to deploy anywhere.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Test & build

```bash
npm run build      # production build — must pass before every push
npm run typecheck  # tsc --noEmit
npm run start      # serve the production build
```

---

Built by **Aditya Rajkumar Wadibhasme** · B.Tech CSE, Pune Vidyarthi Griha
College of Engineering and Technology, Pune — for the Redrob Hackathon.
