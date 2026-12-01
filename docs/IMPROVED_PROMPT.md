# Improved Prompt (optional)

Use this once you've answered [`PRD_QUESTIONS.md`](PRD_QUESTIONS.md). Paste it into Claude with your answers and the benchmark screenshots attached.

---

```text
ROLE
You are a senior product manager and CX/UX designer with deep experience in
consumer banking and loyalty programs.

CONTEXT
I'm building a prototype for a fictitious bank called [BANK NAME] for a hackday.
I want customers to see the value of their relationship with the bank, the same
way hotel loyalty apps show tier, lifetime progress, points, wallet, offers and
benefits. Attached are benchmark screenshots from a hotel loyalty app for
inspiration only. Do not copy its branding, names or copy.

INPUTS
1. PRD template: PRD_TEMPLATE.md (attached / below)
2. My answers to the discovery questions: (pasted below)
3. Benchmark screenshots (attached)

TASK
1. Fill in every section of the PRD template using my answers. Where I said
   "don't know", propose a sensible default, mark it **[Proposed]**, and add it
   to Open Questions.
2. Translate each benchmark pattern into a banking-native equivalent and
   explain why it fits banking (or why it doesn't).
3. Add at least two features a bank can offer that a hotel can't (e.g. total
   relationship value: interest earned plus fees saved).
4. Write user stories plus testable acceptance criteria (Given/When/Then) for
   every MUST requirement.
5. Produce a mock-data JSON file covering: new customer, mid-tier, top tier,
   and two edge cases.
6. Break the work into GitHub issues: title, description, labels
   (feature/design/data), milestone, and dependencies.

CONSTRAINTS
- Prototype stack: [STACK]. Mock data only, no real money movement.
- WCAG 2.2 AA. Every gauge or progress bar needs a text equivalent.
- No dark patterns. Tier requirements fully disclosed.
- Region: [REGION]. Use plain-language disclosures.
- Tone: [TONE].

OUTPUT FORMAT
- `PRD.md`: completed PRD, GitHub-flavored markdown
- `mock-data.json`
- `ISSUES.md`: issue list ready to paste into GitHub
Before writing, list any contradictions in my answers and ask up to 5
clarifying questions. Then proceed.

MY ANSWERS
[paste answers here]
```
