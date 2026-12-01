# Grove — Relationship Value prototype

Hackday prototype for **Grove**, a fictitious UK bank. A "My Relationship" screen (in the app's **Grow** tab) shows a customer's level, good money habits, perks, an honest net value figure, and a discreet mortgage readiness card. Inspired by hotel loyalty apps, but must not copy any real brand.

**[PRD.md](PRD.md) is the source of truth.** Read it before changing behaviour or copy, and update it in the same change when the build differs from it (bump the version in its header and §11).

## Files
| File | What it is |
|---|---|
| `index.html` | Demo page: the app in a CSS iPhone frame, scaled to fit. Shortcuts: `R` reset, `A` anniversary celebration |
| `explore.html` | Share page: explainer + "Try it" controls (balance slider, pillar toggles P1–P4, "Saving for a home" switch, reset). Frame is dropped below 600px wide |
| `treatments.html` | Compare page: Current, A · Momentum and B · Journey side by side in iframes. Each is also `index.html?variant=momentum` / `?variant=journey` (PRD §13) |
| `app.js` | The phone app, shared by every page: `Grove.mount(el, data, opts)` (`opts.variant`: `classic`, `momentum` or `journey`) returns `{ state, set, reset, celebrate, ... }` |
| `data.js` | Annthea's mock data as `window.GROVE_DATA` (a script, not JSON, so pages work from `file://`) |
| `styles.css` | All styles; brand colours are CSS variables at the top |
| `docs/` | PRD template, discovery questions, prompt |

Plain HTML/CSS/JS. No build step, no dependencies, no framework. Keep it that way.

## Key decisions (don't change without asking)
- **Region UK:** £, AER, current account, Lifetime ISA, FSCS. British English.
- **Persona:** Annthea Reid (she/her), 34, customer since 14 March 2023, £55,000 salary, Level 2. The only demo persona.
- **5 pillars, 3 levels:** Level 2 = any 3 pillars, Level 3 = all 5. Annthea has 4 of 5; missing the £5,000 balance pillar (she's at £4,700, so "£300 away"). The balance pillar excludes the Lifetime ISA. The products pillar is called **Portfolio** (v1.2). **No Level 4.**
- **Net value is net:** perks minus fees and interest paid. £344 lifetime = £33 + £262 + £49; £113 this year = £17 + £81 + £15. Totals must equal the sum of lines.
- **Mortgage wording:** never "qualify", "approved" or "pre-approved". Indicative only (£247,500 = 4.5 × salary), Agreement in Principle with a soft search, repossession warning on card and sheet, no rates shown. Card sits below the habits card and is dismissible.
- **Never reward borrowing:** cashback is on the debit card; no perks tied to credit.
- **FSCS badge is a placeholder** (dashed box with text), never the official logo. Every screen says Grove is fictitious.
- **Section label:** "Your good money habits".
- Accessibility: WCAG 2.2 AA, text alternative for every ring and bar, never colour alone, respect Reduce Motion.

## Preview and deploy
- Preview: open `index.html` or `explore.html` directly, or serve the folder (`python3 -m http.server`).
- Deploy: GitHub Pages serves the **`main`** branch. Pushing to `main` updates the live site within a couple of minutes:
  - Demo: https://charliecol123.github.io/bank-relationship-value/
  - Explore: https://charliecol123.github.io/bank-relationship-value/explore.html
- Before pushing, check `index.html`, `explore.html` and `treatments.html` at desktop and phone width with no console errors.
