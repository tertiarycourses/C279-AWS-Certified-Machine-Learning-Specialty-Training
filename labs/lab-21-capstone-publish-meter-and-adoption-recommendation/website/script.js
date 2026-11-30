// Publish decision page (Lab 21). Posts to the webhook of "Lab 21 - Record Decision".
(function () {
  "use strict";
  var KEY = "quillmere.lab21.url";
  var $ = function (id) { return document.getElementById(id); };
  var TESTS = [
    ["Decision", "One of: Publish / Publish with conditions / Remediate / Reject, with the conditions dated if any."],
    ["Scope", "Which agents and workflows, which channel or website, which users, and what is out of scope."],
    ["Cost and capacity control", "The monthly credit allocation or limit, the alert, what stops spend (Stop usage / fixed allocation, tenant draw off) and the billing route."],
    ["Monthly Copilot Credits estimate", "A number of credits with its formula in words (runs x credits per run), and the SGD figure."],
    ["Cash-flow phasing", "Months, SGD a month, the review gate between phases, and the link to closing cash and the technology overrun."],
    ["Oversight model", "Human in, on or out of the loop for each named output."],
    ["Highest residual risk", "One Risk ID from your Lab 17 Risk Register, after controls, with its residual rating."],
    ["Residual risk accepted by", "A named Quillmere person and role (never IT or the agent)."],
    ["Rollback plan", "Triggers, the switch, who pulls it, how fast (your rehearsal time) and what people use instead."],
    ["Review date", "A calendar date and the evidence the review will look at."]
  ];
  function testFor(item) { var t = TESTS.find(function (x) { return String(item).indexOf(x[0]) === 0; }); return t ? t[1] : ""; }
  function validUrl(u) {
    return /^https:\/\//.test(u) && u.indexOf("triggers/manual/paths/invoke") > -1 && u.indexOf("sig=") > -1;
  }
  function showUrlStatus() {
    var u = $("url").value.trim(), s = $("urlStatus");
    if (!u) { s.textContent = "No URL saved yet."; s.className = "status bad"; return; }
    s.textContent = validUrl(u) ? "URL looks well formed. Publish the workflow before testing." :
      "Not an HTTP POST URL: it must contain triggers/manual/paths/invoke and sig=.";
    s.className = "status " + (validUrl(u) ? "ok" : "bad");
  }
  function fill(sel, items) { items.forEach(function (it) { var o = document.createElement("option"); o.value = it; o.textContent = it; sel.appendChild(o); }); }
  function costDefaults() {
    var d = (window.COST_DEFAULTS || {})[$("costItem").value];
    if (d) { $("vol").value = d.volume; $("cpu").value = d.cpu; $("basis").textContent = "Planning default (" + d.unit + "): " + d.basis; $("costNotes").value = "Planning default: replace with measured credits per run"; }
    else { $("basis").textContent = "No planning default for this item: use your measured figures."; }
    preview();
  }
  function numbers() {
    var v = parseFloat($("vol").value) || 0, c = parseFloat($("cpu").value) || 0, cr = Math.round(v * c * 100) / 100;
    return { v: v, c: c, cr: cr, sgd: Math.round(cr * (window.SGD_PER_CREDIT || 0.013) * 100) / 100 };
  }
  function preview() {
    var v = parseFloat($("vol").value) || 0, c = parseFloat($("cpu").value) || 0, cr = v * c;
    $("preview").textContent = cr.toLocaleString("en-SG", { maximumFractionDigits: 2 }) + " credits = SGD " +
      (cr * (window.SGD_PER_CREDIT || 0.013)).toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " a month";
  }
  async function post(body, outEl, btn, render) {
    var url = $("url").value.trim() || localStorage.getItem(KEY) || "";
    if (!validUrl(url)) { outEl.className = "result err"; outEl.textContent = "Open Lab configuration and paste your workflow's HTTP POST URL first."; return; }
    btn.disabled = true; outEl.className = "result muted"; outEl.textContent = "Sending...";
    var t0 = Date.now();
    try {
      var res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      var txt = await res.text();
      if (!res.ok) { throw new Error("HTTP " + res.status + ": " + txt.slice(0, 400)); }
      var j; try { j = JSON.parse(txt); } catch (e) { throw new Error("Not JSON - check the Response node Body: " + txt.slice(0, 300)); }
      outEl.className = "result"; outEl.textContent = render(j) + "\n(" + ((Date.now() - t0) / 1000).toFixed(1) + " s - now open your workbook and read the row)";
    } catch (e) {
      outEl.className = "result err";
      outEl.textContent = e.message === "Failed to fetch" ? "Failed to fetch: check the URL ends with sig=..., the workflow is Published, and your network." : e.message;
    } finally { btn.disabled = false; }
  }
  function costBody() {
    var n = numbers();
    return { kind: "cost", item: $("costItem").value, monthlyVolume: n.v, creditsPerUnit: n.c, monthlyCredits: n.cr,
      monthlySGD: n.sgd, notes: $("costNotes").value, entry: "" };
  }
  function saveCost() {
    post(costBody(), $("costOut"), $("saveCost"), function (j) {
      var b = costBody();
      return (j.status || "?") + ": " + (j.item || b.item) + "\nMonthly credits: " + b.monthlyCredits + "\nMonthly SGD: " + b.monthlySGD.toFixed(2);
    });
  }
  function saveReco() {
    var body = { kind: "recommendation", item: $("recoItem").value, entry: $("entry").value.trim(), notes: "",
      monthlyVolume: 0, creditsPerUnit: 0, monthlyCredits: 0, monthlySGD: 0 };
    post(body, $("recoOut"), $("saveReco"), function (j) {
      return j.status === "REVISE" ? "REVISE: the workflow refused an empty entry. Nothing was written." :
        (j.status || "?") + ": " + (j.item || body.item) + "\nOpen your workbook and read the row. Check it against: " + testFor(body.item);
    });
  }
  window.loadDemo = function (d) {
    if (d === "COST") {
      var it = (window.COST_ITEMS || []).find(function (x) { return /Lab\s*13/.test(x); });
      if (it) { $("costItem").value = it; } costDefaults();
    } else if (d === "RECO_EMPTY") {
      var v = (window.RECO_ITEMS || []).find(function (x) { return x.indexOf("Cost and capacity control") === 0; });
      if (v) { $("recoItem").value = v; } $("entry").value = ""; $("test").textContent = testFor(v);
    } else if (d === "RECO_GOOD") {
      var g = (window.RECO_ITEMS || []).find(function (x) { return x.indexOf("Decision") === 0; });
      if (g) { $("recoItem").value = g; } $("entry").value = "Publish with conditions: the allocation cap, Stop usage and the weekly transcript sample are live before go-live on 4 January 2027; review on 26 February 2027."; $("test").textContent = testFor(g);
    }
    $("demo").value = d || "";
  };
  fill($("costItem"), window.COST_ITEMS || []);
  fill($("recoItem"), window.RECO_ITEMS || []);
  $("url").value = localStorage.getItem(KEY) || "";
  showUrlStatus();
  costDefaults();
  $("test").textContent = testFor($("recoItem").value);
  $("saveUrl").addEventListener("click", function () { localStorage.setItem(KEY, $("url").value.trim()); showUrlStatus(); });
  $("url").addEventListener("input", showUrlStatus);
  $("costItem").addEventListener("change", costDefaults);
  $("vol").addEventListener("input", preview); $("cpu").addEventListener("input", preview);
  $("recoItem").addEventListener("change", function () { $("test").textContent = testFor($("recoItem").value); });
  $("demo").addEventListener("change", function () { window.loadDemo($("demo").value); });
  $("saveCost").addEventListener("click", saveCost);
  $("copySample").addEventListener("click", function () {
    var b = $("copySample"), txt = JSON.stringify(costBody(), null, 2);
    var done = function () { var t = b.textContent; b.textContent = "Copied"; setTimeout(function () { b.textContent = t; }, 1500); };
    if (navigator.clipboard) { navigator.clipboard.writeText(txt).then(done, function () { window.prompt("Copy the sample payload:", txt); }); }
    else { window.prompt("Copy the sample payload:", txt); }
  });
  $("saveReco").addEventListener("click", saveReco);
})();
