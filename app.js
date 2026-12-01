/* Grove prototype: the phone app, shared by the demo and explore pages.
   Usage: const app = Grove.mount(element, window.GROVE_DATA, { frame: true });
   All data is fictitious. */
(function () {
  "use strict";

  // ---------- Icons (24×24, stroke) ----------
  const P = {
    chevron: '<path d="M9 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    house: '<path d="M3.5 11L12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
    percent: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    cash: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    pulse: '<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    home: '<path d="M3.5 11L12 4l8.5 7V20h-5.5v-6h-6v6H3.5z"/>',
    payments: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>',
    accounts: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M16 12.5h2M3 9.5h18"/>',
    grow: '<path d="M12 20v-8"/><path d="M12 12c0-4 3-7 8-7 0 5-3 8-8 7z"/><path d="M12 14c0-3.5-2.5-6-7-6 0 4.5 2.5 6.5 7 6z"/>',
    me: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18.5c1.3-2.3 3.2-3.5 5.5-3.5s4.2 1.2 5.5 3.5"/>',
    reset: '<path d="M4 4v6h6"/><path d="M4.5 15a8 8 0 1 0 1.8-8.3L4 10"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>'
  };
  function icon(name, size) {
    size = size || 20;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || "") + "</svg>";
  }
  const STATUS_ICONS =
    '<svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" fill="#fff"/><rect x="5" y="5.5" width="3" height="6.5" rx="1" fill="#fff"/><rect x="10" y="3" width="3" height="9" rx="1" fill="#fff"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#fff"/></svg>' +
    '<svg width="16" height="12" viewBox="0 0 16 12" aria-hidden="true"><path d="M8 11.5l2.4-2.9a3.6 3.6 0 0 0-4.8 0z M3.2 6.2a7.2 7.2 0 0 1 9.6 0l-1.3 1.6a5.2 5.2 0 0 0-7 0z M0.6 3.1a11 11 0 0 1 14.8 0l-1.3 1.6a9 9 0 0 0-12.2 0z" fill="#fff"/></svg>' +
    '<svg width="27" height="13" viewBox="0 0 27 13" aria-hidden="true"><rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="rgba(255,255,255,.45)"/><rect x="2" y="2" width="18" height="9" rx="2" fill="#fff"/><rect x="24.5" y="4.5" width="2" height="4" rx="1" fill="rgba(255,255,255,.45)"/></svg>';

  const gbp = (n) => "£" + Math.abs(Math.round(n)).toLocaleString("en-GB");
  const pct = (a, b) => Math.max(0, Math.min(100, Math.round((a / b) * 100)));
  const reduceMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function greeting() {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  }

  // ---------- Model ----------
  function initialState(data) {
    return {
      balance: data.balance3mAvg,
      pillars: { P1: true, P2: true, P3: true, P4: true },
      buyingInterest: true,
      mortgageDismissed: false,
      mortgageOff: false,
      period: "lifetime",
      showBalances: true, // fake balances shown by default; "Hide balances" masks them
      showIds: false,
      topUp: null,
      showEarlier: false
    };
  }

  function derive(state, data) {
    const met = Object.assign({}, state.pillars, { P5: state.balance >= data.balanceThreshold });
    const ids = ["P1", "P2", "P3", "P4", "P5"];
    const count = ids.filter((id) => met[id]).length;
    const computed = count === 5 ? 3 : count >= 3 ? 2 : 1;
    const level = Math.max(computed, data.heldLevel);
    const grace = computed < data.heldLevel;
    const missing = ids.filter((id) => !met[id]);
    const gap = Math.max(0, data.balanceThreshold - state.balance);
    const readiness = met.P1 && met.P2 && state.buyingInterest; // other signals are always true for Annthea
    const showMortgage = readiness && !state.mortgageOff && !state.mortgageDismissed;
    return { met, count, computed, level, grace, missing, gap, readiness, showMortgage };
  }

  function pillarHint(id, state, data) {
    if (id === "P5") return "reach a " + gbp(data.balanceThreshold) + " average balance. You're at " + gbp(state.balance);
    return data.pillars.find((p) => p.id === id).hint;
  }

  // ---------- Pieces ----------
  function ringSVG(count) {
    const r = 50, C = 2 * Math.PI * r, slot = C / 5, seg = slot - 17;
    let arcs = "";
    for (let i = 0; i < 5; i++) {
      const on = i < count;
      arcs += '<circle class="seg" cx="60" cy="60" r="' + r + '" stroke="' + (on ? "var(--accent)" : "rgba(255,255,255,0.09)") +
        '" stroke-dasharray="' + seg.toFixed(2) + " " + (C - seg).toFixed(2) + '" stroke-dashoffset="' + (-(i * slot) - 8.5).toFixed(2) + '"/>';
    }
    return '<svg viewBox="0 0 120 120" aria-hidden="true">' + arcs + "</svg>";
  }

  function nextStep(d, state, data) {
    if (d.count === 5) return "<b>You're at the top level.</b> Keep all 5 pillars to stay here.";
    const n = d.missing.length;
    return "<b>" + n + " more to Level 3:</b> " + pillarHint(d.missing[0], state, data) + ".";
  }

  function levelCard(d, state, data) {
    const label = d.count + " of 5 pillars met. " + (d.count === 5 ? "Level 3 reached." : d.missing.length + " more to Level 3.");
    let grace = "";
    if (d.grace) {
      grace = '<div class="grace">You\'re below the Level ' + data.heldLevel + " requirements. You keep Level " + data.heldLevel +
        " and its perks until " + data.customer.graceUntil + " (6 months after your " + data.customer.reviewLabel + " review). To keep it: " +
        pillarHint(d.missing[0], state, data) + ".</div>";
    }
    const action = d.missing[0] === "P5" && d.gap > 0
      ? '<button class="level-action" data-action="sheet" data-sheet="topup"><span>Close the ' + gbp(d.gap) + ' gap</span>' + icon("chevron", 18) + "</button>"
      : "";
    return '<div class="card level-card"><button class="card-tap level-main" data-action="sheet" data-sheet="levels" aria-label="Your level: Grove Level ' + d.level + ". " + label + ' Open levels and pillars.">' +
      '<div><p class="eyebrow">Your level</p>' +
      '<p class="level-name"><span class="grove">Grove</span> · Level ' + d.level + ' <span class="chev">' + icon("chevron", 18) + "</span></p>" +
      '<p class="muted small" style="margin:0">Customer since ' + data.customer.joinedYear + " · " + data.customer.tenureYears + " years</p>" +
      '<p class="next-step">' + nextStep(d, state, data) + "</p></div>" +
      '<div class="ring" role="img" aria-label="' + label + '">' + ringSVG(d.count) +
      '<div class="center"><div class="big num">' + d.count + '<span style="font-size:18px;color:var(--muted)">/5</span></div><div class="lbl">pillars</div></div></div>' +
      "</button>" + action + grace + "</div>";
  }

  const VALUE_COLOURS = ["var(--accent)", "var(--secondary)", "#B59CFF", "#F5C46B"];
  function valueCard(state, data) {
    const v = data.netValue[state.period];
    const pos = v.lines.filter((l) => !l.negative && l.amount > 0);
    const sum = pos.reduce((a, l) => a + l.amount, 0) || 1;
    const bar = pos.map((l, i) => '<span style="width:' + (l.amount / sum) * 100 + "%;background:" + VALUE_COLOURS[i] + '"></span>').join("");
    const legend = pos.map((l, i) => '<li><span><i style="background:' + VALUE_COLOURS[i] + '"></i>' + l.label.replace(" (+0.50% AER)", "") + '</span><span class="num">' + gbp(l.amount) + "</span></li>").join("");
    return '<div class="card value-card">' +
      '<div class="value-top"><p class="eyebrow" style="margin:0">Your Grove value</p>' +
      '<div class="seg-ctrl" role="group" aria-label="Period">' +
      '<button data-action="period" data-period="lifetime" aria-pressed="' + (state.period === "lifetime") + '">Lifetime</button>' +
      '<button data-action="period" data-period="year" aria-pressed="' + (state.period === "year") + '">This year</button></div></div>' +
      '<button class="card-tap" data-action="sheet" data-sheet="value" aria-label="' + gbp(v.total) + " net value " + v.label + '. See breakdown.">' +
      '<div class="value-amount num"><span class="cur">£</span>' + v.total.toLocaleString("en-GB") + "</div>" +
      '<div class="muted small">Net value ' + v.label + ", after anything you've paid us</div>" +
      '<div class="value-bar" aria-hidden="true">' + bar + "</div>" +
      '<ul class="legend" aria-hidden="true">' + legend + "</ul>" +
      '<div class="link" style="margin-top:12px">See breakdown and how it\'s worked out ›</div></button></div>';
  }

  function perkRow(p, locked) {
    return '<div class="perk' + (locked ? " locked" : "") + '"><div class="ic">' + icon(p.icon, 18) + "</div>" +
      '<div><div class="t">' + p.title + '</div><div class="d">' + p.detail + "</div></div>" +
      (locked ? '<span class="lock-tag">' + icon("lock", 12) + "Unlocks at<br>Level " + p.level + "</span>" : '<span class="tick" aria-label="Unlocked">' + icon("check", 18) + "</span>") +
      "</div>";
  }
  function perksFor(level, data) {
    const unlocked = data.perks.filter((p) => p.level <= level && p.level >= 2)
      .filter((p) => !(level === 3 && p.level === 2 && p.icon === "percent")); // L3 boost replaces L2 boost
    const locked = data.perks.filter((p) => p.level > level);
    return { unlocked, locked };
  }
  function perksCard(d, data) {
    const { unlocked, locked } = perksFor(d.level, data);
    return '<div class="section-title"><h2>Your perks</h2><button class="link" data-action="sheet" data-sheet="perks">See all ›</button></div>' +
      '<div class="card">' + unlocked.map((p) => perkRow(p, false)).join("") +
      '<p class="muted small" style="margin:10px 0 0">Plus the Level 1 basics: savings goals, financial health check and spending insights.</p>' +
      (locked.length ? '<div class="locked-block"><p class="eyebrow">Level 3 perks</p>' + locked.map((p) => perkRow(p, true)).join("") + "</div>" : "") +
      "</div>";
  }

  function habitsCard(data) {
    const h = data.habits;
    const streak = Array.from({ length: h.streakMonths }, () => "<span></span>").join("");
    return '<div class="section-title"><h2>Your good money habits</h2></div><div class="card">' +
      '<div class="habit"><div class="habit-row"><span class="h">Savings streak</span><span class="v">' + h.streakMonths + " months in a row</span></div>" +
      '<div class="streak" role="img" aria-label="Saved every month for ' + h.streakMonths + ' months">' + streak + "</div></div>" +
      '<div class="habit"><div class="habit-row"><span class="h">Emergency fund</span><span class="v num">' + gbp(h.emergency.saved) + " of " + gbp(h.emergency.goal) + " · " + pct(h.emergency.saved, h.emergency.goal) + "%</span></div>" +
      '<div class="bar" role="img" aria-label="Emergency fund ' + pct(h.emergency.saved, h.emergency.goal) + '% saved"><span style="width:' + pct(h.emergency.saved, h.emergency.goal) + '%"></span></div></div>' +
      '<div class="habit"><div class="habit-row"><span class="h">Home deposit</span><span class="v num">' + gbp(h.deposit.saved) + " of " + gbp(h.deposit.goal) + " · " + pct(h.deposit.saved, h.deposit.goal) + "%</span></div>" +
      '<div class="bar blue" role="img" aria-label="Home deposit ' + pct(h.deposit.saved, h.deposit.goal) + '% saved"><span style="width:' + pct(h.deposit.saved, h.deposit.goal) + '%"></span></div></div>' +
      '<div class="habit"><div class="habit-row"><span class="h">Card paid in full</span><span class="v">' + h.cardPaidInFull.months + " of " + h.cardPaidInFull.of + " months ✓</span></div></div>" +
      "</div>";
  }

  function mortgageTieIn(d, state, data) {
    const fee = gbp(data.mortgage.fee);
    if (d.level === 3) return { unlocked: true, text: "<b>No product fee on Grove mortgages: unlocked.</b> That saves you " + fee + "." };
    if (d.missing.length === 1 && d.missing[0] === "P5") return { unlocked: false, text: "At Level 3 there's no product fee on Grove mortgages, a saving of " + fee + ". <b>You're " + gbp(d.gap) + " away.</b>" };
    return { unlocked: false, text: "At Level 3 there's no product fee on Grove mortgages, a saving of " + fee + "." };
  }

  function mortgageCard(d) {
    if (!d.showMortgage) return "";
    return '<div class="card mortgage-card"><div class="ic">' + icon("house", 20) + "</div><div>" +
      "<h3>Your good money habits could put a home within reach.</h3>" +
      "<p>Regular salary, a deposit that's 75% saved and every payment on time.</p>" +
      '<div class="mortgage-actions"><button class="link" data-action="sheet" data-sheet="mortgage">See what you could borrow ›</button>' +
      '<button class="not-now" data-action="dismiss-mortgage">Not now</button></div>' +
      '<p class="risk-small">Your home may be repossessed if you do not keep up repayments on your mortgage.</p>' +
      "</div></div>";
  }

  function productsCard(d, state, data) {
    const tiles = data.products.map((p) => {
      const bal = state.showBalances ? gbp(p.balance) : "£•••";
      return '<button class="product" data-action="product" data-id="' + p.id + '"><div class="pn">' + p.name + "</div>" +
        '<div><div class="pb num">' + (p.credit && state.showBalances ? "−" : "") + bal + '</div><div class="ps">' + p.sub + "</div></div></button>";
    }).join("");
    const chip = d.met.P3
      ? '<span class="pillar-chip">' + icon("check", 14) + "Portfolio pillar met: 4 items (3 needed)</span>"
      : '<span class="pillar-chip off">Portfolio pillar not met (simulated)</span>';
    return '<div class="section-title"><h2>My portfolio</h2><button class="reveal-btn" data-action="toggle-balances" aria-pressed="' + state.showBalances + '">' +
      icon(state.showBalances ? "eyeOff" : "eye", 16) + (state.showBalances ? "Hide" : "Show") + " balances</button></div>" +
      '<div style="margin:0 0 10px">' + chip + "</div>" +
      '<div class="products">' + tiles + "</div>" +
      '<div class="fscs"><div class="badge" aria-hidden="true">FSCS</div><div>Your saver and Lifetime ISA are protected. Eligible deposits are protected up to £120,000 per person by the FSCS.<br><span style="opacity:.75">Placeholder badge: Grove is a fictitious bank.</span></div></div>';
  }

  function skeleton() {
    return '<div class="skel" style="height:64px;background:none;animation:none"></div><div class="skel" style="height:170px"></div><div class="skel" style="height:210px"></div><div class="skel" style="height:260px"></div>';
  }

  // ---------- Treatments: "Momentum" and "Journey" ----------
  // Both reuse the same model. They answer "how am I doing, and which way am I heading?"
  // and fold the long level / value / perks / habits stack into fewer cards.
  function savingsGrowth(data) {
    const s = data.progress.savings, a = s[0], b = s[s.length - 1];
    return { from: a, to: b, pct: Math.round(((b - a) / a) * 100) };
  }

  function trendSVG(series) {
    const w = 300, h = 96, pad = 6;
    const min = Math.min.apply(null, series) * 0.97, max = Math.max.apply(null, series);
    const x = (i) => pad + (i / (series.length - 1)) * (w - pad * 2);
    const y = (v) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
    const pts = series.map((v, i) => x(i).toFixed(1) + "," + y(v).toFixed(1));
    const line = "M" + pts.join(" L");
    const area = line + " L" + x(series.length - 1).toFixed(1) + "," + h + " L" + x(0).toFixed(1) + "," + h + " Z";
    const lx = x(series.length - 1), ly = y(series[series.length - 1]);
    return '<svg viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>' +
      '<line x1="' + pad + '" x2="' + (w - pad) + '" y1="' + y(series[0]).toFixed(1) + '" y2="' + y(series[0]).toFixed(1) + '" class="trend-base"/>' +
      '<path d="' + area + '" fill="url(#trendFill)"/>' +
      '<path d="' + line + '" class="trend-line"/>' +
      '<circle cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="4.5" class="trend-dot"/></svg>';
  }

  function compactLevel(d, state, data) {
    const sub = d.level === 3 ? "All 5 pillars met" : d.missing[0] === "P5" && d.gap > 0 ? gbp(d.gap) + " from Level 3" : d.missing.length + " more pillar" + (d.missing.length > 1 ? "s" : "") + " to Level 3";
    const action = d.missing[0] === "P5" && d.gap > 0
      ? '<button class="level-action" data-action="sheet" data-sheet="topup"><span>Close the ' + gbp(d.gap) + " gap</span>" + icon("chevron", 18) + "</button>" : "";
    return '<div class="card compact-level"><button class="compact-tap" data-action="sheet" data-sheet="levels" aria-label="Grove Level ' + d.level + ". " + d.count + " of 5 pillars met. " + sub + '. Open levels and pillars.">' +
      '<span class="mini-ring num" aria-hidden="true" style="--p:' + d.count * 20 + '"><span style="position:relative">' + d.count + "<small>/5</small></span></span>" +
      '<span class="grow1"><span class="level-name" style="font-size:18px;margin:0"><span class="grove">Grove</span> · Level ' + d.level + '</span><span class="muted small">' + sub + "</span></span>" +
      '<span class="chev">' + icon("chevron", 18) + "</span></button>" + action + "</div>";
  }

  function benefitsCard(d, state, data, title) {
    const { unlocked, locked } = perksFor(d.level, data);
    const v = data.netValue;
    const icons = unlocked.slice(0, 4).map((p) => '<span class="ic">' + icon(p.icon, 14) + "</span>").join("");
    return '<div class="section-title"><h2>' + title + '</h2></div><div class="card benefits">' +
      '<button class="card-tap" data-action="sheet" data-sheet="value" aria-label="Grove has given back ' + gbp(v.lifetime.total) + " since 2023, " + gbp(v.year.total) + ' this year. See breakdown.">' +
      '<div class="benefit-row"><span class="value-amount num" style="font-size:40px;margin:0"><span class="cur" style="font-size:24px;vertical-align:10px">£</span>' + v.lifetime.total + "</span>" +
      '<span class="muted small" style="text-align:right">since 2023<br><b style="color:var(--text)">' + gbp(v.year.total) + "</b> this year</span></div></button>" +
      '<button class="perk-summary" data-action="sheet" data-sheet="perks"><span class="ic-stack" aria-hidden="true">' + icons + "</span>" +
      '<span class="grow1"><b>' + unlocked.length + " perks working for you</b>" + (locked.length ? '<span class="muted small">' + locked.length + " more unlock at Level 3</span>" : "") + "</span>" +
      '<span class="chev">' + icon("chevron", 18) + "</span></button></div>";
  }

  // A · Momentum: progress as a trend
  function momentumBody(d, state, data) {
    const g = savingsGrowth(data), pr = data.progress, h = data.habits, t = pr.then;
    const amounts = state.showBalances ? gbp(g.from) + " → " + gbp(g.to) : "£••• → £•••";
    const hero = '<div class="card trend-card">' +
      '<div class="value-top"><p class="eyebrow" style="margin:0">Your direction of travel</p>' +
      '<button class="reveal-btn" data-action="toggle-balances" aria-pressed="' + state.showBalances + '">' + icon(state.showBalances ? "eyeOff" : "eye", 16) + (state.showBalances ? "Hide" : "Show") + "</button></div>" +
      '<div class="trend-head"><span class="trend-big num">' + icon("arrowUp", 26) + g.pct + '%</span><span class="trend-copy"><b>Your savings are growing</b><span class="muted small">Up in ' + pr.monthsUp + " of the last 12 months</span></span></div>" +
      '<div class="trend-chart" role="img" aria-label="Savings up ' + g.pct + "% since " + pr.fromLabel + ", rising in " + pr.monthsUp + ' of the last 12 months.">' + trendSVG(pr.savings) + "</div>" +
      '<div class="trend-axis"><span>' + pr.fromLabel + '</span><span class="num">' + amounts + "</span><span>Now</span></div></div>";

    const moveBar = (label, thenV, nowV, goal, blue) => {
      const a = pct(thenV, goal), b = pct(nowV, goal);
      return '<div class="habit"><div class="habit-row"><span class="h">' + label + '</span><span class="delta num">' + icon("arrowUp", 14) + a + "% → " + b + "%</span></div>" +
        '<div class="bar then-bar' + (blue ? " blue" : "") + '" role="img" aria-label="' + label + " " + b + "% saved, up from " + a + '% a year ago"><span style="width:' + b + '%"></span><i style="left:' + a + '%"></i></div></div>';
    };
    const moving = '<div class="section-title"><h2>What\'s moving</h2><span class="muted small">vs ' + pr.fromLabel + "</span></div>" +
      '<div class="card">' +
      '<p class="all-up">' + icon("check", 16) + "4 of 4 heading the right way</p>" +
      moveBar("Safety net", t.emergency, h.emergency.saved, h.emergency.goal, false) +
      moveBar("Home deposit", t.deposit, h.deposit.saved, h.deposit.goal, true) +
      '<div class="habit"><div class="habit-row"><span class="h">Savings streak</span><span class="delta num">' + icon("arrowUp", 14) + t.streak + " → " + h.streakMonths + " months</span></div></div>" +
      '<div class="habit"><div class="habit-row"><span class="h">Level pillars</span><span class="delta num">' + icon("arrowUp", 14) + t.pillars + " → " + d.count + " of 5</span></div></div>" +
      '<p class="muted small" style="margin:12px 0 0">The faint marker on each bar shows where you were a year ago.</p></div>';

    return hero + compactLevel(d, state, data) + moving + benefitsCard(d, state, data, "What Grove gives back");
  }

  // B · Journey: progress as a path
  function journeyBody(d, state, data) {
    const pr = data.progress, h = data.habits, g = savingsGrowth(data);
    const l3date = d.gap > 0 ? topUpOptions(d.gap, data)[0].date : null;
    // The level card above already says what's next for Level 3, so the hero sums up all her goals.
    const goals = (d.level === 3 ? [] : ["Level 3 " + (l3date ? "possible by " + l3date : "next")])
      .concat(["your safety net around " + pr.emergencyDue, "your home deposit around " + h.deposit.onTrack]);
    const list = goals.slice(0, -1).join(", ") + " and " + goals[goals.length - 1];
    const hero = '<div class="card journey-hero"><p class="eyebrow">Where you\'re heading</p>' +
      "<h3>You're on track for " + (goals.length === 3 ? "all 3" : "both") + " goals</h3>" +
      '<p class="muted small" style="margin:4px 0 12px">' + list.charAt(0).toUpperCase() + list.slice(1) + ".</p>" +
      '<div class="chips"><span class="chip">' + icon("arrowUp", 14) + "Savings up " + g.pct + "% this year</span>" +
      '<span class="chip">' + h.streakMonths + "-month savings streak</span></div></div>";

    return levelCard(d, state, data) + hero + journeyTimeline(d, state, data, { bars: true }) + benefitsCard(d, state, data, "Your benefits");
  }

  // The milestone timeline: past → You are here → next. Used by Journey and by Current (after the value card).
  // opts.bars: show progress bars on upcoming goals (off in Current, where the habits card already shows them).
  function journeyTimeline(d, state, data, opts) {
    const pr = data.progress, h = data.habits;
    const l3date = d.gap > 0 ? topUpOptions(d.gap, data)[0].date : null;
    const past = pr.milestones.slice();
    if (d.level === 3) past.push({ when: "This month", title: "Reached Level 3", detail: "Your boost is now +1.00% AER" });
    const shown = state.showEarlier ? past : past.slice(-2);
    const hidden = past.length - shown.length;
    const node = (cls, dot, title, detail, extra) => '<li class="jn ' + cls + '"><span class="dot" aria-hidden="true">' + dot + '</span><div class="jn-body"><div class="t">' + title + '</div><div class="d">' + detail + "</div>" + (extra || "") + "</div></li>";
    const earlierBtn = past.length > 2
      ? '<li class="jn more"><span class="dot" aria-hidden="true"></span><button class="link small" data-action="toggle-earlier" aria-expanded="' + !!state.showEarlier + '">' + (state.showEarlier ? "Show fewer" : "Show " + hidden + " earlier milestone" + (hidden > 1 ? "s" : "")) + "</button></li>" : "";
    const pastNodes = shown.map((m) => node("done", icon("check", 12), m.title, m.when + " · " + m.detail)).join("");
    const nowNode = node("now", "", "You are here", "Level " + d.level + " · " + d.count + " of 5 pillars · " + gbp(data.netValue.lifetime.total) + " back from Grove");
    const bar = (saved, goal, blue) => !opts.bars ? "" : '<div class="bar' + (blue ? " blue" : "") + '" role="img" aria-label="' + pct(saved, goal) + '% of the way" style="margin-top:8px"><span style="width:' + pct(saved, goal) + '%"></span></div>';
    const l3 = d.level === 3 ? "" : node("next", "", "Level 3", (l3date ? "Possible by " + l3date + " · " : "") + d.count + " of 5 pillars met");
    const future = l3 +
      node("next", "", "Safety net complete", "Around " + pr.emergencyDue + " · " + pct(h.emergency.saved, h.emergency.goal) + "% there", bar(h.emergency.saved, h.emergency.goal)) +
      node("next goal", icon("house", 14), "Home deposit reached", "Around " + h.deposit.onTrack + " · " + pct(h.deposit.saved, h.deposit.goal) + "% there", bar(h.deposit.saved, h.deposit.goal, true));
    return '<div class="section-title"><h2>Your journey</h2></div><div class="card"><ol class="journey">' + earlierBtn + pastNodes + nowNode + future + "</ol></div>";
  }

  // ---------- Sheets ----------
  function sheetLevels(d, state, data) {
    const rows = data.pillars.map((p) => {
      const on = d.met[p.id];
      const status = p.id === "P5" ? "You're at " + gbp(state.balance) + (on ? "" : " · " + gbp(d.gap) + " to go") : on ? p.status : "Not met (simulated)";
      return '<div class="pillar-row"><span class="pill-icon ' + (on ? "met" : "unmet") + '" aria-label="' + (on ? "Met" : "Not met") + '">' + icon(on ? "check" : "lock", 14) + "</span>" +
        '<div><div style="font-weight:600">' + p.name + '</div><div class="muted small">' + p.rule + '</div><div class="small" style="margin-top:3px;color:' + (on ? "var(--accent)" : "var(--text)") + '">' + status + "</div></div></div>";
    }).join("");
    const levels = data.levels.map((l) => '<div class="level-row' + (l.level === d.level ? " current" : "") + '"><b>Level ' + l.level + (l.level === d.level ? " · you" : "") + '</b><span class="muted">' + l.requirement + "</span></div>").join("");
    return { title: "Levels & pillars", body:
      '<p class="muted">Levels are earned through healthy habits and how you bank with us, not just how much you have. You\'ve met <b style="color:var(--text)">' + d.count + " of 5</b> pillars.</p>" +
      '<div class="rows">' + rows + "</div>" +
      '<p class="eyebrow">Levels</p><div class="level-table">' + levels + "</div>" +
      '<div class="method" style="margin-top:16px">Pillars are checked on the 1st of each month, and you move up from that date. You only move down at your annual review (' + data.customer.reviewLabel + "), with a 6-month grace period first.</div>" };
  }

  function sheetValue(state, data) {
    const v = data.netValue[state.period];
    const rows = v.lines.map((l) => '<div class="row"><span>' + l.label + (l.note ? '<span class="note">' + l.note + "</span>" : "") + '</span><span class="num">' + (l.negative ? "−" : "") + gbp(l.amount) + "</span></div>").join("");
    return { title: "Your net value", body:
      '<p class="muted" style="margin-top:0">' + (state.period === "lifetime" ? "Since you joined in March 2023 (Level 2 since October 2023)." : "January to November 2026.") + "</p>" +
      '<div class="rows">' + rows + '<div class="row total"><span>Net value</span><span class="amt num">' + gbp(v.total) + "</span></div></div>" +
      '<div class="method"><b style="color:var(--text)">How it\'s worked out</b><ul>' +
      "<li><b>Bonus interest:</b> only the extra interest from your boost (daily balance × boost ÷ 365), not the base rate.</li>" +
      "<li><b>Fees waived:</b> our standard fees you'd otherwise have paid: 2.99% on card spending abroad, and £1.50 + 2.99% per ATM withdrawal abroad.</li>" +
      "<li><b>Fees and interest you paid</b> are taken off, so the total is never overstated.</li>" +
      "<li><b>Not counted:</b> base-rate interest, free everyday banking, and the government's Lifetime ISA bonus.</li></ul>" +
      '<p style="margin:8px 0 0">Figures and rates are illustrative.</p></div>' };
  }

  function sheetPerks(d, data) {
    const groups = [1, 2, 3].map((lvl) => {
      const items = data.perks.filter((p) => p.level === lvl);
      const locked = lvl > d.level;
      return '<p class="eyebrow" style="margin-top:16px">Level ' + lvl + (locked ? " · locked" : " · unlocked") + "</p>" + items.map((p) => perkRow(p, locked)).join("");
    }).join("");
    return { title: "All perks", body: '<p class="muted" style="margin-top:0">Your savings rate: <b style="color:var(--text)">' + (d.level === 3 ? "4.25%" : "3.75%") + " AER</b> = 3.25% base + " + (d.level === 3 ? "1.00%" : "0.50%") + " Level " + d.level + " boost (illustrative).</p>" + groups };
  }

  function sheetMortgage(d, state, data) {
    const h = data.habits.deposit, m = data.mortgage;
    const tie = mortgageTieIn(d, state, data);
    return { title: "Thinking about your first home?", body:
      '<p class="muted" style="margin-top:0">Based on your £' + data.customer.salary.toLocaleString("en-GB") + " salary, you could borrow around</p>" +
      '<div class="big-figure num">' + gbp(m.borrow) + "</div>" +
      '<p class="muted small" style="margin-top:0">Indicative only (' + m.multiple + "× income). The actual amount depends on a full affordability check.</p>" +
      '<div class="card" style="margin:16px 0 0"><div class="habit-row"><span style="font-weight:600">Your deposit</span><span class="num">' + gbp(h.saved) + " of " + gbp(h.goal) + "</span></div>" +
      '<div class="bar blue" role="img" aria-label="Deposit ' + pct(h.saved, h.goal) + '% saved"><span style="width:' + pct(h.saved, h.goal) + '%"></span></div>' +
      '<p class="small muted" style="margin:10px 0 0">' + pct(h.saved, h.goal) + "% saved in your Lifetime ISA. That's a " + m.depositPct + "% deposit on a " + gbp(m.home) + " home. At your current rate, you'll reach it around <b style=\"color:var(--text)\">" + h.onTrack + "</b>.</p>" +
      '<p class="small muted" style="margin:6px 0 0">Your emergency fund stays separate.</p></div>' +
      '<div class="callout' + (tie.unlocked ? " unlocked" : "") + '">' + tie.text + "</div>" +
      '<button class="btn" data-action="toast" data-msg="Agreements in Principle aren\'t part of this prototype">Get an Agreement in Principle</button>' +
      '<p class="small muted" style="text-align:center;margin:8px 0 0">About 10 minutes. Won\'t affect your credit score.</p>' +
      '<button class="btn secondary" data-action="sheet" data-sheet="lisa">View your Lifetime ISA</button>' +
      '<div class="risk">Your home may be repossessed if you do not keep up repayments on your mortgage.</div>' +
      '<p class="small muted">Suggested because of your regular salary, savings and payment history. This isn\'t a lending decision. You can turn off mortgage suggestions in your profile.</p>' };
  }

  // Options for closing the balance gap. The pillar is a rolling 3-month average checked on the 1st,
  // so £X paid in now (and kept) adds X/3 to the average per monthly check.
  function topUpOptions(gap, data) {
    const up10 = (n) => Math.ceil(n / 10) * 10;
    return [up10(gap), up10(gap * 1.5), up10(gap * 3)].map((amount) => {
      const months = Math.min(3, Math.ceil((3 * gap) / amount));
      return { amount, months, date: data.balanceChecks[months - 1] };
    });
  }

  function sheetTopup(d, state, data) {
    if (d.gap <= 0) return { title: "Reach Level 3", body: '<p class="muted" style="margin-top:0">Your average balance is ' + gbp(state.balance) + ", so you've met the Balance pillar. Nice work.</p>" };
    const opts = topUpOptions(d.gap, data);
    const sel = opts.find((o) => o.amount === state.topUp) || opts[0];
    const others = d.missing.length > 1;
    const choices = opts.map((o) =>
      '<button class="topup-opt" data-action="topup-amount" data-amount="' + o.amount + '" aria-pressed="' + (o === sel) + '">' +
      '<span><span class="amt num">' + (o === sel ? icon("check", 18) : "") + gbp(o.amount) + '</span><span class="muted small">' + (o.months === 3 ? "Keep it for 3 months" : o.months === 1 ? "Fastest" : "Keep it for " + o.months + " months") + "</span></span>" +
      '<span class="when">Level 3 from<br><b>' + o.date + "</b></span></button>").join("");
    return { title: "Reach Level 3", body:
      '<p class="muted" style="margin-top:0">Your Balance pillar is the average of your current account and easy-access saver over the last 3 months. You\'re at <b style="color:var(--text)">' + gbp(state.balance) + "</b>, so you need an extra <b style=\"color:var(--text)\">" + gbp(d.gap) + "</b> on average.</p>" +
      '<p class="eyebrow" style="margin-top:16px">Pay in from another bank</p>' +
      '<div class="topup-opts" role="group" aria-label="Amount to pay in">' + choices + "</div>" +
      '<div class="callout unlocked">Pay ' + gbp(sel.amount) + " into your easy-access saver and keep it there. We check on the 1st of each month, so " +
      (others ? "this pillar would be met" : "you'd move up to Level 3") + " on <b>" + sel.date + "</b>." + "</div>" +
      '<button class="btn" data-action="toast" data-msg="Paying in isn\'t part of this prototype">Pay in ' + gbp(sel.amount) + "</button>" +
      '<button class="btn secondary" data-action="sheet" data-sheet="perks">See what Level 3 unlocks</button>' +
      '<div class="method" style="margin-top:16px">Moving money between your Grove accounts doesn\'t change this average, and your Lifetime ISA isn\'t counted. Dates assume your other balances stay about the same.</div>' };
  }

  function sheetLisa(state, data) {
    const h = data.habits.deposit;
    return { title: "Lifetime ISA", body:
      '<div class="big-figure num">' + gbp(h.saved) + "</div>" +
      '<div class="rows"><div class="row"><span>You\'ve paid in</span><span class="num">' + gbp(h.paidIn) + '</span></div>' +
      '<div class="row"><span>Government bonus (25%)</span><span class="num">' + gbp(h.bonus) + '</span></div>' +
      '<div class="row"><span>Deposit goal</span><span class="num">' + gbp(h.goal) + "</span></div>" +
      '<div class="row"><span>Interest rate</span><span>4.00% AER (illustrative)</span></div></div>' +
      '<div class="method">Withdrawing for anything other than a first home (up to £450,000) or retirement from age 60 costs a 25% government charge. Eligible deposits are protected up to £120,000 by the FSCS.</div>' };
  }

  function sheetProfile(d, state, data) {
    const c = data.customer;
    const idRow = (label, v) => '<div class="id-row"><span class="muted">' + label + '</span><span class="num">' + (state.showIds ? v.full : v.masked) + "</span></div>";
    const ladder = data.lifetime.map((l) => '<div class="ladder-item"><div style="font-weight:600;margin-bottom:6px">' + l.name + "</div>" +
      [l.a, l.b].map((r) => '<div class="habit-row small"><span class="muted">' + r.label + '</span><span class="num">' + r.have + " of " + r.need + "</span></div>" +
        '<div class="bar" role="img" aria-label="' + r.label + " " + r.have + " of " + r.need + '" style="margin:6px 0 10px"><span style="width:' + pct(r.have, r.need) + '%"></span></div>').join("") + "</div>").join("");
    const mortgageOn = !state.mortgageOff && !state.mortgageDismissed;
    return { title: "Profile", body:
      '<div style="display:flex;gap:14px;align-items:center;margin:4px 0 16px"><div class="avatar">' + c.initials + '</div><div><div style="font-weight:700;font-size:18px">' + c.fullName + '</div><div class="muted small">Grove · Level ' + d.level + "</div></div></div>" +
      '<button class="tenure-btn" data-action="celebrate" data-kind="anniversary">Customer since ' + c.joinedYear + " · " + c.tenureYears + " years ✦</button>" +
      '<p class="muted small" style="margin:6px 0 16px">Tap to preview your anniversary on ' + c.reviewLabel + ".</p>" +
      '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><b>Your details</b>' +
      '<button class="reveal-btn" data-action="toggle-ids" aria-pressed="' + state.showIds + '">' + icon(state.showIds ? "eyeOff" : "eye", 16) + (state.showIds ? "Hide" : "Show") + "</button></div>" +
      idRow("Customer number", c.customerNumber) + idRow("Sort code", c.sortCode) + idRow("Account number", c.accountNumber) + "</div>" +
      '<p class="eyebrow" style="margin-top:18px">Lifetime status</p><p class="muted small" style="margin-top:0">Reach both bars to keep the level for life.</p>' +
      '<div class="card ladder">' + ladder + "</div>" +
      '<p class="eyebrow" style="margin-top:18px">Settings</p>' +
      '<div class="card"><div class="id-row"><span>Mortgage suggestions</span><button class="switch" role="switch" aria-checked="' + mortgageOn + '" aria-label="Mortgage suggestions" data-action="toggle-mortgage-setting"></button></div></div>' +
      '<div class="fscs"><div class="badge" aria-hidden="true">FSCS</div><div>Eligible deposits are protected up to £120,000 per person by the FSCS. Placeholder badge: Grove is a fictitious bank.</div></div>' };
  }

  // ---------- Mount ----------
  function mount(root, data, opts) {
    opts = opts || {};
    let state = initialState(data);
    let sheet = null, opener = null, prevLevel = null, toastTimer = null, celebratedL3 = false;

    const screenHTML =
      '<div class="screen" role="application" aria-label="Grove banking app prototype">' +
      '<div class="statusbar" aria-hidden="true"><span>9:41</span><span class="sb-icons">' + STATUS_ICONS + "</span></div>" +
      '<div class="island" aria-hidden="true"></div>' +
      '<div class="topbar" aria-hidden="true">My Relationship<button class="avatar avatar-sm" data-action="sheet" data-sheet="profile" tabindex="-1">' + data.customer.initials + "</button></div>" +
      '<div class="scroll"></div>' +
      '<nav class="tabbar" aria-label="Main">' +
      [["home", "Home"], ["payments", "Payments"], ["accounts", "Accounts"], ["grow", "Grow"], ["me", "Me"]].map((t) =>
        '<button class="tab" data-action="tab" data-tab="' + t[0] + '"' + (t[0] === "grow" ? ' aria-current="page"' : "") + ">" + icon(t[0], 24) + t[1] + "</button>").join("") +
      "</nav>" +
      '<div class="sheet-layer" aria-hidden="true"><div class="backdrop" data-action="close"></div><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title"><div class="grabber"></div><div class="sheet-head"><h2 id="sheet-title"></h2><button class="close-btn" data-action="close" aria-label="Close">' + icon("close", 16) + '</button></div><div class="sheet-body"></div></div></div>' +
      '<div class="toast" role="status" aria-live="polite"></div>' +
      '<div class="celebrate" role="dialog" aria-modal="true" aria-label="Celebration"></div>' +
      '<div class="home-indicator" aria-hidden="true"></div></div>';

    root.innerHTML = opts.frame === false ? screenHTML : '<div class="phone">' + screenHTML + "</div>";
    const $ = (s) => root.querySelector(s);
    const scroll = $(".scroll"), topbar = $(".topbar"), layer = $(".sheet-layer"), sheetTitle = $("#sheet-title"),
      sheetBody = $(".sheet-body"), toastEl = $(".toast"), cele = $(".celebrate");

    function content(d) {
      return '<header class="app-header"><div><p class="brand-lockup"><span class="logo" aria-hidden="true">' + icon("grow", 15) + "</span>Grove</p>" + '<p class="hello">' + greeting() + ",</p><h1>" + data.customer.firstName + "</h1></div>" +
        '<button class="avatar" data-action="sheet" data-sheet="profile" aria-label="Open profile">' + data.customer.initials + "</button></header>" +
        (opts.variant === "momentum" ? momentumBody(d, state, data)
          : opts.variant === "journey" ? journeyBody(d, state, data)
          : levelCard(d, state, data) + valueCard(state, data) + journeyTimeline(d, state, data, { bars: false }) + perksCard(d, data) + habitsCard(data)) +
        mortgageCard(d) + productsCard(d, state, data) +
        (opts.variant === "journey" ? perksCard(d, data) : "") + // Journey: full perks list back, below the portfolio
        '<p class="proto-label">Prototype: Grove is a fictitious bank. All data is made up.</p>';
    }

    function renderSheet(d) {
      if (!sheet) return;
      const s = sheet === "levels" ? sheetLevels(d, state, data) : sheet === "value" ? sheetValue(state, data) : sheet === "perks" ? sheetPerks(d, data) :
        sheet === "mortgage" ? sheetMortgage(d, state, data) : sheet === "topup" ? sheetTopup(d, state, data) : sheet === "lisa" ? sheetLisa(state, data) : sheetProfile(d, state, data);
      sheetTitle.textContent = s.title;
      sheetBody.innerHTML = s.body;
    }

    function render() {
      const d = derive(state, data);
      const top = scroll.scrollTop;
      scroll.innerHTML = content(d);
      scroll.scrollTop = top;
      renderSheet(d);
      if (prevLevel !== null && d.level > prevLevel && d.level === 3 && !celebratedL3) { celebratedL3 = true; celebrate("levelup"); }
      prevLevel = d.level;
      if (opts.onChange) opts.onChange(state, d);
    }

    function openSheet(name, from) {
      const wasOpen = !!sheet;
      sheet = name;
      if (!wasOpen) opener = from || document.activeElement;
      renderSheet(derive(state, data));
      sheetBody.scrollTop = 0;
      layer.classList.add("open");
      layer.setAttribute("aria-hidden", "false");
      setTimeout(() => $(".close-btn").focus({ preventScroll: true }), 50);
    }
    function closeSheet() {
      sheet = null;
      layer.classList.remove("open");
      layer.setAttribute("aria-hidden", "true");
      if (opener && root.contains(opener)) opener.focus({ preventScroll: true });
    }
    function toast(msg) {
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
    }
    function celebrate(kind) {
      const c = data.customer;
      const content = kind === "levelup"
        ? { medal: "3", title: "You've reached Level 3", text: "All 5 pillars met. Your saver now earns +1.00% AER, and there's no product fee on a Grove mortgage." }
        : { medal: c.tenureYears, title: "Happy " + c.tenureYears + "-year anniversary, " + c.firstName, text: "Since March 2023, being with Grove has saved and earned you " + gbp(data.netValue.lifetime.total) + ". Thanks for growing with us." };
      let confetti = "";
      if (!reduceMotion()) {
        const colours = ["#5EE6B0", "#7CC4FF", "#B59CFF", "#F5C46B", "#F2F5F4"];
        for (let i = 0; i < 36; i++) {
          confetti += '<span style="left:' + Math.random() * 100 + "%;background:" + colours[i % 5] + ";animation-delay:" + (Math.random() * 0.6).toFixed(2) + "s;animation-duration:" + (2 + Math.random() * 1.4).toFixed(2) + 's"></span>';
        }
      }
      cele.innerHTML = '<div class="confetti">' + confetti + '</div><div class="panel"><div class="medal">' + content.medal + "</div><h2>" + content.title + "</h2><p>" + content.text + '</p><button class="btn" data-action="celebrate-close">Thanks</button></div>';
      cele.classList.add("show");
      setTimeout(() => { const b = cele.querySelector(".btn"); if (b) b.focus({ preventScroll: true }); }, 50);
    }

    root.addEventListener("click", (e) => {
      const el = e.target.closest("[data-action]");
      if (!el || !root.contains(el)) return;
      const a = el.dataset.action;
      if (a === "sheet") openSheet(el.dataset.sheet, el);
      else if (a === "close") closeSheet();
      else if (a === "period") { state.period = el.dataset.period; render(); }
      else if (a === "toggle-balances") { state.showBalances = !state.showBalances; render(); }
      else if (a === "toggle-earlier") { state.showEarlier = !state.showEarlier; render(); const b = scroll.querySelector('[data-action="toggle-earlier"]'); if (b) b.focus({ preventScroll: true }); }
      else if (a === "toggle-ids") { state.showIds = !state.showIds; render(); }
      else if (a === "dismiss-mortgage") { state.mortgageDismissed = true; render(); toast("Hidden for 90 days. You can change this in your profile."); }
      else if (a === "toggle-mortgage-setting") {
        const on = !state.mortgageOff && !state.mortgageDismissed;
        if (on) state.mortgageOff = true; else { state.mortgageOff = false; state.mortgageDismissed = false; }
        render();
      }
      else if (a === "toast") toast(el.dataset.msg);
      else if (a === "topup-amount") {
        state.topUp = Number(el.dataset.amount);
        render();
        const again = sheetBody.querySelector('[data-amount="' + el.dataset.amount + '"]');
        if (again) again.focus({ preventScroll: true });
      }
      else if (a === "product") { if (el.dataset.id === "lisa") openSheet("lisa", el); else toast("Account details aren't part of this prototype"); }
      else if (a === "tab") { const t = el.dataset.tab; if (t === "me") openSheet("profile", el); else if (t !== "grow") toast("Not part of this prototype"); }
      else if (a === "celebrate") celebrate(el.dataset.kind);
      else if (a === "celebrate-close") cele.classList.remove("show");
    });
    root.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (cele.classList.contains("show")) cele.classList.remove("show");
      else if (sheet) closeSheet();
    });
    scroll.addEventListener("scroll", () => {
      const show = scroll.scrollTop > 60;
      topbar.classList.toggle("show", show);
      topbar.setAttribute("aria-hidden", String(!show));
    }, { passive: true });

    if (opts.skeleton === false) render();
    else { scroll.innerHTML = skeleton(); setTimeout(render, 650); }

    return {
      get state() { return state; },
      derive: () => derive(state, data),
      set(patch) {
        if (patch.pillars) patch = Object.assign({}, patch, { pillars: Object.assign({}, state.pillars, patch.pillars) });
        state = Object.assign({}, state, patch);
        render();
      },
      reset() { state = initialState(data); prevLevel = null; celebratedL3 = false; closeSheet(); cele.classList.remove("show"); render(); },
      openSheet, closeSheet, celebrate, toast
    };
  }

  window.Grove = { mount, icon };
})();
