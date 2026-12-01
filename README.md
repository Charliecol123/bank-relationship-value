# Bank Relationship Value — Prototype

A class / hackday prototype for **Grove**, a fictitious UK bank. It shows customers the value of their relationship with the bank: levels, habit progress, perks unlocked, tenure, an honest net value figure, and a discreet mortgage readiness nudge. The patterns are based on hotel and travel loyalty apps.

## The prototype
- **[index.html](index.html):** demo page for presenting. The app in an iPhone-style frame, scaled to fit the screen.
  - Presenter shortcuts: `R` resets, `A` shows the 3-year anniversary celebration.
- **[treatments.html](treatments.html):** three design treatments side by side: Current, A · Momentum (progress as a trend) and B · Journey (progress as a path). See PRD §13.
- **[explore.html](explore.html):** the link to share afterwards. A short explainer plus "try it" controls (balance slider, pillar toggles, mortgage signal, reset). On a phone, the app fills the screen.

Plain HTML, CSS and JavaScript: no install or build step. Open either file in a browser, or host the repo on GitHub Pages.

| File | What it is |
|---|---|
| `app.js` | The phone app, shared by every page (`?variant=momentum` / `journey` on `index.html` shows a treatment) |
| `styles.css` | Shared styles |
| `data.js` | Annthea's mock data |
| `CLAUDE.md` | Briefing for Claude Code sessions: key decisions, files, how to deploy |

## Docs
- **[PRD.md](PRD.md):** the product requirements (start here)
- **[docs/PRD_TEMPLATE.md](docs/PRD_TEMPLATE.md):** blank PRD template
- **[docs/PRD_QUESTIONS.md](docs/PRD_QUESTIONS.md):** discovery questions
- **[docs/IMPROVED_PROMPT.md](docs/IMPROVED_PROMPT.md):** prompt for generating the PRD with an AI assistant

All data is fictitious. Grove is not a real bank, and the FSCS badge is a placeholder.
