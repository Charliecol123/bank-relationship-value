/* Grove prototype: mock data for Annthea. All data is fictitious.
   Loaded as a script (not JSON) so the pages also work offline from file://. */
window.GROVE_DATA = {
  customer: {
    firstName: "Annthea",
    fullName: "Annthea Reid",
    initials: "AR",
    joinedYear: 2023,
    joinedLabel: "14 March 2023",
    tenureYears: 3,
    reviewLabel: "14 March",
    graceUntil: "14 September 2027",
    customerNumber: { masked: "•••• 5931", full: "4081 5931" },
    sortCode: { masked: "••-••-41", full: "04-00-41" },
    accountNumber: { masked: "•••• 2718", full: "3184 2718" },
    salary: 55000
  },

  heldLevel: 2,
  balanceThreshold: 5000,
  balance3mAvg: 4700,
  balanceChecks: ["1 January 2027", "1 February 2027", "1 March 2027"], // next three monthly pillar checks

  pillars: [
    { id: "P1", name: "Income in", rule: "Salary or £500+ paid in, in each of the last 3 months", status: "Salary paid in every month", hint: "get your salary or £500+ paid in each month" },
    { id: "P2", name: "Saving habit", rule: "Saved in at least 6 of the last 12 months", status: "14 months in a row", hint: "save something in 6 of the last 12 months" },
    { id: "P3", name: "Portfolio", rule: "Hold 3 or more items in your Grove portfolio", status: "4 items", hint: "hold 3 or more items in your Grove portfolio" },
    { id: "P4", name: "Tenure", rule: "Grove customer for 2+ years", status: "3 years", hint: "stay with Grove for 2 years" },
    { id: "P5", name: "Balance", rule: "£5,000+ average across current account and easy-access saver (last 3 months)", status: "", hint: "" }
  ],

  levels: [
    { level: 1, requirement: "Open a current account" },
    { level: 2, requirement: "Any 3 of 5 pillars" },
    { level: 3, requirement: "All 5 pillars" }
  ],

  perks: [
    { level: 1, icon: "target", title: "Savings goals", detail: "Set goals and track them in the app" },
    { level: 1, icon: "pulse", title: "Financial health check", detail: "A yearly check-in on your money" },
    { level: 1, icon: "chart", title: "Spending insights", detail: "See where your money goes each month" },
    { level: 2, icon: "percent", title: "+0.50% AER savings boost", detail: "Your saver earns 3.75% AER instead of 3.25% (illustrative)" },
    { level: 2, icon: "globe", title: "No fees on card spending abroad", detail: "Saves the standard 2.99% fee" },
    { level: 2, icon: "cash", title: "No ATM fees abroad", detail: "Saves £1.50 + 2.99% per withdrawal" },
    { level: 2, icon: "chat", title: "Priority chat", detail: "Jump the queue when you message us" },
    { level: 3, icon: "percent", title: "+1.00% AER savings boost", detail: "Replaces the Level 2 boost (illustrative)" },
    { level: 3, icon: "card", title: "1% cashback on debit card", detail: "Up to £15 a month, on your debit card only" },
    { level: 3, icon: "person", title: "Dedicated money coach", detail: "One named person who knows your goals" },
    { level: 3, icon: "house", title: "No product fee on a Grove mortgage", detail: "Saves £999" }
  ],

  netValue: {
    lifetime: {
      label: "since 2023",
      lines: [
        { label: "Bonus interest (+0.50% AER)", amount: 33, note: "On your easy-access saver only, since you reached Level 2 in October 2023. It grows as your saver grows." },
        { label: "Card fees abroad waived", amount: 262 },
        { label: "ATM fees abroad waived", amount: 49 },
        { label: "Cashback", amount: 0, note: "Level 3 perk" },
        { label: "Fees and interest you paid", amount: 0, negative: true, note: "Card paid in full, no overdraft" }
      ],
      total: 344
    },
    year: {
      label: "this year",
      lines: [
        { label: "Bonus interest (+0.50% AER)", amount: 17, note: "On your easy-access saver only. It grows as your saver grows." },
        { label: "Card fees abroad waived", amount: 81 },
        { label: "ATM fees abroad waived", amount: 15 },
        { label: "Cashback", amount: 0, note: "Level 3 perk" },
        { label: "Fees and interest you paid", amount: 0, negative: true, note: "Card paid in full, no overdraft" }
      ],
      total: 113
    }
  },

  habits: {
    streakMonths: 14,
    emergency: { saved: 4200, goal: 6000 },
    deposit: { saved: 18750, goal: 25000, paidIn: 15000, bonus: 3750, onTrack: "March 2028", home: 250000 },
    cardPaidInFull: { months: 12, of: 12 }
  },

  products: [
    { id: "current", name: "Current account", sub: "Salary paid in monthly", balance: 846 },
    { id: "saver", name: "Easy-access saver", sub: "3.75% AER incl. +0.50% boost", balance: 4200, savings: true },
    { id: "lisa", name: "Lifetime ISA", sub: "Home deposit · 75% saved", balance: 18750, savings: true },
    { id: "card", name: "Credit card", sub: "Paid in full every month", balance: 312, credit: true }
  ],

  mortgage: { multiple: 4.5, borrow: 247500, home: 250000, depositPct: 10, fee: 999 },

  // Used by the "Momentum" and "Journey" treatments. Savings = easy-access saver + Lifetime ISA.
  progress: {
    fromLabel: "Dec 2025",
    savings: [16450, 17010, 17580, 18130, 18700, 19260, 19820, 19560, 20260, 20940, 21620, 22300, 22950], // Dec 2025 → now; dip in July (holiday)
    monthsUp: 11,
    then: { emergency: 2700, deposit: 13750, streak: 2, pillars: 3 },
    milestones: [
      { when: "March 2023", title: "Joined Grove", detail: "Opened your current account, then your Lifetime ISA in April" },
      { when: "October 2023", title: "Reached Level 2", detail: "Your +0.50% savings boost started" },
      { when: "February 2026", title: "Safety net passed halfway", detail: "Half of your £6,000 goal" },
      { when: "September 2026", title: "12-month savings streak", detail: "Saved something every month for a year" },
      { when: "November 2026", title: "A year of paying your card in full", detail: "No card interest paid" }
    ],
    emergencyDue: "February 2028"
  },

  lifetime: [
    { name: "Lifetime Level 2", a: { label: "Years as a customer", have: 3, need: 7 }, b: { label: "Annual reviews at Level 2+", have: 3, need: 5 } },
    { name: "Lifetime Level 3", a: { label: "Years as a customer", have: 3, need: 10 }, b: { label: "Annual reviews at Level 3", have: 0, need: 7 } }
  ]
};
