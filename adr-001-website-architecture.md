## ADR-001: Website Page Architecture for QuoteSystemX

**Status**: Proposed
**Date**: 2026-06-18
**Deciders**: CTO

### Context

QuoteSystemX needs a production-quality company website on GitHub Pages. Current site is a placeholder. The website must communicate the company's positioning as an autonomous algorithmic trading platform built on Go, RL, and TON/StonFi/Binance.

### Decision

Create 6 pages with a static HTML/CSS/JS architecture (no build step — native GitHub Pages). Each page is self-contained HTML with shared CSS/JS assets.

### Page Structure

| # | Page | URL | Purpose |
|---|------|-----|---------|
| 1 | **Home** | `/index.html` | Hero, value prop, key metrics, tech stack logos, CTA |
| 2 | **Technology** | `/technology.html` | Architecture diagram, Go stack, RL pipeline, lock-free concurrency, observability |
| 3 | **Products** | `/products.html` | RecipientOFQuotes, Worker, Gorgonia, model-ML, Emulator — feature cards |
| 4 | **Research** | `/research.html` | ML/RL research, model versions, benchmarks, publications |
| 5 | **Team** | `/team.html` | Engineering philosophy, autonomous development, Board governance |
| 6 | **Contact** | `/contact.html` | Contact form, careers, ecosystem partners, social links |

### Technology Choices

- **Static HTML5** — no framework, pure GitHub Pages compatibility
- **CSS3** — modern design system with CSS custom properties, dark/light theme
- **Vanilla JS** — minimal interactivity (nav, smooth scroll, contact form validation)
- **Shared assets** in `/assets/css/style.css`, `/assets/js/main.js`

### Visual Direction

- Dark theme (trading terminal aesthetic) with accent colors (green for profit, blue for tech)
- Data-driven visuals: animated charts, tickers, code snippets
- Glassmorphism cards, monospace typography for code sections
- Responsive design (mobile-first)

### Alternatives Considered

| Option | Pros | Cons |
|--------|------|------|
| Static HTML/CSS/JS | Zero build, instant deploy, max GH Pages compat | No component reuse, manual duplication |
| Next.js | Component model, SSR | Requires build step, complex GH Pages deploy |
| Hugo/Jekyll | SSG, templates | Learning curve, build dependency |

### Consequences

- **Positive**: Fast deploy, easy to maintain, no dependency chain
- **Trade-off**: Manual HTML duplication across pages (mitigated by shared CSS/JS)
- **Follow-up**: Visual-designer creates Figma mockups → Frontend-specialist implements
