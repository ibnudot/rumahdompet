// RumahDompet views: every page of the site, rendered from the store.
// Dashboard, Transactions, Budgets and Goals — all reachable by hash links.
var RDViews = (function () {
  function fmt(n) {
    return "Rp " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  function fmtSigned(n) {
    return (n >= 0 ? "+ " : "− ") + fmt(Math.abs(n)).replace("Rp ", "Rp ");
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function pct(part, whole) {
    return whole > 0 ? Math.round((part / whole) * 100) : 0;
  }
  function dateLabel(iso) {
    var d = new Date(iso + "T00:00:00");
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  }

  function statCard(label, value, sub, tone) {
    return '<div class="stat ' + (tone || "") + '"><div class="stat-label">' + label + '</div>' +
      '<div class="stat-value">' + value + '</div><div class="stat-sub">' + sub + '</div></div>';
  }

  function txRow(t) {
    var cat = RDStore.catById(t.cat);
    var cls = t.amount > 0 ? "in" : "out";
    return '<tr><td class="c-date">' + dateLabel(t.date) + '</td>' +
      '<td class="c-desc">' + esc(t.desc) + '</td>' +
      '<td><span class="chip" style="--chip:' + cat.color + '">' + cat.icon + " " + esc(cat.name) + '</span></td>' +
      '<td class="c-amt ' + cls + '">' + fmtSigned(t.amount) + '</td>' +
      '<td class="c-act"><button class="mini" data-edit-tx="' + t.id + '">Edit</button> ' +
      '<button class="mini danger" data-del-tx="' + t.id + '">Delete</button></td></tr>';
  }

  function dashboard() {
    var d = RDStore.data();
    var t = RDStore.monthTotals();
    var bal = RDStore.balance();
    var rate = t.income > 0 ? Math.round(((t.income - t.spent) / t.income) * 100) : 0;
    var byCat = RDStore.spentByCategory();
    var over = d.categories.filter(function (c) {
      return c.budget > 0 && c.id !== "savings" && (byCat[c.id] || 0) > c.budget;
    });
    var recent = d.transactions.slice().sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; }).slice(0, 8);
    var slices = d.categories.filter(function (c) { return byCat[c.id] > 0 && c.id !== "savings"; })
      .map(function (c) { return { label: c.name, value: byCat[c.id], color: c.color }; })
      .sort(function (a, b) { return b.value - a.value; });

    var alerts = "";
    if (over.length) {
      alerts = '<div class="alert">⚠️ Over budget this month: ' +
        over.map(function (c) { return esc(c.name) + " (" + fmt(byCat[c.id]) + " of " + fmt(c.budget) + ")"; }).join(" · ") +
        ' — see the <a href="#/budgets">Budgets</a> page to adjust.</div>';
    }

    var legend = slices.slice(0, 6).map(function (s) {
      return '<li><span class="dot" style="background:' + s.color + '"></span>' + esc(s.label) +
        ' <b>' + fmt(s.value) + '</b> <span class="muted">(' + pct(s.value, t.spent) + '%)</span></li>';
    }).join("");

    return '<h1>Good evening, Santoso family 👋</h1>' +
      '<p class="lede">November 2026 · ' + esc(d.family.members) + ' · ' + esc(d.family.city) +
      ' — here is where your money stands today.</p>' + alerts +
      '<section class="stats">' +
      statCard("Total balance", fmt(bal), "All accounts · from " + fmt(d.family.openingBalance) + " on 1 Nov", "hero") +
      statCard("Income in November", fmt(t.income), "Salary, freelance & the online shop", "in") +
      statCard("Spent in November", fmt(t.spent), "Everyday spending, not counting savings", "out") +
      statCard("Savings rate", rate + "%", fmt(t.income - t.spent) + " kept of " + fmt(t.income) + " earned") +
      '</section>' +
      '<section class="grid2">' +
      '<div class="card"><h2>Income vs spending — last 6 months</h2>' +
      '<canvas id="chart-months" class="chart" height="220"></canvas>' +
      '<div class="legend-inline"><span><i class="sw" style="background:#2e7d5b"></i>Income</span>' +
      '<span><i class="sw" style="background:#e8a13c"></i>Spending</span></div>' +
      '<p class="muted">November is your best saving month yet: ' + fmt(t.income - t.spent) +
      ' stayed in the family — on track for the emergency fund.</p></div>' +
      '<div class="card"><h2>Where November went</h2>' +
      '<canvas id="chart-cats" class="chart donut" height="220"></canvas>' +
      '<ul class="catlist">' + legend + '</ul></div>' +
      '</section>' +
      '<section class="card"><h2>Recent transactions <a class="more" href="#/transactions">See all →</a></h2>' +
      '<div class="tablewrap"><table><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Amount</th><th></th></tr></thead>' +
      '<tbody>' + recent.map(txRow).join("") + '</tbody></table></div></section>' +
      '<section class="card tips"><h2>💡 This week, for your household</h2><ul>' +
      '<li><b>Dining Out is over budget</b> (' + fmt(byCat.dining || 0) + ' of ' + fmt(800000) + '). One home-cooked week saves about Rp 300.000.</li>' +
      '<li><b>Groceries are under budget</b> by ' + fmt(3500000 - (byCat.groceries || 0)) + ' — Pasar Minggu on Saturdays is working.</li>' +
      '<li><b>Emergency fund</b> is at 57%. The Rp 1.500.000 you moved on 27 Nov brings it to Rp 14.200.000.</li>' +
      '</ul></section>';
  }

  function transactions(filterCat, query) {
    var d = RDStore.data();
    var list = d.transactions.slice().sort(function (a, b) { return b.date.localeCompare(a.date) || b.id - a.id; });
    if (filterCat) list = list.filter(function (t) { return t.cat === filterCat; });
    if (query) {
      var q = query.toLowerCase();
      list = list.filter(function (t) { return t.desc.toLowerCase().indexOf(q) !== -1; });
    }
    var opts = '<option value="">All categories</option>' + d.categories.map(function (c) {
      return '<option value="' + c.id + '"' + (filterCat === c.id ? " selected" : "") + '>' + esc(c.name) + '</option>';
    }).join("");
    var income = 0, spent = 0;
    list.forEach(function (t) { if (t.amount > 0) income += t.amount; else spent += -t.amount; });
    return '<h1>Cash book</h1>' +
      '<p class="lede">Every rupiah in and out, November 2026. Add, edit or delete — the balance updates everywhere at once.</p>' +
      '<div class="toolbar">' +
      '<select id="f-cat" aria-label="Filter by category">' + opts + '</select>' +
      '<input id="f-q" type="search" placeholder="Search, e.g. Pasar or GoFood…" value="' + esc(query || "") + '" aria-label="Search transactions">' +
      '<button class="btn" id="btn-add-tx">+ Add transaction</button>' +
      '</div>' +
      '<p class="muted">Showing ' + list.length + ' of ' + d.transactions.length + ' entries · ' +
      'in <b class="in">' + fmt(income) + '</b> · out <b class="out">' + fmt(spent) + '</b></p>' +
      '<div class="card"><div class="tablewrap"><table><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Amount</th><th></th></tr></thead>' +
      '<tbody>' + (list.length ? list.map(txRow).join("") : '<tr><td colspan="5" class="empty">No transactions match. Try another filter or search.</td></tr>') +
      '</tbody></table></div></div>' +
      '<div id="tx-form" class="card hidden"><h2 id="tx-form-title">Add transaction</h2>' +
      '<form id="form-tx"><input type="hidden" id="tx-id">' +
      '<label>Description <input id="tx-desc" required maxlength="80" placeholder="e.g. Pasar Minggu — weekly groceries"></label>' +
      '<label>Date <input id="tx-date" type="date" value="2026-11-28" required></label>' +
      '<label>Category <select id="tx-cat">' + d.categories.map(function (c) {
        return '<option value="' + c.id + '">' + esc(c.name) + '</option>';
      }).join("") + '</select></label>' +
      '<label>Amount (Rp, negative = spending) <input id="tx-amount" type="number" step="1000" required placeholder="-250000"></label>' +
      '<div class="formrow"><button class="btn" type="submit">Save transaction</button> ' +
      '<button class="btn ghost" type="button" id="tx-cancel">Cancel</button></div></form></div>';
  }

  function budgets() {
    var d = RDStore.data();
    var byCat = RDStore.spentByCategory();
    var cards = d.categories.filter(function (c) { return c.budget > 0 && c.id !== "savings"; }).map(function (c) {
      var spent = byCat[c.id] || 0;
      var p = pct(spent, c.budget);
      var left = c.budget - spent;
      var state = p > 100 ? "over" : p >= 85 ? "warn" : "ok";
      var note = p > 100 ? "⚠️ Over by " + fmt(-left) : p >= 85 ? "Almost there — " + fmt(left) + " left" : fmt(left) + " left";
      return '<div class="card budget ' + state + '"><div class="b-head"><span class="b-icon">' + c.icon + '</span>' +
        '<div><h3>' + esc(c.name) + '</h3><p class="muted">Budget ' + fmt(c.budget) + ' / month</p></div>' +
        '<b class="b-pct">' + p + '%</b></div>' +
        '<div class="bar"><i style="width:' + Math.min(100, p) + '%;background:' + c.color + '"></i></div>' +
        '<p>Spent <b>' + fmt(spent) + '</b> · ' + note + '</p>' +
        '<label class="b-edit">Monthly budget (Rp) <input type="number" step="50000" min="0" value="' + c.budget +
        '" data-budget-for="' + c.id + '"></label></div>';
    }).join("");
    var totalBudget = 0, totalSpent = 0;
    d.categories.forEach(function (c) {
      if (c.budget > 0 && c.id !== "savings") { totalBudget += c.budget; totalSpent += byCat[c.id] || 0; }
    });
    return '<h1>Budgets</h1>' +
      '<p class="lede">November envelopes for the family. Change any monthly budget — the bars and the dashboard update right away.</p>' +
      '<section class="stats">' +
      statCard("Total budgeted", fmt(totalBudget), "All spending envelopes", "") +
      statCard("Total spent", fmt(totalSpent), pct(totalSpent, totalBudget) + "% of the plan", totalSpent > totalBudget ? "out" : "in") +
      statCard("Still to spend", fmt(Math.max(0, totalBudget - totalSpent)), "Across all envelopes", "") +
      '</section>' +
      '<section class="grid3">' + cards + '</section>' +
      '<p class="muted">Tip: an envelope that keeps going over is a budget set too low, not a family failing. ' +
      'Dining Out went over two months in a row — try raising it to Rp 1.000.000 and cutting Entertainment instead.</p>';
  }

  function goals() {
    var d = RDStore.data();
    var totalSaved = 0, totalTarget = 0;
    d.goals.forEach(function (g) { totalSaved += g.saved; totalTarget += g.target; });
    var cards = d.goals.map(function (g) {
      var p = pct(g.saved, g.target);
      return '<div class="card goal"><div class="g-head"><span class="b-icon" style="background:' + g.color + '22;color:' + g.color + '">' + "🎯" + '</span>' +
        '<div><h3>' + esc(g.name) + '</h3><p class="muted">' + esc(g.note) + '</p></div>' +
        '<b class="b-pct">' + p + '%</b></div>' +
        '<div class="bar"><i style="width:' + p + '%;background:' + g.color + '"></i></div>' +
        '<p>Saved <b>' + fmt(g.saved) + '</b> of <b>' + fmt(g.target) + '</b> · ' + fmt(g.target - g.saved) + ' to go</p>' +
        '<div class="formrow"><input type="number" step="50000" min="0" placeholder="Add Rp…" data-goal-amt="' + g.id + '" aria-label="Amount to add to ' + esc(g.name) + '">' +
        '<button class="btn" data-goal-add="' + g.id + '">Add money</button></div></div>';
    }).join("");
    return '<h1>Savings goals</h1>' +
      '<p class="lede">What the family is saving for — every rupiah set aside has a job. Add money to a goal and watch the bar move.</p>' +
      '<section class="stats">' +
      statCard("Saved across goals", fmt(totalSaved), pct(totalSaved, totalTarget) + "% of all targets", "hero") +
      statCard("All targets", fmt(totalTarget), d.goals.length + " goals", "") +
      statCard("Still to save", fmt(totalTarget - totalSaved), "At Rp 1.500.000 a month, about " + Math.ceil((totalTarget - totalSaved) / 1500000) + " months", "") +
      '</section>' +
      '<section class="grid2">' + cards + '</section>' +
      '<div class="card"><h2>Start a new goal</h2><form id="form-goal"><div class="formrow">' +
      '<label>Goal name <input id="goal-name" required maxlength="60" placeholder="e.g. New fridge"></label>' +
      '<label>Target (Rp) <input id="goal-target" type="number" step="100000" min="100000" required placeholder="5000000"></label>' +
      '<label>Why it matters <input id="goal-note" maxlength="90" placeholder="e.g. The old one leaks"></label>' +
      '<button class="btn" type="submit">Create goal</button></div></form></div>';
  }

  return {
    dashboard: dashboard,
    transactions: transactions,
    budgets: budgets,
    goals: goals,
    fmt: fmt
  };
})();
