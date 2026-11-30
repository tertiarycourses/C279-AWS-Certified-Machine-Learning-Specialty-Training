// Quill chat widget (Lab 20). Posts each question to the webhook of "Lab 20 - Robo-Adviser RAG".
(function () {
  "use strict";
  var KEY = "quillmere.lab20.url";
  var $ = function (id) { return document.getElementById(id); };
  var session = "QUILL-" + Date.now().toString(36).toUpperCase();
  var history = [];   // [{who, text}] - last 6 turns travel with each question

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
  function add(cls, text) {
    var d = document.createElement("div"); d.className = "msg " + cls; d.textContent = text;
    $("msgs").appendChild(d); $("msgs").scrollTop = $("msgs").scrollHeight; return d;
  }
  function historyText() {
    return history.slice(-6).map(function (h) { return (h.who === "me" ? "Client: " : "Quill: ") + h.text; }).join("\n");
  }

  async function ask(q) {
    var url = $("url").value.trim() || localStorage.getItem(KEY) || "";
    if (!validUrl(url)) { add("sys", "Open Lab configuration on the page and paste your workflow's HTTP POST URL first."); return; }
    add("me", q);
    var wait = add("sys", "Quill is searching the product shelf... (10-30 seconds)");
    var body = { message: q, riskClass: parseInt($("risk").value, 10), history: historyText(), sessionId: session };
    var t0 = Date.now();
    try {
      var res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      var txt = await res.text();
      wait.remove();
      if (!res.ok) { add("sys", "HTTP " + res.status + ": " + txt.slice(0, 300)); return; }
      var j; try { j = JSON.parse(txt); } catch (e) { add("sys", "The workflow answered, but not with JSON: " + txt.slice(0, 200)); return; }
      var reply = j.reply || "(empty reply - check the Response node Body)";
      var m = add("bot", reply);
      var codes = j.productsCited || [];
      if (codes.length) {
        var c = document.createElement("div"); c.className = "chips";
        c.innerHTML = codes.map(function (x) { return "<span>" + String(x).replace(/</g, "&lt;") + "</span>"; }).join("");
        m.appendChild(c);
      }
      if (j.referToAdviser === true) {
        var a = document.createElement("div"); a.className = "adviser";
        a.textContent = "This needs a personal recommendation. Book a licensed Quillmere adviser: we will call you within 1 business day.";
        $("msgs").appendChild(a);
      }
      var s = document.createElement("div"); s.className = "muted"; s.style.fontSize = "11px";
      s.textContent = ((Date.now() - t0) / 1000).toFixed(1) + " s";
      m.appendChild(s);
      history.push({ who: "me", text: q }, { who: "bot", text: reply });
      $("msgs").scrollTop = $("msgs").scrollHeight;
    } catch (e) {
      wait.remove();
      add("sys", e.message === "Failed to fetch" ? "Failed to fetch: check the URL ends with sig=..., the workflow is Published, and your network." : e.message);
    }
  }

  window.loadDemo = function (id) {
    var d = (window.DEMO_QUESTIONS || []).find(function (x) { return x.id === id; });
    if (!d) { return; }
    $("chat").classList.add("open");
    $("risk").value = String(d.risk);
    $("msg").value = d.q;
    $("demo").value = id;
    $("expect").textContent = "Expected: " + d.expect;
  };

  (window.DEMO_QUESTIONS || []).forEach(function (d) {
    var o = document.createElement("option"); o.value = d.id;
    o.textContent = d.id + " · risk " + d.risk + " · " + d.q; $("demo").appendChild(o);
  });
  $("url").value = localStorage.getItem(KEY) || "";
  showUrlStatus();
  $("copySample").addEventListener("click", function () {
    var b = $("copySample"), q = $("msg").value.trim() || "What is the minimum investment for the Global Income Balanced Fund?";
    var txt = JSON.stringify({ message: q, riskClass: parseInt($("risk").value, 10), history: "", sessionId: session }, null, 2);
    var done = function () { var t = b.textContent; b.textContent = "Copied"; setTimeout(function () { b.textContent = t; }, 1500); };
    if (navigator.clipboard) { navigator.clipboard.writeText(txt).then(done, function () { window.prompt("Copy the sample payload:", txt); }); }
    else { window.prompt("Copy the sample payload:", txt); }
  });
  $("saveUrl").addEventListener("click", function () { localStorage.setItem(KEY, $("url").value.trim()); showUrlStatus(); });
  $("url").addEventListener("input", showUrlStatus);
  $("demo").addEventListener("change", function () { window.loadDemo($("demo").value); });
  $("fab").addEventListener("click", function () { $("chat").classList.toggle("open"); });
  $("risk").addEventListener("change", function () { history = []; add("sys", "Risk profile changed: conversation restarted."); });
  $("f").addEventListener("submit", function (e) { e.preventDefault(); var q = $("msg").value.trim(); if (q) { $("msg").value = ""; ask(q); } });
})();
