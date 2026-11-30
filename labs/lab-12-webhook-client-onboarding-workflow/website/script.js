/* Quillmere Financial Planners - client onboarding website (Lab 12, training site)

   The page POSTs the application as JSON to your Copilot Studio workflow's HTTP trigger
   ("When a HTTP request is received"). Paste the HTTP POST URL into the Lab configuration panel:
   it is kept in this browser's localStorage, so you never edit this file.
   The workflow must be PUBLISHED: the URL serves the published version only.
   v9.0: the page makes the application reference (APP-yyyyMMddHHmmss) and the submission time itself, so the
   workflow needs no formula for them; "Copy sample payload" copies the JSON the trigger's schema is generated from.
*/
const STORAGE_KEY = "quillmere.lab12.webhookUrl";

const DECISIONS = {
  APPROVED:  { cls: "is-approved",  icon: "✓", title: "Application approved" },
  REJECTED:  { cls: "is-rejected",  icon: "✕", title: "Application not approved" },
  DUPLICATE: { cls: "is-duplicate", icon: "!", title: "You are already a Quillmere client" },
  REVIEW:    { cls: "is-review",    icon: "…", title: "Referred to our compliance team" }
};

const form = document.getElementById("onboardingForm");
const submitBtn = document.getElementById("submitBtn");
const spinner = submitBtn.querySelector(".spinner");
const btnLabel = submitBtn.querySelector(".btn-label");
const errorBox = document.getElementById("formError");
const result = document.getElementById("result");
const webhookInput = document.getElementById("webhookUrl");
const webhookStatus = document.getElementById("webhookStatus");
const demoSelect = document.getElementById("demoCase");

/* ---------------------------------------------------------------- lab configuration */
webhookInput.value = localStorage.getItem(STORAGE_KEY) || "";
renderStatus();
webhookInput.addEventListener("input", () => {
  const url = webhookInput.value.trim();
  if (url) localStorage.setItem(STORAGE_KEY, url); else localStorage.removeItem(STORAGE_KEY);
  renderStatus();
});

function renderStatus() {
  const url = webhookInput.value.trim();
  let msg = "HTTP POST URL detected. Remember: the workflow must be PUBLISHED, not just saved.", ok = true;
  if (!url) { msg = "No HTTP POST URL yet: paste it from your workflow's trigger."; ok = false; }
  else if (!/^https:\/\//i.test(url)) { msg = "The URL must start with https://"; ok = false; }
  else if (!url.includes("/paths/invoke")) { msg = "This does not look like an HTTP trigger URL (no /paths/invoke)."; ok = false; }
  else if (!url.includes("sig=")) { msg = "The URL has no sig= signature: copy the whole URL."; ok = false; }
  webhookStatus.textContent = msg;
  webhookStatus.className = "config-status " + (ok ? "is-ok" : "is-warn");
}

/* ---------------------------------------------------------------- reference, timestamp, sample payload */
const pad = (n) => String(n).padStart(2, "0");
function appReference(d = new Date()) {
  return "APP-" + d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
         pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds());
}
function buildPayload() {
  const payload = Object.fromEntries(new FormData(form).entries());
  // The HTTP trigger validates its JSON schema strictly: amounts must arrive as numbers, or the run is refused with
  // TriggerInputSchemaMismatch. HTML forms only ever produce strings, so cast the three amounts here.
  // Yes/No answers stay the TEXT "Yes" / "No" on purpose: the workflow's condition nodes compare them with a typed Yes.
  ["annualIncome", "netPersonalAssets", "initialInvestment"].forEach((k) => { payload[k] = Number(payload[k] || 0); });
  const now = new Date();
  return Object.assign({ applicationId: appReference(now), submittedAt: now.toISOString() }, payload);
}
document.getElementById("copySampleBtn").addEventListener("click", async () => {
  const sample = window.SAMPLE_PAYLOAD || buildPayload();
  const text = JSON.stringify(sample, null, 2);
  const status = document.getElementById("copyStatus");
  try { await navigator.clipboard.writeText(text); status.textContent = "Copied. Paste it into 'Use sample payload to generate schema'."; }
  catch (e) { window.prompt("Copy this sample payload:", text); }
});

/* ---------------------------------------------------------------- trainer demo data */
Object.entries(window.DEMO_CASES || {}).forEach(([key, c]) => {
  const o = document.createElement("option");
  o.value = key; o.textContent = c.label; demoSelect.appendChild(o);
});
demoSelect.addEventListener("change", () => {
  const c = (window.DEMO_CASES || {})[demoSelect.value];
  form.reset(); clearInvalid();
  if (!c) return;
  Object.entries(c).forEach(([name, value]) => {
    const el = form.elements[name];
    if (el && name !== "email") el.value = value;
  });
  document.getElementById("declaration").checked = true;
  form.elements.email.value = "";            // never pre-fill an address: the workflow sends real email
  form.elements.email.focus();
});

/* ---------------------------------------------------------------- validation */
function clearInvalid() {
  form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
  errorBox.hidden = true;
}
function validate() {
  clearInvalid();
  const bad = [];
  for (const el of form.elements) {
    if (!el.required) continue;
    const empty = el.type === "checkbox" ? !el.checked : !String(el.value).trim();
    if (empty || (el.type === "email" && !el.checkValidity())) { el.classList.add("invalid"); bad.push(el); }
  }
  if (bad.length) {
    errorBox.textContent = `Please complete ${bad.length} highlighted field${bad.length > 1 ? "s" : ""}.`;
    errorBox.hidden = false;
    bad[0].scrollIntoView({ behavior: "smooth", block: "center" });
  }
  return bad.length === 0;
}

/* ---------------------------------------------------------------- submit */
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validate()) return;
  const url = webhookInput.value.trim();
  if (!url) {
    webhookInput.classList.add("invalid");
    errorBox.textContent = "Paste your HTTP POST URL in the Lab configuration panel first.";
    errorBox.hidden = false;
    return;
  }
  const payload = buildPayload();

  setLoading(true);
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const text = await r.text();
    if (!r.ok) throw new Error(`The onboarding service returned HTTP ${r.status}. ${text.slice(0, 300)}`);
    let d = text ? JSON.parse(text) : {};
    if (typeof d === "string") d = JSON.parse(d);
    if (Array.isArray(d)) d = d[0];
    show(d, text);
  } catch (err) {
    errorBox.textContent = `We could not submit your application. ${err.message} (Lab: check the URL and that the workflow is PUBLISHED; then open its Activity tab.)`;
    errorBox.hidden = false;
  } finally { setLoading(false); }
});

function setLoading(on) {
  submitBtn.disabled = on; spinner.hidden = !on;
  btnLabel.textContent = on ? "Checking your details…" : "Submit application";
}

function show(d, raw) {
  const key = String(d?.decision || "").toUpperCase();
  const s = DECISIONS[key] || { cls: "", icon: "?", title: "Application received" };
  result.className = "card result " + s.cls;
  document.getElementById("resultIcon").textContent = s.icon;
  document.getElementById("resultTitle").textContent = s.title;
  document.getElementById("resultReason").textContent = d?.reason || "We could not read a decision. Open the workflow's Activity tab to see what happened.";
  document.getElementById("resultRef").textContent = d?.applicationId || "—";
  document.getElementById("resultDecision").textContent = key || "—";
  const rf = d?.riskFlags;
  const flags = Array.isArray(rf) ? rf : (rf ? String(rf).split(/\s*[;|]\s*/).filter(Boolean) : []);
  const ul = document.getElementById("resultFlags");
  ul.innerHTML = flags.map((f) => `<li>${String(f).replace(/[<>&]/g, "")}</li>`).join("");
  ul.hidden = flags.length === 0;
  document.getElementById("flagNote").hidden = flags.length === 0;
  document.getElementById("resultRaw").textContent = raw;
  form.hidden = true; result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("againBtn").addEventListener("click", () => {
  form.reset(); clearInvalid(); demoSelect.value = "";
  result.hidden = true; form.hidden = false;
});
