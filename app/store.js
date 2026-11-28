// RumahDompet store: loads the seed data, keeps every user change in
// localStorage, and answers the totals the views need. No network, ever.
var RD_STORE_KEY = "rumahdompet-v1";

var RDStore = (function () {
  var data = null;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function load() {
    try {
      var raw = localStorage.getItem(RD_STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.transactions && parsed.goals) return parsed;
      }
    } catch (e) { /* corrupted storage: fall back to seed */ }
    return clone(RD_SEED);
  }

  function save() {
    try { localStorage.setItem(RD_STORE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function reset() {
    data = clone(RD_SEED);
    save();
  }

  data = load();

  function catById(id) {
    for (var i = 0; i < data.categories.length; i++)
      if (data.categories[i].id === id) return data.categories[i];
    return { id: id, name: id, budget: 0, color: "#94a3b8", icon: "📦" };
  }

  // Month totals for the current month (YYYY-MM key in the seed).
  function monthTotals() {
    var key = data.family.monthKey;
    var income = 0, spent = 0, saved = 0;
    data.transactions.forEach(function (t) {
      if (t.date.slice(0, 7) !== key) return;
      if (t.amount > 0) income += t.amount;
      else if (t.cat === "savings") saved += -t.amount;
      else spent += -t.amount;
    });
    return { income: income, spent: spent, saved: saved };
  }

  function balance() {
    var total = data.family.openingBalance;
    data.transactions.forEach(function (t) { total += t.amount; });
    return total;
  }

  function spentByCategory() {
    var out = {};
    data.transactions.forEach(function (t) {
      if (t.amount >= 0 || t.date.slice(0, 7) !== data.family.monthKey) return;
      if (t.cat === "savings") return;
      out[t.cat] = (out[t.cat] || 0) + -t.amount;
    });
    return out;
  }

  function nextTxId() {
    var max = 0;
    data.transactions.forEach(function (t) { if (t.id > max) max = t.id; });
    return max + 1;
  }

  function nextGoalId() {
    var max = 0;
    data.goals.forEach(function (g) { if (g.id > max) max = g.id; });
    return max + 1;
  }

  return {
    data: function () { return data; },
    catById: catById,
    monthTotals: monthTotals,
    balance: balance,
    spentByCategory: spentByCategory,
    save: save,
    reset: reset,
    addTransaction: function (tx) {
      tx.id = nextTxId();
      data.transactions.push(tx);
      save();
      return tx;
    },
    updateTransaction: function (id, patch) {
      for (var i = 0; i < data.transactions.length; i++) {
        if (data.transactions[i].id === id) {
          for (var k in patch) data.transactions[i][k] = patch[k];
          save();
          return data.transactions[i];
        }
      }
      return null;
    },
    deleteTransaction: function (id) {
      data.transactions = data.transactions.filter(function (t) { return t.id !== id; });
      save();
    },
    setBudget: function (catId, budget) {
      var c = catById(catId);
      if (c && c.id === catId) { c.budget = Math.max(0, budget); save(); }
    },
    addToGoal: function (goalId, amount) {
      for (var i = 0; i < data.goals.length; i++) {
        if (data.goals[i].id === goalId) {
          data.goals[i].saved = Math.min(data.goals[i].target, data.goals[i].saved + amount);
          save();
          return data.goals[i];
        }
      }
      return null;
    },
    addGoal: function (goal) {
      goal.id = nextGoalId();
      goal.saved = 0;
      data.goals.push(goal);
      save();
      return goal;
    }
  };
})();
