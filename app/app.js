// RumahDompet app: hash router and all the controls.
// Routes: #/dashboard, #/transactions, #/budgets, #/goals.
// Every button, filter and form on the site actually works.
var RDApp = (function () {
  var view = document.getElementById("view");

  function route() {
    var hash = location.hash || "#/dashboard";
    var parts = hash.replace(/^#\//, "").split("/");
    var name = parts[0] || "dashboard";
    if (["dashboard", "transactions", "budgets", "goals"].indexOf(name) === -1) name = "dashboard";

    document.querySelectorAll("nav a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#/" + name);
    });

    if (name === "dashboard") view.innerHTML = RDViews.dashboard();
    else if (name === "transactions") view.innerHTML = RDViews.transactions(window.__rdCat || "", window.__rdQ || "");
    else if (name === "budgets") view.innerHTML = RDViews.budgets();
    else view.innerHTML = RDViews.goals();

    if (name === "dashboard") {
      var d = RDStore.data();
      var months = document.getElementById("chart-months");
      if (months) RDCharts.barChart(months, d.history);
      var cats = document.getElementById("chart-cats");
      if (cats) {
        var byCat = RDStore.spentByCategory();
        var slices = d.categories.filter(function (c) { return byCat[c.id] > 0 && c.id !== "savings"; })
          .map(function (c) { return { label: c.name, value: byCat[c.id], color: c.color }; })
          .sort(function (a, b) { return b.value - a.value; });
        RDCharts.donutChart(cats, slices);
      }
    }
    window.scrollTo(0, 0);
  }

  function openTxForm(tx) {
    var box = document.getElementById("tx-form");
    if (!box) return;
    box.classList.remove("hidden");
    document.getElementById("tx-form-title").textContent = tx ? "Edit transaction" : "Add transaction";
    document.getElementById("tx-id").value = tx ? tx.id : "";
    document.getElementById("tx-desc").value = tx ? tx.desc : "";
    document.getElementById("tx-date").value = tx ? tx.date : "2026-11-28";
    document.getElementById("tx-cat").value = tx ? tx.cat : "groceries";
    document.getElementById("tx-amount").value = tx ? tx.amount : "";
    box.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("tx-desc").focus();
  }

  function bind() {
    view.addEventListener("click", function (e) {
      var t = e.target;
      var editBtn = t.closest("[data-edit-tx]");
      var delBtn = t.closest("[data-del-tx]");
      var goalBtn = t.closest("[data-goal-add]");
      if (editBtn) {
        var id = Number(editBtn.getAttribute("data-edit-tx"));
        var tx = RDStore.data().transactions.filter(function (x) { return x.id === id; })[0];
        if (tx) openTxForm(tx);
        return;
      }
      if (delBtn) {
        var delId = Number(delBtn.getAttribute("data-del-tx"));
        var gone = RDStore.data().transactions.filter(function (x) { return x.id === delId; })[0];
        if (gone && confirm("Delete “" + gone.desc + "” (" + RDViews.fmt(Math.abs(gone.amount)) + ")?")) {
          RDStore.deleteTransaction(delId);
          route();
        }
        return;
      }
      if (goalBtn) {
        var goalId = Number(goalBtn.getAttribute("data-goal-add"));
        var input = view.querySelector('[data-goal-amt="' + goalId + '"]');
        var amount = input ? Number(input.value) : 0;
        if (!amount || amount <= 0) { alert("Type an amount first, e.g. 500000."); if (input) input.focus(); return; }
        var goal = RDStore.addToGoal(goalId, amount);
        if (goal) {
          if (goal.saved >= goal.target) alert("🎉 " + goal.name + " is fully funded!");
          route();
        }
        return;
      }
      if (t.id === "btn-add-tx") { openTxForm(null); return; }
      if (t.id === "tx-cancel") {
        var box = document.getElementById("tx-form");
        if (box) box.classList.add("hidden");
      }
    });

    view.addEventListener("change", function (e) {
      if (e.target.id === "f-cat") {
        window.__rdCat = e.target.value;
        route();
        var sel = document.getElementById("f-cat");
        if (sel) sel.focus();
      }
      if (e.target.hasAttribute("data-budget-for")) {
        var catId = e.target.getAttribute("data-budget-for");
        var val = Number(e.target.value);
        if (val >= 0) { RDStore.setBudget(catId, val); route(); }
      }
    });

    view.addEventListener("input", function (e) {
      if (e.target.id === "f-q") {
        window.__rdQ = e.target.value;
        var pos = e.target.selectionStart;
        route();
        var q = document.getElementById("f-q");
        if (q) { q.focus(); q.setSelectionRange(pos, pos); }
      }
    });

    view.addEventListener("submit", function (e) {
      if (e.target.id === "form-tx") {
        e.preventDefault();
        var idVal = document.getElementById("tx-id").value;
        var tx = {
          desc: document.getElementById("tx-desc").value.trim(),
          date: document.getElementById("tx-date").value,
          cat: document.getElementById("tx-cat").value,
          amount: Number(document.getElementById("tx-amount").value)
        };
        if (!tx.desc || !tx.date || !tx.amount) { alert("Please fill in description, date and amount."); return; }
        if (idVal) RDStore.updateTransaction(Number(idVal), tx);
        else RDStore.addTransaction(tx);
        window.__rdCat = "";
        window.__rdQ = "";
        route();
        return;
      }
      if (e.target.id === "form-goal") {
        e.preventDefault();
        var name = document.getElementById("goal-name").value.trim();
        var target = Number(document.getElementById("goal-target").value);
        var note = document.getElementById("goal-note").value.trim() || "A new family goal";
        if (!name || !target || target <= 0) { alert("Please give the goal a name and a target amount."); return; }
        RDStore.addGoal({ name: name, target: target, note: note, color: "#3b7ea1" });
        route();
      }
    });

    document.getElementById("btn-reset").addEventListener("click", function () {
      if (confirm("Reset all data back to the November 2026 example? Your changes will be lost.")) {
        RDStore.reset();
        window.__rdCat = "";
        window.__rdQ = "";
        route();
      }
    });

    window.addEventListener("hashchange", route);
    window.addEventListener("resize", function () {
      if ((location.hash || "#/dashboard").indexOf("dashboard") !== -1) route();
    });
  }

  window.__rdCat = "";
  window.__rdQ = "";
  bind();
  route();
})();
