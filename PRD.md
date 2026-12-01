# PRD: [Grove]* — Relationship Value & Levels

| Field | Value |
|---|---|
| Product | Mobile banking app: **My Relationship** tab |
| Status | Draft v0.2 (class exercise / hackday) |
| Last updated | 2026-12-01 |
| Deadline | 2026-12-01 (today) |
| Template & questions | [`docs/PRD_TEMPLATE.md`](docs/PRD_TEMPLATE.md) · [`docs/PRD_QUESTIONS.md`](docs/PRD_QUESTIONS.md) |

\* Items marked **[Proposed]** are suggestions waiting for a decision. See §11.

---

## 1. Summary

A fictitious bank's app gets a **My Relationship** tab, based on hotel and travel loyalty apps. It shows customers their **level**, the **good financial habits** they've built, the **products** they hold, the **perks** they've unlocked (such as a better savings rate), and one honest number: the **lifetime value** they've received from the bank.

## 2. Brand & feeling

- **Feeling:** safe, secure, and helping me build my financial future.
- **Name:** a single word about growth. Shortlist **[Proposed]**:

| Name | Club name | Why it fits |
|---|---|---|
| **Grove** *(leading)* | Grove Rooted, Level 1 / 2 / 3 | Calm and steady, a place where things grow |
| Canopy | Canopy Club, Level 1 / 2 / 3 | Shelter and protection, plus growth |
| Sprout | Sprout Plus, Level 1 / 2 / 3 | Friendly and young, less serious |
| Evergreen | Evergreen Circle, Level 1 / 2 / 3 | Lasting and dependable, fits "lifetime" |

- **Visual direction:** dark mode, fresh, cool and modern. Near-black background, cool mint/teal accent for growth, soft glass cards, rounded corners, large numbers. **[Proposed]** palette: background `#0E1113`, card `#171B1E`, accent `#5EE6B0`, secondary `#7CC4FF`, text `#F2F5F4`.

## 3. Goals & success metrics

**Customers should come away:**
1. Reassured that they're getting real value from the bank.
2. Able to see progress on good financial habits, saving above all.
3. More confident about money.
4. Recognised for tenure and loyalty.

| Metric | Target **[Proposed]** |
|---|---|
| Weekly visits to My Relationship (% of MAU) | 40% |
| Customers moving up a level within 12 months | +15% |
| Products per customer | 2.1 → 2.6 |
| "I feel valued by my bank" survey score | +20 pts |
| Guardrail: complaints about level confusion | No increase |

**Non-goals (v1):** real money movement, real credit decisions, a points currency.

## 4. Primary persona: loyal mid-tier customer

**Alex, 34. Customer for 3 years. Grove Rooted Level 2.**
- Holds checking (salary paid in), a savings account and a credit card.
- Has saved every month for 14 months; emergency fund is 70% of the way to 3 months' expenses.
- Gets a **savings rate boost** because of Level 2.
- Wants to know: *"Is staying with this bank worth it? What am I close to unlocking?"*
- In the demo, Alex shows **what success looks like**.

## 5. Levels & value model

### 5.1 How customers progress (in place of hotel nights)
Levels are earned through **healthy financial habits and relationship depth**, not just wealth, so low-balance customers can still progress.

| Pillar | Example qualifier |
|---|---|
| Salary in | Salary / direct deposit paid in for 3+ months |
| Saving habit | Saved something in 6 of the last 12 months |
| Products | Holds 2+ / 3+ / 4+ products |
| Tenure | Years as a customer |
| Balance (optional path) | Combined average balance above a threshold |

### 5.2 Levels **[Proposed]**
| Level | Requirement | Perks |
|---|---|---|
| **Level 1** | Open an account | No monthly fee, savings goals, financial health check |
| **Level 2** | 3 of 5 pillars met | **+0.50% savings rate boost**, no ATM fees worldwide, priority chat |
| **Level 3** | 4 of 5 pillars met + 2 years' tenure | **+1.00% rate boost**, no FX fees, 1% cashback on card, dedicated advisor |

Levels are re-checked yearly, with a 6-month grace period before any downgrade.

### 5.3 Lifetime status
| Lifetime level | Requirement A | Requirement B |
|---|---|---|
| Lifetime Level 2 | 7 years as a customer | 5 years at Level 2 or above |
| Lifetime Level 3 | 10 years as a customer | 7 years at Level 3 |

### 5.4 Why there's no points currency
Points are hard to value fairly in banking. Instead, every perk is **counted in real dollars** and adds up to:

### 5.5 Lifetime value ("What being with us has earned you")
`Lifetime value = bonus interest from rate boosts + fees waived + cashback`

Mock example for Alex: **$1,284 since 2023** = $612 bonus interest + $318 fees waived + $354 cashback. The figure is shown for both **lifetime** and **this year**. Tapping it shows the breakdown and how it was calculated.

## 6. Features (choose for prototype)

Proposed priority (M = Must, S = Should, C = Could). **Edit this column to choose.**

| # | Feature | Based on | Priority |
|---|---|---|---|
| F-01 | Greeting header that collapses on scroll, profile button | Bonvoy header | M |
| F-02 | Level card ("Grove Rooted · Level 2 ›") | "Your Level" | M |
| F-03 | Progress ring: "3 of 4 pillars toward Level 3" plus next step | Arc gauge | M |
| F-04 | **Lifetime value card** ($1,284 with breakdown) | *New, bank-only* | M |
| F-05 | Perks unlocked (rate boost, no ATM fees) and locked Level 3 perks | Member benefits | M |
| F-06 | My products overview: tiles for checking, savings and card, each marked if it counts toward next level | Points / wallet | M |
| F-07 | Profile sheet: "Customer since 2023 · 3 years", masked ID, settings | Profile sheet | M |
| F-08 | Financial habits tracker: savings streak, emergency fund %, on-time payments | *New* | S |
| F-09 | Lifetime status ladder with two progress bars | Lifetime Status | S |
| F-10 | Milestones: 3-year anniversary, level-up celebration | *New* | S |
| F-11 | Activity feed: perks earned, level progress events | Account activity | C |
| F-12 | Personal offers carousel | Promotions | C |
| F-13 | Education cards ("Get to know your perks") | Maximize membership | C |
| F-14 | Bottom nav: Home · Pay · Accounts · Grow · Me | Tab bar | M |

**Acceptance criteria (Must features):**
- F-03: Given Alex has 3 of 4 required pillars, the ring shows 75% and "1 more to Level 3: save for 2 more months". Screen readers announce the same text.
- F-04: The total equals the sum of its parts. Tapping it shows the breakdown and a methodology note.
- F-05: Locked perks are visually distinct and labelled "Unlocks at Level 3".
- F-07: The customer ID is masked (•••• 5931) by default; tenure shows in years.

## 7. UX principles
1. **Value first, upsell second.**
2. **Always show the next step.**
3. **Progress is honest:** requirements fully disclosed, no dark patterns.
4. **Celebrate habits, not just wealth.**
5. **Accessible:** WCAG 2.2 AA, text alternatives for rings and bars, honour Reduce Motion.

## 8. Demo flow
1. Open app → My Relationship: Level 2, ring at 75%, **$1,284 lifetime value**.
2. Tap the value → breakdown.
3. Tap perks → see the +0.50% rate boost and locked Level 3 perks.
4. Open profile → "Customer since 2023 · 3 years" → lifetime ladder.
5. (Optional) Trigger the 3-year anniversary celebration.

## 9. Build approach **[Proposed]**
No Figma, deadline today → **clickable HTML/CSS/JS prototype**, phone-sized, dark mode, mock JSON data. It opens in any browser and can be hosted free on GitHub Pages. No install or build step.

## 10. Trust & compliance
Mock data only. Balances and ID are masked by default. Lifetime value carries a disclaimer about how it's calculated. Rate boosts are labelled as illustrative.

## 11. Open decisions
- [ ] Final bank name (§2)
- [ ] Feature priorities (§6)
- [ ] Build approach confirmed (§9)
- [ ] Region (US / UK), which affects currency and disclosure wording
