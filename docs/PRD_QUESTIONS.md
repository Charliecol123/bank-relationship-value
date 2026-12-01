# PRD Discovery Questions

Answer these in order. Short answers are fine, and "don't know yet" is a valid answer (it becomes an Open Question in §12). Each group maps to a section of [`PRD_TEMPLATE.md`](PRD_TEMPLATE.md).

⭐ = answer this before building the prototype.

---

## Q-A · Vision & problem (→ §1–2)
1. ⭐ What's the bank's name, and what's its personality in three words? (e.g. "warm, modern, rewarding")
2. ⭐ What kind of bank is it? Digital-only neobank, traditional retail, credit union, premium or wealth?
3. ⭐ In one sentence, what should a customer *feel* after opening this screen?
4. What's the biggest frustration your target customer has with their current bank's app?
5. What business problem does this solve: retention, cross-sell, engagement, deposits, or something else?
6. Which parts of the Bonvoy screens excite you most, and which would you drop?

## Q-B · Goals & metrics (→ §3)
7. ⭐ If this works, what are the top 3 things that change?
8. What's your north-star metric? (e.g. products per customer, primary-bank rate)
9. What must *not* get worse? (guardrails: complaints, support calls, perceived pushiness)
10. What's explicitly out of scope for v1?

## Q-C · Users (→ §4)
11. ⭐ Who's the primary persona for the prototype: new, loyal mid-tier, or top tier?
12. What age range, life stage and financial situation do they have?
13. Should low-balance customers be able to reach top tiers? Through what route?
14. Is this for individuals only, or also joint accounts, families or small businesses?

## Q-D · Tier & value model (→ §5) ⭐ *most important group*
15. ⭐ What do customers "earn" that's equivalent to hotel nights? Options: average balance, months with direct deposit, number of products, card spend, years as customer, or a blend.
16. ⭐ How many tiers, and what are they called? (Avoid Silver/Gold/Platinum if you want to stand out.)
17. ⭐ What does each tier unlock? (fee waivers, rate boosts, ATM refunds, FX discounts, priority support, cashback multipliers…)
18. Is qualification annual (resets each year) or rolling?
19. Do you want a **lifetime status** track? What are its two requirements (e.g. 10 years + 5 years at tier 2)?
20. ⭐ Is there a rewards currency? Points or cashback? What's it called, and what is 1 unit worth?
21. How do customers earn and redeem it? Do rewards expire?
22. ⭐ Do you want a **"total relationship value"** number (interest earned + fees saved + rewards)? Lifetime, year-to-date, or both?
23. How should "Customer since [year]" be used? Just displayed, or does tenure affect tier?
24. What happens on downgrade? Grace period, warning, soft landing?

## Q-E · Features (→ §6)
25. ⭐ Rank F-01 to F-14 as Must / Should / Could / Won't for the first prototype.
26. What goes in the **wallet**: cards, earned perks, gift cards, statement credits, vouchers?
27. Who provides **offers**: the bank (product offers), merchants (cash-back offers), or both?
28. What's the "Earn" button for: education, a checklist of ways to earn, or one-tap product sign-ups?
29. What does "Redeem" lead to: a catalogue, pay-with-points, a statement credit, charity?
30. Should milestones be celebrated (tier-up, anniversaries, savings goals)? How loudly: confetti or a quiet badge?
31. Should customers be able to share achievements? Where?
32. What are the bottom tab names for your bank app, and which tab owns this experience?

## Q-F · Design & CX (→ §7)
33. ⭐ Brand color(s), and dark mode, light mode, or both?
34. Any apps whose look you love (besides Bonvoy)?
35. How should the progress gauge behave with **two qualification paths**? Two arcs, toggle, or "whichever is closer"?
36. What tone should copy have? Give an example empty-state line you'd like.
37. Accessibility targets beyond WCAG AA? (larger default text, simplified mode)
38. Which 3 flows matter most to demo? (e.g. first open → check progress → redeem)

## Q-G · Data (→ §8)
39. ⭐ Which mock customer scenarios should the prototype ship with? (new, mid-tier, top tier, edge cases)
40. How often should tier progress "refresh" in the story you tell? (daily, monthly)
41. Any realistic numbers you want used? (balances, years, point values)

## Q-H · Tech (→ §9)
42. ⭐ What will you build the prototype in? (React Native/Expo, SwiftUI, Next.js web, Figma only)
43. Mock JSON only, or a real backend (Supabase/Firebase)?
44. Do you want analytics events instrumented in the prototype?
45. Will others contribute on GitHub? (Affects issue templates, labels, contributing guide.)

## Q-I · Trust & compliance (→ §10)
46. Which region is the fictitious bank in? (US, UK, EU…) This shapes disclosure language.
47. What must be hidden by default (balances, customer ID)? Is biometric re-auth needed for anything?
48. How will you avoid the gamification feeling manipulative?

## Q-J · Timeline (→ §11)
49. ⭐ When do you need the prototype? (hackday deadline?)
50. Who are the testers or audience, and what decision should the demo drive?
