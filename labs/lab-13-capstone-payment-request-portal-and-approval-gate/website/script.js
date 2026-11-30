/* Quillmere Adviser Portal - client payment request page (Lab 13, training site)

   POSTs the request as JSON to the Copilot Studio workflow "Lab 13 - Payment Approval Gate"
   (trigger: When a HTTP request is received). The workflow answers at once with a RECEIPT, then parks at a
   Human review node until a person approves in Teams. The page never waits for that decision.
   v9.0: the page makes the request reference (PAY-yyyyMMddHHmmss) and the submission time, so the workflow needs no
   formula for them; "Copy sample payload" copies the JSON the trigger's schema is generated from.
*/
const STORAGE_KEY = "quillmere.lab13.webhookUrl";
const LEVELS = { FINANCE_OFFICER: "Finance officer", FINANCE_MANAGER: "Finance Manager (Priya Nair)", CFO: "CFO (Daniel Rahman)" };

const form = document.getElementById("paymentForm");
const submitBtn = document.getElementById("submitBtn");
const spinner = submitBtn.querySelector(".spinner");
const btnLabel = submitBtn.querySelector(".btn-label");
const errorBox = document.getElementById("formError");
const result = document.getElementById("result");
const webhookInput = document.getElementById("webhookUrl");
const webhookStatus = document.getElementById("webhookStatus");
const demoSelect = document.getElementById("demoCase");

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

const pad = (n) => String(n).padStart(2, "0");
function payReference(d = new Date()) {
  return "PAY-" + d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
         pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds());
}
function buildPayload() {
  const payload = Object.fromEntries(new FormData(form).entries());
  payload.amountSGD = Number(payload.amountSGD || 0);    // schema: number
  // payeeChanged stays the TEXT "Yes" / "No": the workflow's condition compares it with a typed Yes.
  const now = new Date();
  return Object.assign({ requestId: payReference(now), submittedAt: now.toISOString() }, payload);
}
document.getElementById("copySampleBtn").addEventListener("click", async () => {
  const text = JSON.stringify(window.SAMPLE_PAYLOAD || buildPayload(), null, 2);
  const status = document.getElementById("copyStatus");
  try { await navigator.clipboard.writeText(text); status.textContent = "Copied. Paste it into 'Use sample payload to generate schema'."; }
  catch (e) { window.prompt("Copy this sample payload:", text); }
});

Object.entries(window.DEMO_CASES || {}).forEach(([key, c]) => {
  const o = document.createElement("option");
  o.value = key; o.textContent = c.label; demoSelect.appendChild(o);
});
demoSelect.addEventListener("change", () => {
  const c = (window.DEMO_CASES || {})[demoSelect.value];
  form.reset(); clearInvalid();
  if (!c) return;
  Object.entries(c).forEach(([name, value]) => { const el = form.elements[name]; if (el) el.value = value; });
});

function clearInvalid() { form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid")); errorBox.hidden = true; }
function validate() {
  clearInvalid();
  const bad = [...form.elements].filter((el) => el.required && !String(el.value).trim());
  bad.forEach((el) => el.classList.add("invalid"));
  if (bad.length) { errorBox.textContent = `Please complete ${bad.length} highlighted field${bad.length > 1 ? "s" : ""}.`; errorBox.hidden = false; }
  return bad.length === 0;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validate()) return;
  const url = webhookInput.value.trim();
  if (!url) { webhookInput.classList.add("invalid"); errorBox.textContent = "Paste your HTTP POST URL in the Lab configuration panel first."; errorBox.hidden = false; return; }
  const payload = buildPayload();
  setLoading(true);
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const text = await r.text();
    if (!r.ok) throw new Error(`The payment service returned HTTP ${r.status}. ${text.slice(0, 300)}`);
    let d = text ? JSON.parse(text) : {};
    if (typeof d === "string") d = JSON.parse(d);
    show(d, text);
  } catch (err) {
    errorBox.textContent = `The request was not submitted. ${err.message} (Lab: check the URL, that the workflow is PUBLISHED, and its Activity tab.)`;
    errorBox.hidden = false;
  } finally { setLoading(false); }
});

function setLoading(on) { submitBtn.disabled = on; spinner.hidden = !on; btnLabel.textContent = on ? "Logging your request…" : "Submit for approval"; }

function show(d, raw) {
  document.getElementById("resultMessage").textContent = d?.message || "Request received. Open the workflow's Activity tab to follow it.";
  document.getElementById("resultRef").textContent = d?.requestId || "—";
  document.getElementById("resultApprover").textContent = LEVELS[d?.approverLevel] || d?.approverLevel || "—";
  const cbRaw = d?.callbackRequired;
  const cb = typeof cbRaw === "string" ? ["yes", "true"].includes(cbRaw.toLowerCase()) : cbRaw;
  document.getElementById("resultCallback").textContent = cb === true ? "Yes — to the client's number on file, before release" : cb === false ? "No" : "—";
  document.getElementById("resultRaw").textContent = raw;
  form.hidden = true; result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("againBtn").addEventListener("click", () => {
  form.reset(); clearInvalid(); demoSelect.value = ""; result.hidden = true; form.hidden = false;
});
