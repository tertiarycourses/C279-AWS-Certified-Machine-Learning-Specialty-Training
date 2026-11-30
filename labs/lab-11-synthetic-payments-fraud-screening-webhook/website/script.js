/* Quillmere fraud screening console (Lab 11, training site)

   POSTs one payment request at a time as JSON to the Copilot Studio workflow "Lab 11 - Quillmere Fraud Screening"
   (trigger: When a HTTP request is received). Four If/Else nodes test the PV-2026-03 red flags; the workflow logs
   the verdict in the Excel table FraudScreening and answers with plain text: "CLEAR" or "FLAGGED - <reasons>".
   amountSGD and sameDayTotalSGD are sent as NUMBERS (the schema must say number); payeeAccountChanged is the TEXT
   "Yes" / "No". The June queue (payments.js) is the 240 synthetic requests from labs/_data, with the same-day total
   the payments system would report.
*/
const STORAGE_KEY = "quillmere.lab11.webhookUrl";
const QUEUE_KEY = "quillmere.lab11.queue";
const BATCH = 20;

const form = document.getElementById("payForm");
const submitBtn = document.getElementById("submitBtn");
const errorBox = document.getElementById("formError");
const webhookInput = document.getElementById("webhookUrl");
const webhookStatus = document.getElementById("webhookStatus");
const demoSelect = document.getElementById("demoCase");
const rows = window.JUNE_REQUESTS || [];

webhookInput.value = localStorage.getItem(STORAGE_KEY) || "";
renderStatus();
webhookInput.addEventListener("input", () => {
  const url = webhookInput.value.trim();
  if (url) localStorage.setItem(STORAGE_KEY, url); else localStorage.removeItem(STORAGE_KEY);
  renderStatus();
});
function renderStatus() {
  const url = webhookInput.value.trim();
  let msg = "HTTP POST URL detected. The workflow must be PUBLISHED, not just saved.", ok = true;
  if (!url) { msg = "No HTTP POST URL yet: paste it from your workflow's trigger."; ok = false; }
  else if (!/^https:\/\//i.test(url)) { msg = "The URL must start with https://"; ok = false; }
  else if (!url.includes("/paths/invoke")) { msg = "This does not look like an HTTP trigger URL (no /paths/invoke)."; ok = false; }
  else if (!url.includes("sig=")) { msg = "The URL has no sig= signature: copy the whole URL."; ok = false; }
  webhookStatus.textContent = msg;
  webhookStatus.className = "config-status " + (ok ? "is-ok" : "is-warn");
}

const money = (n) => Number(n).toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
document.getElementById("factCount").textContent = rows.length;
document.getElementById("factTotal").textContent = "SGD " + (rows.reduce((s, r) => s + r.amountSGD, 0) / 1e6).toFixed(2) + "m";

function payloadFrom(r) {
  return {
    requestId: r.requestId, requestDate: r.requestDate, clientId: r.clientId, clientName: r.clientName || "",
    type: r.type, amountSGD: Number(r.amountSGD), payeeAccountChanged: r.payeeAccountChanged === "Yes" ? "Yes" : "No",
    channel: r.channel, sameDayTotalSGD: Number(r.sameDayTotalSGD), submittedAt: new Date().toISOString(),
  };
}
function formPayload() { return payloadFrom(Object.fromEntries(new FormData(form).entries())); }

document.getElementById("copySampleBtn").addEventListener("click", async () => {
  const text = JSON.stringify(window.SAMPLE_PAYLOAD || formPayload(), null, 2);
  const status = document.getElementById("copyStatus");
  try { await navigator.clipboard.writeText(text); status.textContent = "Copied. Paste it into 'Use sample payload to generate schema'."; }
  catch (e) { window.prompt("Copy this sample payload:", text); }
});

Object.entries(window.DEMO_CASES || {}).forEach(([key, c]) => {
  const o = document.createElement("option");
  o.value = key; o.textContent = c.label; demoSelect.appendChild(o);
});
function fill(r) {
  form.reset(); clearInvalid();
  ["requestId", "requestDate", "clientId", "clientName", "type", "channel", "amountSGD", "payeeAccountChanged", "sameDayTotalSGD"]
    .forEach((k) => { if (form.elements[k] && r[k] !== undefined) form.elements[k].value = r[k]; });
  document.getElementById("verdict").hidden = true;
}
demoSelect.addEventListener("change", () => { const c = (window.DEMO_CASES || {})[demoSelect.value]; if (c) fill(c); else form.reset(); });

function clearInvalid() { form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid")); errorBox.hidden = true; }
function validate() {
  clearInvalid();
  const bad = [...form.elements].filter((el) => el.required && !String(el.value).trim());
  bad.forEach((el) => el.classList.add("invalid"));
  if (bad.length) { errorBox.textContent = `Please complete ${bad.length} highlighted field${bad.length > 1 ? "s" : ""}.`; errorBox.hidden = false; }
  return bad.length === 0;
}

async function post(payload) {
  const url = webhookInput.value.trim();
  if (!url) throw new Error("Paste your HTTP POST URL in the Lab configuration panel first.");
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  const text = await r.text();
  if (!r.ok) throw new Error(`The screening service returned HTTP ${r.status}. ${text.slice(0, 300)}`);
  let body = text.trim();
  try { const d = JSON.parse(text); if (typeof d === "string") body = d; } catch (_) { /* plain text */ }
  body = body.replace(/^"|"$/g, "");
  return { flagged: /^FLAGGED/i.test(body), text: body, raw: text };
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validate()) return;
  setBusy(submitBtn, true, "Screening…");
  try { const v = await post(formPayload()); showVerdict(v); }
  catch (err) { errorBox.textContent = `Not screened. ${err.message} (Lab: check the URL, that the workflow is PUBLISHED, and its Activity tab.)`; errorBox.hidden = false; }
  finally { setBusy(submitBtn, false, "Screen this request"); }
});

function showVerdict(v) {
  const box = document.getElementById("verdict");
  box.className = "card result " + (v.flagged ? "is-rejected" : "is-approved");
  document.getElementById("verdictIcon").textContent = v.flagged ? "!" : "✓";
  document.getElementById("verdictTitle").textContent = v.flagged ? "FLAGGED: hold for the fraud desk" : "CLEAR: no red flag";
  document.getElementById("verdictReasons").textContent = v.flagged ? v.text.replace(/^FLAGGED\s*-?\s*/i, "Rules hit: ") : "None of RF1-RF4 applies.";
  document.getElementById("verdictRaw").textContent = v.raw || "(empty body)";
  box.hidden = false;
}

function setBusy(btn, on, label) {
  btn.disabled = on; btn.querySelector(".spinner").hidden = !on; btn.querySelector(".btn-label").textContent = label;
}

/* ---------------- June queue */
let state = JSON.parse(localStorage.getItem(QUEUE_KEY) || "{}");   // requestId -> "CLEAR" | "FLAGGED: ..." | "ERROR"
const body = document.getElementById("queueBody");
function pill(v) {
  if (!v) return '<span class="pill wait">not sent</span>';
  if (v.startsWith("FLAGGED")) return `<span class="pill flagged" title="${v}">FLAGGED</span>`;
  if (v.startsWith("CLEAR")) return '<span class="pill clear">CLEAR</span>';
  return `<span class="pill wait" title="${v}">error</span>`;
}
function renderQueue() {
  body.innerHTML = rows.map((r) => `<tr data-id="${r.requestId}"><td>${r.requestId}</td><td>${r.requestDate}</td><td>${r.clientId}</td>` +
    `<td>${r.type}</td><td>${r.channel}</td><td class="num">${money(r.amountSGD)}</td><td>${r.payeeAccountChanged}</td>` +
    `<td class="num">${money(r.sameDayTotalSGD)}</td><td>${pill(state[r.requestId])}</td></tr>`).join("");
  const vals = Object.values(state);
  document.getElementById("cSent").textContent = vals.filter((v) => !v.startsWith("ERROR")).length;
  document.getElementById("cFlag").textContent = vals.filter((v) => v.startsWith("FLAGGED")).length;
  document.getElementById("cClear").textContent = vals.filter((v) => v.startsWith("CLEAR")).length;
  document.getElementById("cErr").textContent = vals.filter((v) => v.startsWith("ERROR")).length;
}
body.addEventListener("click", (e) => {
  const tr = e.target.closest("tr"); if (!tr) return;
  const r = rows.find((x) => x.requestId === tr.dataset.id); if (r) { fill(r); form.scrollIntoView({ behavior: "smooth" }); }
});
document.getElementById("batchBtn").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  const next = rows.filter((r) => !state[r.requestId] || state[r.requestId].startsWith("ERROR")).slice(0, BATCH);
  if (!next.length) { alert("All 240 requests are screened. Count FLAGGED and CLEAR in the FraudScreening table."); return; }
  setBusy(btn, true, `Sending ${next.length}…`);
  for (const r of next) {
    try { const v = await post(payloadFrom(r)); state[r.requestId] = v.flagged ? v.text : "CLEAR"; }
    catch (err) { state[r.requestId] = "ERROR " + err.message; }
    localStorage.setItem(QUEUE_KEY, JSON.stringify(state)); renderQueue();
  }
  setBusy(btn, false, "Send next 20");
});
document.getElementById("resetBtn").addEventListener("click", () => {
  if (!confirm("Clear the console's record of what was sent? (The Excel rows stay.)")) return;
  state = {}; localStorage.removeItem(QUEUE_KEY); renderQueue();
});
renderQueue();
