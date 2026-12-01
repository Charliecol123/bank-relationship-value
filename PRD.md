# PRD: Grove — Relationship Value & Levels

| Field | Value |
|---|---|
| Product | Grove mobile banking app: **My Relationship** screen (in the **Grow** tab) |
| Bank | Grove (fictitious UK bank, FSCS-protected in the story) |
| Status | **v1.2: live** from `main` (published 2026-12-01). Includes the Level card action and "Reach Level 3" sheet, the "Your journey" timeline, the Grove logo, fake portfolio balances, the **Portfolio** pillar, a bonus interest note, and two **[Proposed]** design treatments, Momentum and Journey, on the compare page (§13). v1.0 is tagged `v1.0` |
| Live demo | [Demo page](https://charliecol123.github.io/bank-relationship-value/) · [Explore page](https://charliecol123.github.io/bank-relationship-value/explore.html) · [Treatments](https://charliecol123.github.io/bank-relationship-value/treatments.html) |
| Last updated | 2026-12-01 |
| Deadline | 2026-12-01 (today) |
| Template & questions | [`docs/PRD_TEMPLATE.md`](docs/PRD_TEMPLATE.md) · [`docs/PRD_QUESTIONS.md`](docs/PRD_QUESTIONS.md) |

Items marked **[Proposed]** are suggestions waiting for a decision. See §12.

---

## 1. Summary

Grove's app gets a **My Relationship** screen, based on hotel and travel loyalty apps. It shows customers their **level**, the **good money habits** they've built, the **portfolio** of accounts they hold, the **perks** they've unlocked (such as a better savings rate), and one honest number: the **net value** they've received from Grove, after anything they've paid us. For customers whose habits suggest they're ready, it also shows a discreet **mortgage readiness** card, so good habits visibly lead somewhere.

## 2. Brand & feeling

- **Feeling:** safe, secure, and helping me build my financial future.
- **Bank name:** **Grove** (final). Calm and steady, a place where things grow. Levels are shown as **Grove Level 1 / 2 / 3**.
- **Trust mark:** Grove is presented as an **FSCS-protected** bank. See §10 for where the badge appears.
- **Logo:** a mint rounded square with a sprout (the Grow tab icon) next to the word "Grove". It sits top left of the app header, above the greeting, and on the explore page. Our own simple mark, not based on any real brand.
- **Visual direction:** dark mode, fresh, cool and modern. Near-black background, cool mint/teal accent for growth, soft glass cards, rounded corners, large numbers.

| Token | Value | Use |
|---|---|---|
| Background | `#0E1113` | App background |
| Card | `#171B1E` | Cards and sheets |
| Accent | `#5EE6B0` | Progress, met pillars, primary actions |
| Secondary | `#7CC4FF` | Links, secondary data |
| Text | `#F2F5F4` | Primary text |
| Muted text | `#9AA5A1` | Labels, captions, disclaimers |
| Locked | `#4A5450` + lock icon | Locked perks, unmet pillars (never colour alone) |

**Supporting colours** (added during the build, used sparingly):

| Token | Value | Use |
|---|---|---|
| Raised card | `#1E2327` | Selected option in segmented controls (Lifetime / This year) |
| Violet | `#B59CFF` | Third segment of the net value bar (ATM fees waived), confetti |
| Amber | `#F5C46B` | Grace-period warning message, cashback segment of the net value bar, confetti |

In the code these live in [`styles.css`](styles.css) as CSS variables (`--bg`, `--card`, `--card-2`, `--accent`, `--secondary`, `--text`, `--muted`, `--locked`, `--warn`). Violet is set directly in [`app.js`](app.js).

## 3. Goals & success metrics

**Customers should come away:**
1. Reassured that they're getting real value from Grove.
2. Able to see progress on good money habits, saving above all.
3. More confident about money.
4. Recognised for tenure and loyalty.

**Post-launch metrics** (illustrative; can't be measured on the prototype):

| Metric | Target **[Proposed]** |
|---|---|
| Monthly visits to My Relationship (% of monthly active users) | 40% |
| Customers saving in at least 6 of the last 12 months | +10 pts |
| Products per customer | 2.1 → 2.6 |
| "I feel valued by my bank" survey score | +20 pts |
| Guardrail: complaints about level confusion | No increase |
| Guardrail: credit card balances carried over (debt) | No increase |
| Agreements in Principle started from the mortgage card | Track (no target yet) |
| Guardrail: mortgage card dismissed or turned off | Under 30% (higher means it feels pushy or irrelevant) |

**Non-goals (v1):** real money movement, real credit decisions, a points currency, joint or business accounts.

## 4. Primary persona: loyal mid-tier customer

**Annthea, 34. Grove customer since 14 March 2023 (3 years). Grove Level 2.** Annthea is the only demo persona.

- Salary of **£55,000** a year, paid into her **current account** every month. Also holds an **easy-access saver**, a **Lifetime ISA** and a **credit card** (paid in full every month, never missed a payment).
- Has saved every month for 14 months (before that, she paid into her Lifetime ISA in occasional lump sums). Emergency fund: **£4,200 of a £6,000 goal** (70% of 3 months' expenses at about £2,000 a month).
- Home deposit: **£18,750 of a £25,000 goal (75%)** in her **Grove Lifetime ISA**, opened April 2023. That's £15,000 she's paid in plus £3,750 government bonus. The goal is a 10% deposit on a £250,000 first home.
- Average balance in her current account and easy-access saver over the last 3 months: **£4,700**. This is the one pillar Annthea hasn't met yet.
- Travels abroad twice a year, so the Level 2 overseas fee perks matter to her.
- Rents, and wants to buy her first home in the next year or two.
- Wants to know: *"Is staying with Grove worth it? What am I close to unlocking? Could I actually buy a home?"*
- In the demo, Annthea shows **what success looks like**: she's £300 away from Level 3, and her habits mean she's ready to start the mortgage conversation (§5.7).

## 5. Levels & value model

### 5.1 The five pillars (in place of hotel nights)
Levels are earned through **good money habits and relationship depth**. Each pillar is either met or not met.

| # | Pillar | Met when | Annthea |
|---|---|---|---|
| P1 | Income in | Salary or regular income of £500+ paid in, in each of the last 3 months | ✅ |
| P2 | Saving habit | Moved money into savings in at least 6 of the last 12 months | ✅ 14 in a row |
| P3 | Portfolio (called "Products" before v1.2) | Holds 3+ items in a Grove portfolio | ✅ 4: current account, saver, Lifetime ISA, card |
| P4 | Tenure | Grove customer for 2+ years | ✅ 3 years |
| P5 | Balance | Average balance of £5,000+ across current account and easy-access saver over the last 3 months | ❌ £4,700 |

**Why P5 leaves out the Lifetime ISA:** locked-in savings for a goal are already recognised by the saving habit pillar (P2). Counting them here would let one large pot decide someone's level, and would push the top level towards a wealth test. P5 is about the everyday relationship.

### 5.2 Levels
| Level | Requirement | Perks |
|---|---|---|
| **Level 1** | Open a current account | Savings goals, financial health check, spending insights |
| **Level 2** | 3 of 5 pillars | **+0.50% AER** on easy-access saver, no fees on card spending abroad, no ATM fees abroad, priority chat |
| **Level 3** | All 5 pillars | **+1.00% AER** on easy-access saver, 1% cashback on **debit card** spending (capped at £15 a month), dedicated money coach, **no product fee on a Grove mortgage** (saves £999), plus all Level 2 perks |

**No Level 4.** A separate mortgage level was considered and dropped:
- **Lending can't be a loyalty reward.** Whether someone can borrow depends on an affordability check, not their level. A "mortgage level" would suggest loyal customers get loans more easily, which is the kind of thing the FCA's responsible lending rules and Consumer Duty are meant to stop.
- **Not everyone wants a mortgage.** A level that only means something to would-be buyers would feel out of reach and irrelevant to everyone else.
- **Scope:** three levels are easier to explain in a demo, and there's one day to build.

Instead, the mortgage appears in two ways: a **Level 3 perk** (product fee waived, a real loyalty benefit that doesn't affect who can borrow), and a **personalised, discreet readiness card** for customers whose habits suggest they're ready (§5.7).

**Trade-off to note:** Level 3 needs the balance pillar, so the top level does need some savings. Level 2, which carries most of the everyday value, is reachable with no balance at all (P1–P3 or P2–P4). Cashback sits on the **debit** card so Grove never rewards borrowing.

### 5.3 Moving up and down
- **Moving up:** pillars are checked on the 1st of each month. If a customer qualifies for a higher level, it applies from that date.
- **Moving down:** only at the **annual review** on the customer's joining anniversary (Annthea: 14 March). If they no longer qualify, they get a **6-month grace period** with their current level and perks, and an in-app warning showing what to fix.
- **Progress ring:** updates monthly with the pillar check. Balances shown inside it update daily.
- **Closing the balance gap (v1.1):** when the balance pillar is the one left, the level card shows a **"Close the £300 gap ›"** button. It opens a **"Reach Level 3"** sheet that explains the pillar is a 3-month average, then offers three amounts to pay in from another bank, each with the date the customer would move up. Because the average is rolling and checked on the 1st, £X paid in now (and kept) adds X/3 per check: for Annthea, **£300 → 1 March 2027**, **£450 → 1 February 2027**, **£900 → 1 January 2027**. The sheet says plainly that moving money between Grove accounts doesn't change the average and the Lifetime ISA isn't counted, so it never suggests a move that wouldn't help. "Pay in" shows a "not part of this prototype" message; "See what Level 3 unlocks" opens All perks.

### 5.4 Lifetime status
Customers need **both** requirements. Lifetime status is permanent, so it should reward sustained level, not just time as a customer.

| Lifetime level | Requirement A | **and** Requirement B | Annthea |
|---|---|---|---|
| Lifetime Level 2 | 7 years as a customer | 5 annual reviews at Level 2 or above | 3 of 7 years · 3 of 5 reviews |
| Lifetime Level 3 | 10 years as a customer | 7 annual reviews at Level 3 | 3 of 10 years · 0 of 7 reviews |

A "year at a level" means one annual review where the customer held that level (Annthea: March 2024, 2025 and 2026, all at Level 2).

### 5.5 Why there's no points currency
Points are hard to value fairly in banking. Instead, every perk is **counted in real pounds** and adds up to one figure.

### 5.6 Net value ("What being with Grove has saved and earned you")
```
Net value = bonus interest from rate boosts
          + fees waived by perks
          + cashback
          − fees and interest the customer has paid Grove
```

**How each part is counted** (shown in the method note):
- **Bonus interest:** only the extra interest from the boost (daily balance × boost ÷ 365), not the base rate.
- **Fees waived:** Grove's standard published fee that would otherwise have applied: 2.99% on card spending abroad, and £1.50 + 2.99% per ATM withdrawal abroad. Free everyday banking isn't counted, because UK current accounts are normally free.
- **Cashback:** cashback paid into the account.
- **Not counted:** the Lifetime ISA government bonus (it comes from the government, not Grove) and base-rate interest.
- **Fees and interest paid:** card interest, overdraft interest and any charges, shown as their own line so the total is never overstated.

**Annthea's figures** (Level 2 since 1 October 2023):

| Line | Lifetime (since 2023) | This year (2026) |
|---|---|---|
| Bonus interest (+0.50% AER) | £33 | £17 |
| Card fees abroad waived | £262 | £81 |
| ATM fees abroad waived | £49 | £15 |
| Cashback | £0 (Level 3 perk) | £0 |
| Fees and interest paid | −£0 (card paid in full, no overdraft) | −£0 |
| **Net value** | **£344** | **£113** |

**Why the bonus interest is small (v1.2):** the boost only applies to the easy-access saver (not the Lifetime ISA or current account), only since Level 2 (October 2023), and the saver grew from about £0 in early 2024 to £4,200 at about £125 a month. 0.50% on an average of about £2,000 over about 3 years ≈ £30, so £33 holds up. Because customers may still expect more, the breakdown shows a note under the line: lifetime "On your easy-access saver only, since you reached Level 2 in October 2023. It grows as your saver grows."; this year "On your easy-access saver only. It grows as your saver grows."

### 5.7 Mortgage readiness (new, bank-only)
Grove already knows things about Annthea that a mortgage lender cares about. The screen turns that into a quiet, useful nudge, not a sales pitch.

**Who sees the card** (signals from Grove's own data; none of this is a credit decision):
- Income pillar (P1) met for at least the last 6 months
- Saving habit pillar (P2) met
- No missed or late payments on any Grove product in the last 12 months
- No credit card balance carried over and no overdraft used in the last 3 months
- Doesn't already have a Grove mortgage
- Has shown an interest in buying: a Lifetime ISA or a home deposit savings goal. This keeps the card away from people who've given no sign they want it.

Annthea meets all six.

**What we can and can't say (UK):** Grove can't tell Annthea she "qualifies" or is "approved" without an affordability check and a credit search. So the card says she **may be ready**, and the next step is an **Agreement in Principle** (AIP) using a soft credit search, which doesn't affect her credit score. In the prototype the AIP button shows a short "not part of this prototype" message.

**The card** (sits below the good money habits tracker, so value and habits always come first):
- Same card style as the rest of the screen, small house icon, no bright accent fill, no badge, no pop-up, no countdown.
- Copy: **"Your good money habits could put a home within reach."** Supporting line: "Regular salary, a deposit that's 75% saved and every payment on time." Text link: **"See what you could borrow ›"**
- "Not now" hides it for 90 days. Customers can turn off mortgage suggestions in settings.

**The sheet** (opens on tap):
- **Indicative borrowing:** "Based on your £55,000 salary, you could borrow around **£247,500**." Shown as indicative (4.5× income), with "the actual amount depends on a full affordability check".
- **Deposit:** a progress bar: "**£18,750 of £25,000** saved in your Lifetime ISA (75%). That's a 10% deposit on a £250,000 home. At your current rate, you'll reach it around **March 2028**." (£6,250 to go at £333 a month plus the 25% bonus, about £417 a month.) A line underneath: "Your emergency fund stays separate." Second button: **"View your Lifetime ISA"**.
- **Fits the numbers:** a £250,000 home with a £25,000 deposit needs a £225,000 mortgage (90% loan-to-value), inside the indicative £247,500 and under the £450,000 Lifetime ISA property limit.
- **Level 3 tie-in:** "At Level 3 there's no product fee on Grove mortgages, a saving of £999. You're £300 away."
- **Main button:** "Get an Agreement in Principle: about 10 minutes, won't affect your credit score."
- **Risk warning** (required on UK mortgage promotions): "Your home may be repossessed if you do not keep up repayments on your mortgage."
- **No interest rates shown**, so no representative example is needed in the prototype.

## 6. Features (prototype scope)

M = Must, S = Should, C = Could.

| # | Feature | Based on | Priority |
|---|---|---|---|
| F-01 | Header: Grove logo, greeting that collapses on scroll, profile button | Loyalty app header | S |
| F-02 | Level card ("Grove · Level 2 ›") | "Your Level" | M |
| F-03 | Progress ring: "4 of 5 pillars toward Level 3" plus next step | Arc gauge | M |
| F-04 | **Net value card** (£344 with breakdown) | *New, bank-only* | M |
| F-05 | Perks unlocked (rate boost, overseas fees) and locked Level 3 perks | Member benefits | M |
| F-06 | My portfolio (renamed from "My products" in v1.1): tiles for current account, saver, Lifetime ISA and card, with a "Portfolio pillar met" label and the FSCS badge | Points / wallet | M |
| F-07 | Profile sheet: "Customer since 2023 · 3 years", masked customer number, sort code and account number | Profile sheet | M |
| F-08 | Good money habits tracker: savings streak, emergency fund %, home deposit %, cards paid on time | *New* | **M** |
| F-09 | Lifetime status ladder with two progress bars per level | Lifetime Status | S |
| F-10 | Milestones: 3-year anniversary, level-up celebration | *New* | S |
| F-11 | Activity feed: perks earned, level progress events | Account activity | C |
| F-12 | Personal offers carousel | Promotions | C |
| F-13 | Education cards ("Get to know your perks") | Maximise membership | C |
| F-14 | Bottom nav: Home · Payments · Accounts · **Grow** · Me. My Relationship opens from **Grow**. | Tab bar | M |
| F-15 | **Mortgage readiness card and sheet** (§5.7) | *New, bank-only* | M |
| F-16 | **Explore page:** explainer plus "try it" controls (§8) | *Demo* | M (balance slider) / S (other controls) |
| F-17 | **Your journey** timeline: past milestones, "You are here", dated next steps (v1.2, §13) | *New* | S |

**User stories and acceptance criteria (Must features):**
- **F-02:** As Annthea, I want to see my level at a glance. Given Annthea is Level 2, the card shows "Grove · Level 2" and tapping it opens the levels and pillars explanation.
- **F-03:** As Annthea, I want to know what I'm close to unlocking. Given Annthea meets 4 of 5 pillars, the ring shows 80% and "1 more to Level 3: reach a £5,000 average balance. You're at £4,700.", with a "Close the £300 gap ›" button below (§5.3). Each pillar is listed as met or not met, with an icon and text as well as colour. Screen readers announce "4 of 5 pillars met. 1 more to Level 3."
- **F-04:** As Annthea, I want proof that Grove is worth it. Given Annthea's figures in §5.6, the card (eyebrow "Your Grove value") shows £344 lifetime and £113 this year. The legend lists one line per item with the amount right-aligned, so it doesn't reflow when switching period, and the bar segments are separated by gaps. The lines add up to the total exactly. Tapping it opens the breakdown and the method note from §5.6.
- **F-05:** Given Annthea is Level 2, unlocked perks show with a tick. Locked perks show a lock icon, the locked colour and the label "Unlocks at Level 3".
- **F-06:** Given Annthea holds 4 items, each tile shows its (fake) balance, shown by default and masked by "Hide balances", and the section shows "Portfolio pillar met: 4 items (3 needed)". The FSCS badge sits under the savings tiles (saver and Lifetime ISA).
- **F-07:** The customer number (•••• 5931), sort code and account number are masked by default and revealed by a tap. Tenure shows as "Customer since 2023 · 3 years".
- **F-08:** Given Annthea's data, the "Your good money habits" card shows "Savings streak: 14 months in a row" (with a 14-block streak), "Emergency fund £4,200 of £6,000 · 70%", "Home deposit £18,750 of £25,000 · 75%" and "Card paid in full: 12 of 12 months".
- **F-15:** As Annthea, I want to know if buying a home is realistic. Given Annthea meets all six readiness signals in §5.7, a single low-key card appears below the good money habits tracker with the copy in §5.7. It never appears above the level, value or perks cards, and never as a pop-up. Tapping "See what you could borrow" opens the sheet showing £247,500 indicative borrowing, the 75% deposit progress bar, the Level 3 fee perk and the repossession risk warning. The words "qualify", "approved" and "pre-approved" never appear. "Not now" hides the card. Given a customer who misses any signal, the card doesn't appear.
- **F-16:** As someone at the hackathon, I want to try it myself after the demo. Given the explore link, the page shows the explainer and the phone prototype. Moving the balance slider to £5,000 or more changes Annthea to Level 3 within the phone: the ring shows 5 of 5 (100%), Level 3 perks unlock and the mortgage sheet shows the fee waived. Reset restores Annthea's data. On a screen narrower than 600px, the phone frame is hidden and the prototype fills the width.
- **F-14:** The Grow tab is selected while on My Relationship. Other tabs show a short "Not part of this prototype" message. Me opens the profile.

**Screen order** (top to bottom on My Relationship; value first, lending last):
1. Header: Grove logo, "Good morning / afternoon / evening, Annthea" (by time of day) and profile button (F-01)
2. Level card with progress ring, next step and "Close the £300 gap" button (F-02, F-03, §5.3)
3. Net value card (F-04)
4. Your journey timeline (F-17): after level and value, so the first screen keeps the two headline numbers (Level 2, £344) and the journey then tells the story behind them. In this treatment the upcoming goals have no progress bars, because the habits card below already shows them.
5. Perks: unlocked, then locked (F-05)
6. Good money habits tracker (F-08)
7. Mortgage readiness card (F-15)
8. My portfolio with FSCS badge (F-06)
9. Prototype label
10. Bottom nav, fixed (F-14)

**What changes at Level 3** (only reachable on the explore page): the ring shows "5 of 5 · Level 3" with a short celebration (shown once until Reset; no confetti if Reduce Motion is on), the level card reads "Grove · Level 3", the "Close the gap" button disappears, Level 3 perks move to unlocked, and the mortgage sheet's tie-in reads "No product fee on Grove mortgages: unlocked". Net value history doesn't change.

**States:** loading (skeleton cards for about half a second). An error state isn't built, because the mock data is bundled with the page and can't fail to load; a real app would show "We couldn't load your relationship details. Try again." Annthea's data is complete, so empty states are out of scope for the demo.

## 7. UX principles
1. **Value first, upsell second.**
2. **Always show the next step.**
3. **Progress is honest:** requirements fully disclosed, value shown net of what the customer paid, no dark patterns.
4. **Celebrate habits, not just wealth.**
5. **Never reward borrowing:** no perks tied to credit card spending or balances. Lending (like the mortgage card) is suggested on affordability signals, never as a level reward, and never pushed.
6. **Accessible:** WCAG 2.2 AA, text alternatives for rings and bars, never colour alone, honour Reduce Motion (no confetti or sliding animations).
7. **Tone:** plain, warm, British English. Example: "You're £300 away from Level 3. Nice work keeping that savings streak going."

## 8. Demo

**Audience:** the hackathon audience. They see the live demo once on a shared screen, then get a link afterwards to explore it themselves. **What they should take away:** "I'd want my bank to show me this." Three moments carry that: the honest £344 net value, the "£300 to Level 3" next step, and the discreet mortgage card showing her habits paying off. For a shared screen, key numbers should be large enough to read from the back of the room.

**Two links, one site:**

| Link | When | What it is |
|---|---|---|
| **Demo page** (`index.html`) | Live, during the presentation | The prototype inside an **iPhone-style frame**, centred on a dark background, nothing else on screen. The presenter clicks through the flow below. |
| **Explore page** (`explore.html`) | Shared afterwards | A short explainer next to the same phone prototype, plus a few simple "try it" controls so people get the feel without a walkthrough. |

**Explore page contents** (F-16):
1. **One-line pitch and the problem:** "Your bank knows your good money habits. It should show you what they're worth."
2. **Try it** (controls that update the phone live, placed high so people find them):
   - A **balance slider** (£4,000 to £6,000). Move it past £5,000 and Annthea levels up to Level 3: the ring fills to 100%, Level 3 perks unlock, the mortgage sheet shows the product fee waived.
   - **Pillar toggles** (P1 to P4) to see how the level changes, including the 6-month grace message when dropping below a level. P5 (balance) is shown but set by the slider.
   - A **"Saving for a home" switch** (the interest-in-buying signal) to show or hide the mortgage card, showing it only appears for the right people.
   - A **Reset** button back to Annthea's real data, and a live status line (for example "Annthea is Level 2 · 4 of 5 pillars · mortgage card showing").
   - A note that changes apply instantly here as a simulation; in the real app, level-ups apply at the monthly check (§5.3).
3. **How it works:** the five pillars, the three levels, net value and mortgage readiness, in short cards.
4. **Design principles:** value first, habits not wealth, never reward borrowing, honest and accessible.
5. **Footer:** "Prototype: Grove is a fictitious bank. All data is made up."

**If time runs out**, the "try it" controls drop in this order: pillar toggles, then the mortgage signal switch. The balance slider stays, because it shows the level-up in one move. Worst case, the explore page is the explainer plus the clickable phone.

**Small screens:** when the explore link is opened on a phone, the iPhone frame is dropped and the prototype fills the screen, with a slim "Grove · hackday prototype · Try it ↓" bar above it and the explainer below it. On shorter laptop screens the framed phone scales down so it's always fully visible.

**Flow (Annthea only):**
1. Open the app → **Grow** tab → My Relationship: Grove Level 2, ring at 80% (4 of 5), **£344 net value**.
2. Tap "Close the £300 gap" → Reach Level 3 sheet: pay in £300, £450 or £900 and see the date she'd move up (§5.3).
3. Tap the value → breakdown and method note, including why the bonus interest is £33 (§5.6).
4. Scroll to Your journey → how she got here (Level 2 in October 2023, a 12-month savings streak) and what's next (Level 3, safety net, home deposit).
5. Tap perks → see the +0.50% AER boost and the locked Level 3 perks.
6. Scroll to good money habits → 14-month savings streak, emergency fund at 70%, home deposit at 75%.
7. Just below → the mortgage card: "Your good money habits could put a home within reach." Tap → around £247,500 indicative, deposit 75% saved (on track for March 2028), and "no product fee at Level 3, you're £300 away".
8. Open profile → "Customer since 2023 · 3 years" → lifetime ladder *(Should, F-09)*.
9. (Optional) Trigger the 3-year anniversary celebration *(Should, F-10)*: tap "Customer since 2023 · 3 years" in the profile, or press `A`.

**Presenter shortcuts** on the demo page (not shown on screen): `R` resets everything, `A` shows the anniversary celebration.

## 9. Build approach (confirmed)
No Figma, deadline today → **clickable HTML/CSS/JS prototype**, phone-sized (390 × 844), dark mode. Plain HTML, CSS and JavaScript: no install or build step, opens in any modern browser.

- **Files:** `index.html` (demo page; `?variant=momentum` or `?variant=journey` shows a treatment), `explore.html` (explore page), `treatments.html` (the three treatments side by side, §13), shared `app.js` and `styles.css` for the phone prototype, and `data.js` for the mock data (a script rather than JSON, so the pages also work offline from a local copy). Every page renders the same prototype from the same data, so they can't drift apart.
- **iPhone frame:** drawn in CSS (rounded corners, notch, status bar showing 9:41). No Apple artwork or logos.
- **State:** the "try it" controls change a copy of the mock data in memory. Nothing is saved; refreshing resets it.
- **Hosting:** **GitHub Pages**, served from the `main` branch of this (public) repo. Anything pushed to `main` goes live within a couple of minutes. Test the link on the presentation laptop beforehand, and keep a local copy in case the venue Wi-Fi fails.
- **Backup:** record a 60-second screen capture of the demo flow, in case the link or laptop fails on the day.
- **Presenting:** open the demo page full screen in the browser (no address bar). Use browser zoom if the room needs bigger numbers.

**Mock data (Annthea):** customer (name, joined date, masked IDs, salary), level, the five pillars with values and thresholds, the next three monthly pillar check dates, portfolio items with balances, perks (locked/unlocked), net value lines with notes (lifetime and this year), habits, lifetime status progress, mortgage readiness (the six signals, indicative borrowing, deposit goal and progress), and, for the treatments, a year of progress history and milestones (§13).

## 10. Trust & compliance (UK)
- **Mock data only.** Every screen shows a small "Prototype: Grove is a fictitious bank" label.
- **FSCS:** the FSCS protection badge appears under the saver tile in My portfolio (F-06) and in the profile sheet's legal section (F-07), with the line "Eligible deposits protected up to £120,000 per person by the FSCS." Because Grove is fictitious, the prototype uses a **placeholder badge** in FSCS style rather than the official FSCS artwork, especially if hosted publicly on GitHub Pages. A real bank would use the official badge from FSCS's member resources.
- **Rates:** shown as **AER**, labelled "illustrative", with the base rate and the boost shown separately.
- **Net value:** carries a disclaimer explaining the method (§5.6) and that figures are illustrative.
- **Privacy:** customer number, sort code and account number are masked by default. From v1.2 the prototype shows its fake portfolio balances by default so the demo reads as real; "Hide balances" masks them (and the Momentum hero amounts). A real app should let customers choose the default.
- **Mortgage (§5.7):** indicative figures only, no credit decision. The repossession risk warning appears on the sheet. A real bank's compliance team would decide whether the card itself also needs it (it's a financial promotion), so the prototype also shows it on the card as small print, to be safe. No rates are shown. The card is easy to dismiss and to turn off for good. Using Grove's own data to personalise the card is covered by the privacy notice, with an opt-out.
- **Lifetime ISA:** the tile and sheet say, in plain words, that withdrawing for anything other than a first home (up to £450,000) or retirement from 60 costs a 25% government charge.
- **Fair treatment:** requirements, downgrade rules and the grace period are fully disclosed, in line with the spirit of the FCA's Consumer Duty and its "fair, clear and not misleading" rule for financial promotions.

## 11. Decisions made (v1.2)
- [x] Bank name: **Grove**, final (§2)
- [x] Region: **UK** (£, AER, current account, FSCS)
- [x] Levels: 5 pillars, tenure is just one pillar, ring shows 4 of 5 for Annthea (§5)
- [x] Annthea's missing pillar: balance, £5,000 average (§4)
- [x] Value shown net of fees and interest paid, with realistic figures (§5.6)
- [x] Lifetime status needs both requirements (§5.4)
- [x] Demo persona: **Annthea** (renamed from Alex, then Alison) only (§8)
- [x] Mortgage: discreet readiness card for eligible customers, plus a Level 3 "no product fee" perk. **No Level 4** (§5.2, §5.7)
- [x] Level 3 needs all 5 pillars, including balance (§5.2)
- [x] Annthea's salary: **£55,000**, indicative borrowing £247,500 (§4, §5.7). £100,000 was considered and dropped: it weakens the "habits, not wealth" story, makes being £300 short of a £5,000 balance unbelievable, and 4.5× would be £450,000 of borrowing, which takes the home over the Lifetime ISA's £450,000 property limit
- [x] Annthea's deposit: 75% saved in a Grove Lifetime ISA, not counted in the balance pillar (§4, §5.1)
- [x] Demo audience: the hackathon audience at the final demo (§8)
- [x] Demo setup: a demo page with an iPhone-style frame for the live demo, then an explore page with an explainer and "try it" controls shared afterwards (§8)
- [x] Build approach: plain HTML/CSS/JS, one shared prototype for every page (§9)
- [x] Hosting: GitHub Pages from the `main` branch (§9). `prototype` was merged into `main` and tagged **v1.0**
- [x] Full colour palette, including the supporting colours added during the build (§2)
- [x] Habits section labelled **"Your good money habits"** in the app (F-08), replacing "Your financial habits"
- [x] v1.1: level card gets a "Close the £300 gap" action and "Reach Level 3" sheet; the next step says "reach" (not "keep") a £5,000 average balance (§5.3, F-03)
- [x] v1.1: products section renamed **"My portfolio"** (was "My products"). In v1.2 the pillar was renamed too: **Portfolio**, "Portfolio pillar met: 4 items (3 needed)" (§5.1, F-06)
- [x] v1.1: net value card eyebrow shortened to "Your Grove value", legend one item per line with amounts right-aligned (F-04)
- [x] v1.2: fake portfolio balances shown by default; "Hide balances" still masks them (§10, F-06)
- [x] v1.2: pillar P3 renamed **Portfolio** to match "My portfolio" (§5.1)
- [x] v1.2: breakdown explains why bonus interest is small, with a note under the line (§5.6)
- [x] v1.2: Journey shows the full perks list again, below My portfolio (§13)
- [x] v1.2: "Your journey" timeline added to Current, after the value card and before perks (F-17, §6)
- [x] v1.2: Grove logo added to the app header (§2, F-01); Journey keeps the full level card with the ring above its hero (§13)
- [x] v1.2: two design treatments, Momentum and Journey, built for comparison on `treatments.html`; which one carries forward is still open (§12, §13)

## 12. Open decisions
- [ ] **[Proposed]** Which treatment carries forward: Current, A · Momentum or B · Journey, or a mix (§13). One option is Journey's hero and timeline with Momentum's "What's moving" bars inside the habits card.

## 13. Design treatments (exploration, v1.2) [Proposed]

**Goal:** Annthea should see at a glance **how she's doing and which way she's heading**, and feel good about the direction of travel. Both treatments also shorten the screen by folding the long level / value / perks / habits stack into fewer cards: Momentum is about 25% shorter (about 2,470px → 1,850px of scroll) and Journey about 17% shorter (about 2,060px), because it keeps the full level card.

**Current also gets the timeline (v1.2):** the same "Your journey" timeline sits in Current after the value card (F-17, §6), without the progress bars on upcoming goals.

**How to see them:** [`treatments.html`](treatments.html) shows Current, A and B side by side. Each also opens on its own as `index.html?variant=momentum` or `index.html?variant=journey`. The explore page stays on Current.

**Shared by both**
- Same model, data, sheets and rules as Current. The mortgage card still sits below the habits content, never above level, value or perks (F-15). My portfolio is unchanged.
- **Compact level card** (Momentum only; Journey keeps the full level card): a small 4/5 ring, "Grove · Level 2", "£300 from Level 3" and the "Close the £300 gap" button (§5.3). Tapping it opens Levels & pillars.
- **Benefits card:** replaces the net value card and the perks list (Journey also shows the full perks list again, below My portfolio). It shows £344 since 2023 and £113 this year (tap for the breakdown), then one row, "4 perks working for you · 4 more unlock at Level 3", that opens All perks.
- **Mock history** in `data.js` (`progress`). Past milestones: joined Grove (March 2023, Lifetime ISA in April), Level 2 (October 2023), safety net past halfway (February 2026), 12-month savings streak (September 2026), a year of paying the card in full (November 2026). Savings (easy-access saver + Lifetime ISA) went from £16,450 in December 2025 to £22,950 now (+40%), rising in 11 of 12 months with a dip in July (holiday). A year ago: safety net £2,700 (45%), deposit £13,750 (55%), 2-month streak, 3 of 5 pillars.

**A · Momentum: progress as a trend**
1. **"Your direction of travel"** hero: "↑ 40% · Your savings are growing · Up in 11 of the last 12 months", a 12-month line chart with a dashed line showing where she started. The amounts (£16,450 → £22,950) follow the same Show / Hide balances setting as My portfolio, so they show by default (§10). If she hides balances, the percentage still tells the story without exposing any money.
2. Compact level card.
3. **"What's moving"** (vs December 2025) replaces the habits card: "4 of 4 heading the right way", then safety net 45% → 70% and home deposit 55% → 75%, as bars with a faint marker where she was a year ago, then streak 2 → 14 months and pillars 3 → 4 of 5.
4. "What Grove gives back" benefits card.

**B · Journey: progress as a path** (the favourite so far)
1. **The full level card** from Current, with the 4/5 ring, next step and "Close the £300 gap" (F-02, F-03). Added in v1.2 so she sees her level and her journey together.
2. **"Where you're heading"** hero: "You're on track for all 3 goals", then "Level 3 possible by 1 March 2027, your safety net around February 2028 and your home deposit around March 2028", with chips: savings up 40% this year, 14-month savings streak. It sums up all her goals rather than repeating the level card's next step. At Level 3 it reads "on track for both goals".
3. **"Your journey"** timeline, replacing the habits card. Past milestones are solid (the last two show, with "Show 3 earlier milestones"), then a pulsing **You are here** (Level 2 · 4 of 5 pillars · £344 back from Grove), then dashed upcoming steps: Level 3 (possible by 1 March 2027; the button lives on the level card, so it isn't repeated here), safety net complete (70% bar) and home deposit reached (75% bar). The timeline ends at her own deposit goal, not a mortgage, so the path never reads as a lending promise.
4. "Your benefits" card (£344 and the "4 perks working for you" summary row, which opens All perks).
5. Mortgage card and My portfolio, as in Current.
6. **"Your perks"**: the full perks list from Current (unlocked with ticks, then the locked Level 3 perks), back below My portfolio in v1.2 so every perk is visible on the screen without opening a sheet.

**Next to explore [Proposed]:** collapse the journey to a compact strip by default (past · You are here · next step) that expands to the full path on tap.

**Rules kept:** dates for Level 3 say "possible by", because they depend on her paying in. Every chart, bar and timeline step has a text alternative. The pulse respects Reduce Motion. No new perks are tied to borrowing.
