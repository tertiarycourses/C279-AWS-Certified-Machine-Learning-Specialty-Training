// Quillmere Close Portal (Lab 19). Posts the close pack to the webhook of "Lab 19 - Month-End Commentary".
(function () {
  "use strict";
  var KEY = "quillmere.lab19.url";
  var D = window.CLOSE_DATA;
  var $ = function (id) { return document.getElementById(id); };
  var money = function (x) { return (x < 0 ? "-" : "") + Math.abs(x).toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var r2 = function (x) { return Math.round(x * 100) / 100; };
  var lines = [];

  function validUrl(u) {
    return /^https:\/\//.test(u) && u.indexOf("triggers/manual/paths/invoke") > -1 && u.indexOf("sig=") > -1;
  }
  function showUrlStatus() {
    var u = $("url").value.trim(), s = $("urlStatus");
    if (!u) { s.textContent = "No URL saved yet."; s.className = "status bad"; return; }
    s.textContent = validUrl(u) ? "URL looks well formed (ends with sig=...). Publish the workflow before testing."
      : "This does not look like an HTTP POST URL: it must contain triggers/manual/paths/invoke and sig=.";
    s.className = "status " + (validUrl(u) ? "ok" : "bad");
  }

  function netProfit() {
    var a = 0, b = 0;
    lines.forEach(function (l) { a += l.actual; b += l.budget; });
    return { actual: r2(a + D.taxActual), budget: r2(b + D.taxBudget) };
  }

  function render() {
    var tb = $("tbl").querySelector("tbody");
    tb.innerHTML = "";
    lines.forEach(function (l, i) {
      var v = r2(l.actual - l.budget);
      var tr = document.createElement("tr");
      tr.innerHTML = "<td>" + l.category + "</td><td>" + l.line + "</td>" +
        '<td class="num"><input type="number" step="0.01" data-i="' + i + '" value="' + l.actual.toFixed(2) + '" style="width:140px;text-align:right;padding:4px 6px"></td>' +
        '<td class="num">' + money(l.budget) + '</td><td class="num ' + (v < 0 ? "adverse" : "fav") + '">' + money(v) + "</td>";
      tb.appendChild(tr);
    });
    var np = netProfit();
    var t1 = document.createElement("tr"); t1.className = "total";
    t1.innerHTML = "<td>Tax</td><td>Income tax</td><td class='num'>" + money(D.taxActual) + "</td><td class='num'>" + money(D.taxBudget) +
      "</td><td class='num'>" + money(r2(D.taxActual - D.taxBudget)) + "</td>";
    var t2 = document.createElement("tr"); t2.className = "total";
    var v = r2(np.actual - np.budget);
    t2.innerHTML = "<td>Total</td><td>Net profit</td><td class='num'>" + money(np.actual) + "</td><td class='num'>" + money(np.budget) +
      "</td><td class='num " + (v < 0 ? "adverse" : "fav") + "'>" + money(v) + "</td>";
    tb.appendChild(t1); tb.appendChild(t2);
    tb.querySelectorAll("input").forEach(function (inp) {
      inp.addEventListener("change", function () { lines[+inp.dataset.i].actual = parseFloat(inp.value) || 0; render(); });
    });
    var ok = r2(np.actual) === r2(parseFloat($("control").value));
    $("recon").textContent = ok ? "Yes - net profit equals the ledger control total" : "NO - net profit differs from the ledger by SGD " +
      money(r2(np.actual - parseFloat($("control").value)));
    $("recon").className = "pill " + (ok ? "ok" : "bad");
  }

  function tableText() {
    var out = ["QUILLMERE " + $("period").value + " P&L VARIANCE (SGD, synthetic; Variance = Actual - Budget; negative = adverse)",
      "Line | Actual | Budget | Variance"];
    lines.forEach(function (l) { out.push(l.category + ": " + l.line + " | " + money(l.actual) + " | " + money(l.budget) + " | " + money(r2(l.actual - l.budget))); });
    var np = netProfit();
    out.push("Income tax | " + money(D.taxActual) + " | " + money(D.taxBudget) + " | " + money(r2(D.taxActual - D.taxBudget)));
    out.push("NET PROFIT | " + money(np.actual) + " | " + money(np.budget) + " | " + money(r2(np.actual - np.budget)));
    return out.join("\n");
  }

  function reset() {
    lines = D.lines.map(function (l) { return { category: l.category, line: l.line, actual: l.actual, budget: l.budget }; });
    $("period").value = D.period;
    $("control").value = D.controlTotal.toFixed(2);
    $("context").value = D.context;
    render();
  }

  window.loadDemo = function (tc) {
    reset();
    if (tc === "TC2") {
      lines.forEach(function (l) { if (l.line === "Marketing") { l.actual = r2(l.actual + 70000); } });
    } else if (tc === "TC3") {
      $("context").value = D.context.replace("Insurance Commissions shortfall: cause to be confirmed.",
        "Insurance Commissions fell because two Retail Planning advisers left in Q2.");
    }
    render();
    $("demo").value = tc || "";
  };

  async function submit() {
    var url = $("url").value.trim() || localStorage.getItem(KEY) || "";
    var out = $("out");
    if (!validUrl(url)) { out.className = "result err"; out.textContent = "Open Lab configuration and paste your workflow's HTTP POST URL first."; return; }
    var np = netProfit();
    var body = {
      period: $("period").value,
      preparedBy: $("preparedBy").value,
      netProfitActual: Number(np.actual),
      netProfitBudget: Number(np.budget),
      controlTotal: Number(parseFloat($("control").value)),
      context: $("context").value,
      varianceTable: tableText()
    };
    $("submit").disabled = true; $("busy").textContent = " Drafting... (an Agent node call takes 10-60 seconds)";
    out.className = "result muted"; out.textContent = "Waiting for the workflow's Response node...";
    var t0 = Date.now();
    try {
      var res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      var txt = await res.text();
      var secs = ((Date.now() - t0) / 1000).toFixed(1);
      if (!res.ok) { throw new Error("HTTP " + res.status + " after " + secs + " s: " + txt.slice(0, 400)); }
      var j; try { j = JSON.parse(txt); } catch (e) { throw new Error("The workflow answered, but not with JSON. Check the Response node Body: " + txt.slice(0, 300)); }
      var causes = (j.unconfirmedCauses || []).join("; ") || "none listed";
      out.className = "result";
      out.innerHTML = "";
      var h = document.createElement("div");
      h.innerHTML = "<b>Close ID:</b> " + (j.closeId || "-") + " &nbsp; <span class='pill wait'>Waiting for CFO approval in Teams</span> &nbsp; <span class='muted'>" + secs + " s</span>";
      var hd = document.createElement("h3"); hd.textContent = j.headline || "(no headline)"; hd.style.margin = "12px 0 6px"; hd.style.color = "#1F2A44";
      var cm = document.createElement("div"); cm.textContent = j.commentary || "(no commentary returned)";
      var uc = document.createElement("p"); uc.className = "muted"; uc.textContent = "Causes the agent marked as not established: " + causes;
      out.appendChild(h); out.appendChild(hd); out.appendChild(cm); out.appendChild(uc);
    } catch (e) {
      out.className = "result err";
      out.textContent = (e.message === "Failed to fetch" ?
        "Failed to fetch: check that the URL ends with sig=..., that the workflow is Published, and your network." : e.message);
    } finally { $("submit").disabled = false; $("busy").textContent = ""; }
  }

  $("url").value = localStorage.getItem(KEY) || "";
  showUrlStatus();
  $("saveUrl").addEventListener("click", function () { localStorage.setItem(KEY, $("url").value.trim()); showUrlStatus(); });
  $("url").addEventListener("input", showUrlStatus);
  $("demo").addEventListener("change", function () { window.loadDemo($("demo").value); });
  $("control").addEventListener("change", render);
  $("submit").addEventListener("click", submit);
  reset();
})();
