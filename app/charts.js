// RumahDompet charts: small canvas charts drawn with plain Canvas 2D.
// No library, no network — the bars and the donut are the site's own code.
var RDCharts = (function () {
  function rupiahShort(n) {
    if (n >= 1000000) return "Rp" + (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + "jt";
    if (n >= 1000) return "Rp" + Math.round(n / 1000) + "rb";
    return "Rp" + n;
  }

  function fitCanvas(canvas) {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return null;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    return { ctx: ctx, w: w, h: h };
  }

  // Grouped bars: income (green) vs spending (amber) per month.
  function barChart(canvas, rows) {
    var fit = fitCanvas(canvas);
    if (!fit) return;
    var ctx = fit.ctx, w = fit.w, h = fit.h;
    var padL = 46, padB = 26, padT = 12;
    var max = 0;
    rows.forEach(function (r) { max = Math.max(max, r.income, r.spent); });
    max = Math.ceil(max / 5000000) * 5000000;
    var plotH = h - padT - padB, plotW = w - padL - 8;
    var slot = plotW / rows.length, barW = Math.min(26, (slot - 14) / 2);
    ctx.clearRect(0, 0, w, h);
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillStyle = "#8a7f6d";
    ctx.textAlign = "right";
    for (var g = 0; g <= 4; g++) {
      var y = padT + plotH - (plotH * g) / 4;
      ctx.strokeStyle = "#e8e0d0";
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - 4, y); ctx.stroke();
      ctx.fillText(rupiahShort((max * g) / 4), padL - 6, y + 4);
    }
    rows.forEach(function (r, i) {
      var cx = padL + slot * i + slot / 2;
      var ih = (r.income / max) * plotH, sh = (r.spent / max) * plotH;
      ctx.fillStyle = "#2e7d5b";
      ctx.fillRect(cx - barW - 2, padT + plotH - ih, barW, ih);
      ctx.fillStyle = "#e8a13c";
      ctx.fillRect(cx + 2, padT + plotH - sh, barW, sh);
      ctx.fillStyle = "#5c5344";
      ctx.textAlign = "center";
      ctx.fillText(r.month, cx, h - 8);
    });
  }

  // Donut: share of this month's spending by category.
  function donutChart(canvas, slices) {
    var fit = fitCanvas(canvas);
    if (!fit) return;
    var ctx = fit.ctx, w = fit.w, h = fit.h;
    var cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 - 8, r = R * 0.58;
    var total = 0;
    slices.forEach(function (s) { total += s.value; });
    ctx.clearRect(0, 0, w, h);
    if (!total) { ctx.fillStyle = "#8a7f6d"; ctx.textAlign = "center"; ctx.fillText("No spending yet", cx, cy); return; }
    var a = -Math.PI / 2;
    slices.forEach(function (s) {
      var sweep = (s.value / total) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, a, a + sweep);
      ctx.closePath();
      ctx.fillStyle = s.color;
      ctx.fill();
      a += sweep;
    });
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#1e4d3b";
    ctx.font = "bold 15px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(rupiahShort(total), cx, cy - 2);
    ctx.fillStyle = "#8a7f6d";
    ctx.font = "11px system-ui, sans-serif";
    ctx.fillText("spent in Nov", cx, cy + 15);
  }

  return { barChart: barChart, donutChart: donutChart, rupiahShort: rupiahShort };
})();
