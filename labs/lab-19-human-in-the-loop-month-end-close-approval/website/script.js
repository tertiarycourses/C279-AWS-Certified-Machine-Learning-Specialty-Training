// Quillmere Close Portal (Lab 19). Posts to two webhooks: "Lab 19 - Start Month-End Close" and "Lab 19 - CFO Sign-Off".
(function () {
  "use strict";
  var K = { start: "quillmere.lab19.start", sign: "quillmere.lab19.sign", me: "quillmere.lab19.me" };
  var D = window.CLOSE_DATA || { tasks: [], lines: [], cases: [] };
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) { return Number(n).toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };

  function validUrl(u) {
    return /^https:\/\//.test(u) && u.indexOf("triggers/manual/paths/invoke") > -1 && u.indexOf("sig=") > -1;
  }
  function status() {
    var a = $("urlStart").value.trim(), b = $("urlSign").value.trim(), s = $("status");
    var msg = [];
    msg.push(validUrl(a) ? "Start URL looks well formed." : "Start URL missing or not an HTTP POST URL (needs triggers/manual/paths/invoke and sig=).");
    msg.push(validUrl(b) ? "Sign-off URL looks well formed." : "Sign-off URL missing or not an HTTP POST URL.");
    s.textContent = msg.join(" ");
    s.className = "status " + (validUrl(a) && validUrl(b) ? "ok" : "bad");
  }
  function me() { return $("me").value.trim() || "trainingN@tertiaryinfotech.onmicrosoft.com"; }
  function startBody() {
    return { action: "start", closePeriod: $("period").value, assignTo: me(), preparedBy: me(), submittedAt: new Date().toISOString() };
  }
  function signBody() {
    return { closePeriod: $("period").value, preparedBy: me(), submittedAt: new Date().toISOString(),
      netProfitActual: Number(parseFloat($("np").value) || 0), netProfitBudget: Number(D.netProfitBudget),
      ledgerNetProfit: Number(D.controlTotal), varianceSummary: D.varianceSummary || "", commentary: $("commentary").value.trim() };
  }
  function tie() {
    var ok = Math.abs((parseFloat($("np").value) || 0) - D.controlTotal) < 0.005;
    $("tie").innerHTML = ok ? '<span class="pill ok">Ties to the ledger</span>' :
      '<span class="pill bad">Does not tie: the workflow will block it</span>';
  }
  function copy(obj, btn) {
    var txt = JSON.stringify(obj, null, 2);
    var done = function () { var t = btn.textContent; btn.textContent = "Copied"; setTimeout(function () { btn.textContent = t; }, 1500); };
    if (navigator.clipboard) { navigator.clipboard.writeText(txt).then(done, function () { prompt("Copy the sample payload:", txt); }); }
    else { window.prompt("Copy the sample payload:", txt); }
  }
  async function post(url, body, out, btn, render) {
    if (!validUrl(url)) { out.className = "result err"; out.textContent = "Open Lab configuration and paste this workflow's HTTP POST URL first."; return; }
    btn.disabled = true; out.className = "result muted"; out.textContent = "Sending...";
    var t0 = Date.now();
    try {
      var res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      var txt = await res.text();
      if (!res.ok) { throw new Error("HTTP " + res.status + ": " + txt.slice(0, 400)); }
      var j; try { j = JSON.parse(txt); } catch (e) { throw new Error("The workflow answered, but not with JSON: check the Response node Body. " + txt.slice(0, 200)); }
      out.className = "result"; out.textContent = render(j) + "\n(" + ((Date.now() - t0) / 1000).toFixed(1) + " s)";
    } catch (e) {
      out.className = "result err";
      out.textContent = e.message === "Failed to fetch" ? "Failed to fetch: check the URL ends with sig=..., the workflow is Published, and your network." : e.message;
    } finally { btn.disabled = false; }
  }

  window.loadDemo = function (id) {
    var c = (D.cases || []).find(function (x) { return x.id === id; });
    if (!c) { return; }
    $("np").value = c.netProfitActual.toFixed(2);
    $("commentary").value = c.commentary;
    $("expect").textContent = "Expected: " + c.expect;
    $("demo").value = id;
    tie();
  };

  D.tasks.forEach(function (t) {
    var li = document.createElement("li");
    li.innerHTML = "<b>" + t.id + "</b><span>" + t.task + " <span class='muted'>&middot; " + t.owner + " &middot; due in " + t.due + " day(s)</span></span>";
    $("tasks").appendChild(li);
  });
  var tb = $("pnl").querySelector("tbody");
  D.lines.forEach(function (l) {
    var v = l.actual - l.budget, tr = document.createElement("tr");
    tr.innerHTML = "<td>" + l.line + "</td><td class='num'>" + fmt(l.actual) + "</td><td class='num'>" + fmt(l.budget) +
      "</td><td class='num " + (v < 0 ? "adverse" : "fav") + "'>" + fmt(v) + "</td>";
    tb.appendChild(tr);
  });
  var tr = document.createElement("tr"); tr.className = "total";
  tr.innerHTML = "<td>Net profit (after tax)</td><td class='num'>" + fmt(D.controlTotal) + "</td><td class='num'>" + fmt(D.netProfitBudget) +
    "</td><td class='num adverse'>" + fmt(D.controlTotal - D.netProfitBudget) + "</td>";
  tb.appendChild(tr);
  (D.cases || []).forEach(function (c) { var o = document.createElement("option"); o.value = c.id; o.textContent = c.label; $("demo").appendChild(o); });

  $("urlStart").value = localStorage.getItem(K.start) || "";
  $("urlSign").value = localStorage.getItem(K.sign) || "";
  $("me").value = localStorage.getItem(K.me) || "";
  $("ledger").value = Number(D.controlTotal).toFixed(2);
  $("np").value = Number(D.controlTotal).toFixed(2);
  status(); tie();
  $("save").addEventListener("click", function () {
    localStorage.setItem(K.start, $("urlStart").value.trim()); localStorage.setItem(K.sign, $("urlSign").value.trim());
    localStorage.setItem(K.me, $("me").value.trim()); status();
  });
  ["urlStart", "urlSign"].forEach(function (id) { $(id).addEventListener("input", status); });
  $("np").addEventListener("input", tie);
  $("copyStart").addEventListener("click", function () { copy(startBody(), $("copyStart")); });
  $("copySign").addEventListener("click", function () { copy(signBody(), $("copySign")); });
  $("demo").addEventListener("change", function () { window.loadDemo($("demo").value); });
  $("start").addEventListener("click", function () {
    post($("urlStart").value.trim() || localStorage.getItem(K.start) || "", startBody(), $("startOut"), $("start"), function (j) {
      return "Status: " + (j.status || "?") + (j.closePeriod ? " - " + j.closePeriod : "") +
        "\nNow open Planner: one task per CloseSettings row, assigned to you. The workflow logs each one in CloseLog.";
    });
  });
  $("submit").addEventListener("click", function () {
    var b = signBody();
    if (!b.commentary) { $("signOut").className = "result err"; $("signOut").textContent = "Write the commentary first (or load a demo case)."; return; }
    post($("urlSign").value.trim() || localStorage.getItem(K.sign) || "", b, $("signOut"), $("submit"), function (j) {
      var s = j.status || "?";
      var next = s === "SENT_TO_CFO" ? "\nOpen Teams: the CFO sign-off card is waiting for you (you are the CFO in class)." :
        s === "BLOCKED" ? "\nNothing reached the CFO." : "";
      return "Status: " + s + (j.reason ? "\nReason: " + j.reason : "") + next;
    });
  });
})();
