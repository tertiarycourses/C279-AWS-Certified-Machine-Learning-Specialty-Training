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
  function preview() {
    var v = parseFloat($("vol").value) || 0, c = parseFloat($("cpu").value) || 0, cr = v * c;
    $("preview").textContent = cr.toLocaleString("en-SG", { maximumFractionDigits: 2 }) + " credits = SGD " +
      (cr * (window.SGD_PER_CREDIT || 0.013)).toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " a month";
  }
  async function post(body, outEl, btn, render) {
    var url = $("url").value.trim() || localStorage.getItem(KEY) || "";
    if (!validUrl(url)) { outEl.className = "result err"; outEl.textContent = "Open Lab configuration and paste your workflow's HTTP POST URL first."; return; }
    btn.disabled = true; outEl.className = "result muted"; outEl.textContent = "Sending... (a review by the agent takes 10-40 seconds)";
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
  function saveCost() {
    var body = { kind: "cost", item: $("costItem").value, monthlyVolume: Number(parseFloat($("vol").value) || 0),
      creditsPerUnit: Number(parseFloat($("cpu").value) || 0), notes: $("costNotes").value, entry: "" };
    post(body, $("costOut"), $("saveCost"), function (j) {
      return "Saved: " + (j.item || body.item) + "\nMonthly credits: " + j.monthlyCredits + "\nMonthly SGD: " + j.monthlySGD;
    });
  }
  function saveReco() {
    var body = { kind: "recommendation", item: $("recoItem").value, entry: $("entry").value.trim(), notes: "", monthlyVolume: 0, creditsPerUnit: 0 };
    if (!body.entry) { $("recoOut").className = "result err"; $("recoOut").textContent = "Write your entry first."; return; }
    post(body, $("recoOut"), $("saveReco"), function (j) {
      var miss = (j.missing || []).length ? "\nMissing: " + j.missing.join("; ") : "";
      return "Saved to your workbook. Reviewer verdict: " + (j.verdict || "?") + "\n" + (j.reason || "") + miss;
    });
  }
  window.loadDemo = function (d) {
    if (d === "COST") {
      var it = (window.COST_ITEMS || []).find(function (x) { return /Lab\s*13/.test(x); });
      if (it) { $("costItem").value = it; } costDefaults();
    } else if (d === "RECO_VAGUE") {
      var v = (window.RECO_ITEMS || []).find(function (x) { return x.indexOf("Cost and capacity control") === 0; });
      if (v) { $("recoItem").value = v; } $("entry").value = "We will monitor usage closely and keep costs reasonable."; $("test").textContent = testFor(v);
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
  $("saveReco").addEventListener("click", saveReco);
})();
