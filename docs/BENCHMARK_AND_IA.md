# Global & Domestic Research Institute Benchmark, Content Priority & Multilingual IA (KISTS)

## 1. Benchmark of Leading S&T Strategy & Policy Institutes
To establish **Korea Institute for Science and Technology Strategy (KISTS)** as an internationally credible, English-first independent research & advisory institute, we benchmarked leading global and domestic S&T policy organizations on their information architecture (IA), research methodologies, and content priorities.

| Institute | Region | Core Focus & IA Strengths | Key Research Methodologies | Primary Reference |
|---|---|---|---|---|
| **Fraunhofer ISI** | Germany / EU | Clear separation of *Business Units*, *Projects*, *Publications*, and *Methods*; strong visual credibility in innovation & industrial policy | Horizon Scanning, Futures & Delphi Surveys, Scenario Building, Roadmapping, Visioning, Evaluation & Impact Research | [Fraunhofer ISI Methods](https://www.isi.fraunhofer.de/en/competence-center/foresight/methoden.html), [Policy for Innovation](https://www.isi.fraunhofer.de/en/competence-center/politik-innovation.html) |
| **RAND Corporation** | USA / Global | Topic- and method-indexed research library (*Research*, *Expert Insights*, *Tools*, *Data Viz*); transparent methodology taxonomy | Modeling & Simulation, Program Evaluation, Robust Decision Making (RDM), Delphi Method, Bibliometrics, Science of Science, Economic Analysis | [RAND Research Methods](https://www.rand.org/topics/research-methods.html), [RAND S&T Policy](https://www.rand.edu/research-impact/policy-areas/science-technology-innovation.html) |
| **NISTEP** | Japan | Systematic foresight cadence (*S&T Foresight*, *Horizon Scanning*, quarterly *STI Horizon*); bridges quantitative data & expert networks | Large-scale Delphi Foresight, Horizon Scanning (weak-signal detection), Quantitative & Qualitative S&T Trend Monitoring | [NISTEP Foresight](https://www.nistep.go.jp/en/?page_id=56), [NISTEP Delphi](https://www.nistep.go.jp/nistep/about/thema/themaA-e.html) |
| **STEPI / KISTEP** | South Korea | National R&D program evaluation frameworks, challenging/innovative R&D KPI design (benchmarking DARPA/ARPA-H), strategic plan audits | National R&D Standard Performance Indicators, Strategic Plan Assessment, Ex-ante/Mid-term/Ex-post Evaluation | [STEPI National R&D Evaluation Study](https://www.stepi.re.kr/common/report/Download.do?reIdx=1139&streFileNm=701d315a-182a-401b-b5f9-1db1047698ec.pdf&cateCont=A0201&purpose=%EA%B8%B0%ED%83%80&jobGroup=%EC%B6%9C%EC%97%B0%EC%97%B0%EA%B5%AC%EA%B8%B0%EA%B4%80) |

## 2. KISTS Content Priority Architecture (P0 → P2)
Based on the benchmark above, global think-tank audiences evaluate an institute in the following order: **Identity & Mandate → Research Methodologies → Domain Expertise → Live Programs/Data → Publications/Insights → Advisory Inquiry & Governance**.

- **P0 (Immediate Core — Implemented on `index.html`)**:
  1. **English-First Global Identity**: `Korea Institute for Science and Technology Strategy (KISTS)` with minimal Korean subtitle (`과학기술전략연구원`) and instant `EN / KO / JA / ZH / ES` language switching.
  2. **6 Core Research Methodologies**: Dedicated *Research Methodologies* section showcasing the exact analytical rigor used by global S&T institutes (Horizon Scanning & Delphi, Patent & Bibliometric Mapping, TRL/MRL & Testbed Validation, National R&D Program Evaluation, Deep-Tech Valuation & Unit Economics, Policy & Regulatory Sandbox Architecture).
  3. **Domain Showcases + 4 Bespoke Editorial WebP Visuals**: Physical AI & Autonomous Robotics, Smart Logistics & Digital Twin, AI×Bio & Deep-Tech.
  4. **Advisory Engagement Process & Resend Inquiry Funnel**: 4-stage delivery framework + NDA-ready contact form + Privacy Policy (`/privacy.html`).
- **P1 (Near-Term Expansion)**:
  - Live official API/RSS feed integration into `assets/data/grants.json` (NTIS, IRIS, G2B, Horizon Europe / international R&D watch).
  - Downloadable PDF briefs (`assets/docs/`) and methodology whitepapers.
- **P2 (Scale-Up)**:
  - Dedicated URL routes (`/en/`, `/ko/`, `/ja/`, `/zh/`, `/es/`) with `hreflang` SEO tags once custom domain (`kists.or.kr` / `kists.re.kr`) goes live on Vercel.

## 3. Research Methodologies Adopted as Core Site Content
| # | Methodology | Benchmark Inspiration | KISTS Application & Deliverable |
|---|---|---|---|
| 01 | **Technology Foresight & Horizon Scanning** | Fraunhofer ISI, NISTEP | Weak-signal monitoring, Delphi expert panels, 5-to-10-year technology roadmapping |
| 02 | **Bibliometric & Patent Landscape** | RAND (Science of Science), KISTEP | Global IPC/CPC patent clustering, white-space detection, competitor R&D trajectory mapping |
| 03 | **TRL / MRL & Field Testbed Validation** | Industrial R&D / DARPA | Engineering testbed KPI alignment, certified test-report verification, digital twin simulation |
| 04 | **National R&D Program Evaluation** | STEPI, KISTEP, RAND | Logic-model design, ex-ante feasibility, mid-term/final evaluation defense & mock panels |
| 05 | **Deep-Tech Valuation & Unit Economics** | VC / Tech Transfer | BOM & payback modeling, IP defensibility, rNPV/DCF valuation & institutional IR decks |
| 06 | **Policy Design & Regulatory Architecture** | Fraunhofer ISI, STEPI | Cross-border regulatory benchmarking (US/EU/JP/KR), regulatory sandbox & policy mix design |

## 4. Visual Asset & Media Expansion Strategy
- **Phase 1 (Completed — Deployed in `assets/media/`)**:
  - `hero-atrium.webp` (1344×756, 134 KB) — Architectural research institute atrium
  - `track-ai-robotics.webp` (1280×720, 96 KB) — Articulated robotics & autonomous sensor testbed
  - `track-logistics-twin.webp` (1280×720, 159 KB) — AMR smart logistics fulfillment facility
  - `track-bio-deeptech.webp` (1280×720, 103 KB) — Automated bio-research & analytical cleanroom lab
- **Phase 2 (Planned)**:
  - Clean vector SVG diagrams for the 6-Methodology Framework and R&D Evaluation Logic Model.
  - Issue Brief editorial cover thumbnails for quarterly KISTS Policy & Tech Briefs.

## 5. English-First Multilingual Governance (`EN` Default + `KO / JA / ZH / ES`)
- **Default Language**: `en` (`<html lang="en">`) so international partners, global researchers, and institutional investors immediately experience a crisp English research portal.
- **Dictionary Architecture**: `assets/i18n/translations.json` stores synchronized keys across `en`, `ko`, `ja`, `zh`, and `es`, loaded by `src/scripts/i18n.js` with URL query (`?lang=ja`) and `localStorage` persistence.
- **Minimal Korean Rule**: On the default English view, Korean appears only where legally or institutionally helpful (e.g., official Korean name `과학기술전략연구원` in the brand lockup and Korean statutory links), keeping the primary reading experience 100% clean English.
