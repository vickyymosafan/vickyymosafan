# Design Direction & Architecture Contract: M. Vicky Mosafan GitHub Profile

## 1. Brand Identity & Editorial Voice
- **Identity**: M. Vicky Mosafan (`@vickyymosafan`) | Full-Stack Web Developer & AI-Augmented Engineer.
- **Core Thesis**: *"Writing code faster with AI is easy. Keeping it clean, secure, and reliable in production is the real engineering challenge."*
- **Visual Direction**: Editorial Architectural System unified with `vickylabs.vercel.app` (`transparent-portfolio`). Asymmetric composition, calm structural hierarchy, crisp SVG telemetry artwork, and generous breathing room so recruiters and senior engineers can scan the entire profile in under 45 seconds without visual fatigue.
- **Dual-Theme Native GitHub Parity**: Every bespoke SVG asset ships in paired Dark and Light editions delivered through GitHub's official `<picture>` + `<source media="(prefers-color-scheme: dark|light)">` markup so zero cards clash against either GitHub Dark (`#0d1117`) or GitHub Light (`#ffffff`).

## 2. Semantic Color System (Zero Pink, Zero Neon-Slop Green · WCAG AA/AAA)

### Dark Theme (Architectural Obsidian)
| Token | Hex | Role | Contrast vs Canvas (`#0d1117`) |
| :--- | :--- | :--- | :--- |
| Canvas Blend | `#0d1117` | Seamless GitHub Dark canvas integration | Base |
| Surface Primary | `#0e121b` | Editorial card & module containers | Structural |
| Surface Elevated | `#151b27` | Nested telemetry blocks & terminal headers | Structural |
| Border Hairline | `#252e40` | Crisp 1px structural geometry | Non-text UI |
| Ink Primary | `#f5f6f8` | Headlines & high-priority metrics | 16.9:1 (AAA) |
| Ink Secondary | `#cbd3de` | Narrative body & project highlights | 11.7:1 (AAA) |
| Ink Muted | `#96a3b5` | Eyebrows, captions, secondary metadata | 6.8:1 (AA+) |
| Primary Accent | `#f5a623` | Electric Amber-Gold (status, key metrics, titles) | 8.7:1 (AAA) |
| Secondary Accent | `#38bdf8` | Glacier Blue (architecture nodes, links, pipelines) | 9.0:1 (AAA) |
| Warm Highlight | `#fb923c` | Copper-Orange (execution highlights, streak fire) | 8.1:1 (AAA) |

### Light Theme (Warm Ivory Editorial Paper)
| Token | Hex | Role | Contrast vs Canvas (`#ffffff`) |
| :--- | :--- | :--- | :--- |
| Canvas Blend | `#ffffff` | Seamless GitHub Light canvas integration | Base |
| Surface Primary | `#f8f6f0` | Warm ivory architectural cards | Structural |
| Surface Elevated | `#efece3` | Nested chips & inset diagram blocks | Structural |
| Border Hairline | `#d4cec1` | Crisp 1px architectural divider | Non-text UI |
| Ink Primary | `#0e131b` | Headlines & high-priority metrics | 18.6:1 (AAA) |
| Ink Secondary | `#283240` | Narrative body & project highlights | 12.8:1 (AAA) |
| Ink Muted | `#4b5768` | Eyebrows, captions, secondary metadata | 7.3:1 (AAA) |
| Primary Accent | `#9a3412` | Deep Burnished Amber-Bronze | 7.9:1 (AAA) |
| Secondary Accent | `#0369a1` | Deep Cobalt Blue | 6.0:1 (AA+) |
| Warm Highlight | `#b45309` | Rich Ochre-Bronze | 5.0:1 (AA) |

## 3. Information Architecture & Asymmetric UX Rhythm
1. **Editorial Hero Banner (Dual-Theme SVG)**: Asymmetric 64/36 split pairing display identity + thesis on the left with a live Craftrig MCP execution console (`40 Tools · 88/88 PASS · 5 MCP Hosts`) on the right.
2. **Quick-Jump Navigation & Primary Action Strip**: Single airy bar linking directly to General Portfolio (`vickylabs.vercel.app`), 3D Portfolio (`iamvicky.vercel.app`), Craftrig MCP, LinkedIn, MQL5, Email, and internal sections.
3. **Chapter 01 · About Me (The Engineering Philosophy)**: Pull-quote lead followed by the complete first-person engineering story, backed by a compact Dual-Theme Proof Metrics Strip (`2+ Yrs`, `40 Craftrig Tools`, `12 ERP Slices`, `91.67% Recall`, `3.94 GPA`).
4. **Chapter 02 · How I Engineer (The 5-Stage Craftrig Pipeline)**: Bespoke Dual-Theme 5-stage SVG workflow diagram (`Blueprint & Lint -> Kahn DAG Autopilot -> Modular Build & SHA-256 I/O -> Zero-Token 13-VP QA -> Anti-Gaming Gate & Ship`) with concise 1-line stage highlights.
5. **Chapter 03 · Flagship Systems**: Dual-Theme Bento Architecture Strip followed by 4 Spotlight Case Briefs (Craftrig MCP `40 Tools · 88/88 Tests`, BuildFlow ERP, NexaPip Marketplace, Hybrid RAG Thesis) + 4 concise Production Systems (Beyond RAG, Arven E-Commerce, Digital Posyandu, Destino Copytrade) + collapsible `<details>` archive for additional shipped work.
6. **Chapter 04 · Experience & Engineering Journey**: Clean, ultra-scannable timeline covering Destino Copytrade, MQL5 Market, Digital Posyandu, PT Antosa Architect, and Bank Mandiri x Rakamin.
7. **Chapter 05 · Technical Arsenal & Credentials**: Structured 6-domain responsive Markdown table holding 58 versionless Shields.io `flat-square` badges in uniform Obsidian `#151b27` styling with verified authentic brand icons, paired with Education (UMJ B.S. Information Systems, GPA 3.94/4.00), collapsible Google Cloud Certifications (8 badges), and Leadership highlights.
8. **Chapter 06 · Live Telemetry & Closing Invitation**: Dual-Theme GitHub Streak SVG (`generate-streak.js`), paired dark/light GitHub Stats & Top Languages cards (`disable_animations=true`), dual-theme Pacman graph, and Editorial Footer CTA.

## 4. Quality & Responsive Guardrails
- **R-01 (Dual-Theme Fidelity)**: All SVG assets and dynamic telemetry cards adapt cleanly between `prefers-color-scheme: dark` and `prefers-color-scheme: light`.
- **R-02 (Typography Hygiene)**: Zero em-dashes (`U+2014`) in UI copy; use middle dots (`·`), colons, commas, or parentheses for crisp technical cadence.
- **R-03 (Mobile Fluidity)**: Zero horizontal document overflow across all 13 viewports (`320px` to `1920px`). No fixed-width multi-column image tables that clip on narrow screens.
- **R-04 (Reduced Motion Safety)**: Every SVG animation wraps inside `@media (prefers-reduced-motion: no-preference)` or pauses under `@media (prefers-reduced-motion: reduce)`.
- **R-05 (Truthfulness)**: 100% verified metrics, repository links, and live deployments grounded directly in `vickyymosafan` repositories and `transparent-portfolio`.
- **R-06 (Accessibility)**: Meaningful `alt` text on every `<picture>` / `<img>`, semantic heading hierarchy (`h1` -> `h2` -> `h3`), accessible `<details><summary>` disclosures, and WCAG AA/AAA text contrast.
