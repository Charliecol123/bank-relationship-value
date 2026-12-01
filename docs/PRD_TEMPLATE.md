# PRD: [Bank Name] — Relationship Value & Loyalty Experience

> **How to use this template:** Replace every `[bracketed]` placeholder. Delete guidance blocks (`> 💡`) once a section is filled in. Answer the questions in [`PRD_QUESTIONS.md`](PRD_QUESTIONS.md) first. Most sections below map to a numbered question group (e.g. **Q-B**).

| Field | Value |
|---|---|
| Product | [Bank name] mobile app: "[Feature name, e.g. My Relationship]" |
| Author | [Name] |
| Status | Draft / In Review / Approved |
| Version | 0.1 |
| Last updated | [YYYY-MM-DD] |
| Repo | [github.com/…] |
| Prototype link | [Figma / Expo / web URL] |

---

## 1. Summary (TL;DR)

> 💡 Three sentences: who it's for, what they can now see or do, and why it matters to them and to the bank.

[Bank] customers can't see the value of their relationship with us. This feature gives every customer one home for their **tier, lifetime progress, rewards balance, wallet, offers and benefits**, so the relationship feels earned and visible, and the next milestone is always clear.

---

## 2. Problem & Opportunity (Q-A)

### 2.1 Customer problem
- [e.g. "I've banked here for 9 years and nothing in the app acknowledges it."]
- [e.g. "I don't know what I'd gain by moving my mortgage or paycheck here."]

### 2.2 Business problem
- [e.g. Low product-per-customer ratio, attrition at the 12-month mark, low rewards engagement]

### 2.3 Inspiration & benchmark
Hospitality loyalty apps make long-term value tangible: a progress gauge toward the next tier, a "member since" tenure marker, a lifetime-status ladder, and a single wallet of awards. This PRD brings those patterns to banking.

| Hospitality pattern | Banking translation (proposed) |
|---|---|
| Nights stayed (annual) | **Qualifying activity**: [e.g. relationship balance, direct deposit months, card spend] |
| Lifetime nights | **Lifetime relationship metric**: [e.g. total years, lifetime rewards earned, lifetime fees saved] |
| Years at Silver+ | **Years at a given tier or higher** |
| Points balance | **Rewards balance** (points / cashback) |
| Awards (free-night certificates) | **Earned perks** (fee waivers, rate boosts, ATM refunds) |
| Gift cards | **Gift cards / statement credits** |
| Promotions & offers | **Merchant offers / product offers** |
| Member benefits | **Tier benefits** |
| "Book a stay to begin earning" | **"Make your first deposit to start earning"** empty state |

---

## 3. Goals, Non-Goals & Success Metrics (Q-B)

### 3.1 Goals
1. [Make relationship value visible within 1 tap of app open]
2. [Make the next tier and how to reach it obvious]
3. [Increase product adoption via benefit-led nudges]

### 3.2 Non-goals (v1)
- [e.g. Real money movement, real credit decisioning, partner integrations]

### 3.3 Success metrics
| Metric | Type | Baseline | Target | How measured |
|---|---|---|---|---|
| [% MAU who view Relationship tab weekly] | Engagement | [ ] | [ ] | [analytics event] |
| [Products per customer] | North star | [ ] | [ ] | [ ] |
| [Rewards redemption rate] | Value | [ ] | [ ] | [ ] |
| [12-month retention] | Retention | [ ] | [ ] | [ ] |
| [CSAT / "I feel valued" survey score] | Sentiment | [ ] | [ ] | [ ] |

### 3.4 Guardrail metrics
- [e.g. No increase in support contacts about tier confusion; no increase in complaints about rewards]

---

## 4. Users & Personas (Q-C)

| Persona | Snapshot | Key job-to-be-done | Starting state in app |
|---|---|---|---|
| **New customer** | [Opened account < 30 days] | "Show me why I chose this bank" | Empty states, tier 1 |
| **Loyal mid-tier** | [5+ yrs, checking + card] | "What am I close to unlocking?" | Mid progress |
| **Top tier** | [Wealth / premier] | "Recognise me, don't make me hunt for perks" | Max tier, lifetime track |
| **[Lapsed]** | [ ] | [ ] | [ ] |

---

## 5. Tier & Value Model (Q-D) ⭐ *core of the product*

### 5.1 Tiers
| Tier | Annual qualification | Key benefits | Badge / color |
|---|---|---|---|
| [Member] | [Default] | [ ] | [ ] |
| [Silver] | [e.g. $X avg balance OR Y qualifying months] | [ ] | [ ] |
| [Gold] | [ ] | [ ] | [ ] |
| [Platinum] | [ ] | [ ] | [ ] |

### 5.2 Lifetime status
| Lifetime tier | Requirement A | Requirement B | Benefit |
|---|---|---|---|
| [Lifetime Silver] | [e.g. 10 years as customer] | [e.g. 5 years at Silver+] | [Status never expires] |
| [Lifetime Gold] | [ ] | [ ] | [ ] |

### 5.3 Rewards currency
- Name: [e.g. "Coins", "Points", cashback in $]
- Earn rules: [ ]
- Redemption options: [ ]
- Expiry: [ ]
- Display value: [e.g. "12,400 pts ≈ $124"]

### 5.4 "Total relationship value" (differentiator)
> 💡 Hotels don't show this; a bank can. Decide what goes into the number and how you'll stay honest about it.
- Components: [interest earned] + [fees waived] + [rewards redeemed] + [rate discounts] + [other]
- Time window: [lifetime / YTD / both]
- Disclaimer copy: [ ]

---

## 6. Feature Requirements

> 💡 Each feature lists the **screenshot reference**, a **user story**, **requirements** (MUST / SHOULD / COULD) and **acceptance criteria**. Number them so GitHub issues can link back (e.g. `F-03`).

### F-01 · Personalised header & collapsing name bar
*Reference: brand-gradient header with member name + profile icon; collapses to a compact sticky bar on scroll.*
- **Story:** As a customer, I see my name and get to my profile in one tap from anywhere on the tab.
- MUST: Greeting with preferred name; profile avatar button opens F-10.
- SHOULD: Header collapses smoothly on scroll and stays sticky.
- COULD: Time-of-day greeting; tier-tinted gradient.
- **Acceptance:** [ ]

### F-02 · Tier card ("Your Level")
*Reference: badge icon + "Your Level >" + tier name.*
- **Story:** As a customer, I instantly know my tier and can tap through for details.
- MUST: Tier badge, tier name, chevron to tier detail screen.
- SHOULD: Tier expiry / requalification date.
- **Acceptance:** [ ]

### F-03 · Progress gauge toward next tier
*Reference: semi-circular arc gauge; empty state "Book a stay to begin earning nights!"*
- **Story:** As a customer, I can see how close I am to the next tier and what to do next.
- MUST: Arc showing current vs. required qualifying metric; next-tier label.
- MUST: Empty state with illustration and one clear first action.
- SHOULD: Multiple qualification paths (e.g. balance **or** activity) shown as segmented or stacked arcs.
- COULD: Animated fill on load; celebratory moment on tier-up.
- **Acceptance:** Gauge reflects data within [x]; empty state shown when metric = 0; screen reader announces "X of Y [metric] toward [tier]".

### F-04 · Education / "Maximise your membership" card
*Reference: icon tile + title + 2-line truncated description.*
- **Story:** As a new customer, I learn which perks I already have.
- MUST: Dismissible or rotating content cards; deep link to benefits guide.
- **Acceptance:** [ ]

### F-05 · Account activity entry point
*Reference: full-width "View Account Activity >" button.*
- MUST: Activity feed of qualifying events and rewards earned/redeemed (not just transactions).
- SHOULD: Filter by type (earned, redeemed, tier progress).
- **Acceptance:** [ ]

### F-06 · Rewards balance & quick actions
*Reference: "Points Balance 0" + Earn / Redeem / More tiles.*
- MUST: Balance with currency equivalent; **Earn** (ways to earn), **Redeem** (catalogue), **More** (transfer, history, rules).
- SHOULD: Balance-change animation; "pending" rewards.
- **Acceptance:** [ ]

### F-07 · Wallet summary (Awards, Gift Cards)
*Reference: Awards row with count badge, Gift Cards row with count badge, "View Wallet >".*
- MUST: Count of active earned perks and gift cards / credits; tap through to detail.
- SHOULD: Expiring-soon indicator.
- **Acceptance:** [ ]

### F-08 · Promotions & offers carousel
*Reference: horizontally scrolling image cards + "View More →" + "10+ Offers for You".*
- MUST: Personalised offers carousel; offer count summary; offer detail with terms.
- SHOULD: Activate / save offer; "new" and "expiring" labels.
- **Acceptance:** [ ]

### F-09 · Tier benefits row
*Reference: circular icon row (Wi-Fi, member rates, mobile check-in) + "View More →".*
- MUST: Benefits unlocked at current tier; locked benefits for next tier shown greyed with "Unlock at [tier]".
- **Acceptance:** [ ]

### F-10 · Profile sheet
*Reference: modal with badge, name, "Member Since 2016", member number, Lifetime Progress pill.*
- MUST: Name, tier badge, **customer since [year]**, masked customer ID with copy action, lifetime progress pill linking to F-11.
- MUST: My Profile (Personal Information, Wallet, Preferences); Settings (Security, Support, Privacy & Account Management, Sign Out).
- **Acceptance:** Customer ID masked by default (e.g. ••••5931); sign-out asks for confirmation.

### F-11 · Lifetime status screen
*Reference: "Lifetime Status": next tier, two progress bars (lifetime metric, years at tier+), About section, tier ladder, share button.*
- **Story:** As a long-standing customer, I see my progress toward permanent status and exactly what each lifetime tier needs.
- MUST: Next lifetime tier; one progress bar per requirement with current / target values; ladder of all lifetime tiers and requirements; explanatory copy.
- SHOULD: Share achievement (image card, no sensitive data).
- COULD: Projected date to reach next tier at current pace.
- **Acceptance:** [ ]

### F-12 · Navigation
*Reference: floating pill tab bar (Home, Book, Trips, Wishlists, Account).*
- Banking tabs: [e.g. Home · Pay · Accounts · Goals · Me]
- MUST: Relationship experience lives in [tab]; active tab highlighted; respects safe areas.

### F-13 · [Bank-only] Total relationship value dashboard *(new, not in benchmark)*
- [Define from §5.4]

### F-14 · [Optional] Milestones & celebrations
- [Anniversaries, tier-ups, first $1k saved]

---

## 7. UX & Design Principles (Q-F)

1. **Value first, upsell second.** Show what they *have* before what they could get.
2. **Always show the next step.** Every progress element has one clear action.
3. **Empty states are onboarding.** Zero is a starting line, not a dead end.
4. **Progress is honest.** No dark patterns, and requirements are fully disclosed.
5. [Your principle]

### 7.1 Visual language
- Brand color(s): [ ] · Dark / light mode: [ ] · Typography: [ ] · Iconography: [ ] · Tier colors: [ ]

### 7.2 Key screens & flows
| Flow | Steps | Notes |
|---|---|---|
| First open (new customer) | [ ] | Empty states |
| Check progress | [ ] | |
| Tier-up moment | [ ] | Celebration |
| Redeem reward | [ ] | |

### 7.3 Accessibility
- WCAG 2.2 AA; gauges and bars have text equivalents; Dynamic Type up to [XXL] without truncating key numbers; motion respects Reduce Motion.

### 7.4 Content & tone
- Voice: [ ] · Words to avoid: [ ] · Example empty-state copy: [ ]

---

## 8. Data & Logic (Q-G)

### 8.1 Data model (prototype)
```
Customer { id, preferredName, customerSince, tierId, lifetimeTierId }
Tier { id, name, rank, color, requirements[], benefits[] }
Progress { customerId, metric, current, target, periodEnd }
LifetimeProgress { customerId, requirement, current, target }
RewardsBalance { customerId, points, cashEquivalent, pending }
WalletItem { id, type: perk|giftCard|credit, title, value, expiresAt }
Offer { id, title, image, terms, expiresAt, activated }
Benefit { id, title, icon, tierRequired }
ActivityEvent { id, type, amount, date, description }
```

### 8.2 Business rules
- Tier evaluation cadence: [monthly / annual]
- Grace period on downgrade: [ ]
- Rounding & display rules: [ ]

### 8.3 Mock data scenarios (for the prototype)
- [ ] New customer (all zeros)
- [ ] Mid-tier, 60% to next tier
- [ ] Top tier, on the lifetime track
- [ ] Edge cases: expiring rewards, downgrade warning, maxed out

---

## 9. Technical Approach (Q-H)

- Platform: [React Native / Expo / SwiftUI / Next.js web]
- State / data: [local JSON mock / Supabase / Firebase]
- Charts: [react-native-svg / Victory / custom SVG arc]
- Analytics events: [`relationship_viewed`, `tier_detail_opened`, `offer_activated`, …]
- Repo structure: [ ]

---

## 10. Trust, Privacy & Compliance (Q-I)

> 💡 It's a fictitious bank, but designing for these makes the prototype credible.
- Customer ID and balances masked by default; biometric re-auth for sensitive screens.
- Rewards terms disclosed before activation (consumer-protection style clarity).
- "Total value" figures carry a clear methodology disclaimer.
- Shared achievement cards contain no account data.
- [Region-specific notes: e.g. US Reg DD / UK Consumer Duty]

---

## 11. Release Plan & Milestones (Q-J)

| Milestone | Scope | Target date |
|---|---|---|
| M0: Clickable prototype | F-01 → F-03, F-06, F-10 with mock data | [ ] |
| M1: Full loyalty tab | F-04 → F-09, F-11 | [ ] |
| M2: Differentiators | F-13, F-14 | [ ] |
| M3: Usability testing | [n] participants | [ ] |

---

## 12. Risks, Assumptions & Open Questions

| # | Type | Description | Mitigation / owner |
|---|---|---|---|
| 1 | Risk | Tiers feel exclusionary to low-balance customers | Include activity-based path |
| 2 | Assumption | Customers value recognition as much as rewards | Validate in testing |
| 3 | Open | [ ] | [ ] |

---

## 13. Appendix
- Benchmark screenshots: `/docs/benchmarks/` (for internal reference only; don't ship third-party branding)
- Glossary: [Tier, Qualifying activity, Lifetime status, Perk, …]
- Changelog
