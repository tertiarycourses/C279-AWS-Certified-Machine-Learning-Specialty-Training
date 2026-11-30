/* Quillmere "Book a review with your adviser" page (Lab 10, training site)

   POSTs the form as JSON to the Copilot Studio workflow "Lab 10 - Quillmere Client Requests"
   (trigger: When a HTTP request is received). The workflow adds a row to the Excel table ClientRequests,
   answers this page with the reference (Response body = the reference token), then emails an acknowledgement.
   The page makes the reference (REQ-yyyyMMddHHmmss) and the submission time, so the workflow needs no formula.
   Every field is sent as TEXT, so the schema generated from the sample payload has no number/boolean traps.
*/
const STORAGE_KEY = "quillmere.lab10.webhookUrl";

const form = document.getElementById("requestForm");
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
function reqReference(d = new Date()) {
  return "REQ-" + d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) +
         pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds());
}
function buildPayload() {
  const data = Object.fromEntries(new FormData(form).entries());
  const now = new Date();
  return {
    reference: reqReference(now), submittedAt: now.toISOString(),
    clientName: (data.clientName || "").trim(), clientId: (data.clientId || "").trim().toUpperCase(),
    email: (data.email || "").trim(), mobile: (data.mobile || "").trim(), requestType: data.requestType || "",
    preferredDate: data.preferredDate || "", preferredTime: data.preferredTime || "", meetingType: data.meetingType || "",
    message: (data.message || "").trim(), consent: document.getElementById("consent").checked ? "Yes" : "No",
  };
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
  Object.entries(c).forEach(([name, value]) => {
    if (name === "consent") { document.getElementById("consent").checked = value === "Yes"; return; }
    const el = form.elements[name]; if (el) el.value = value;
  });
});

function clearInvalid() { form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid")); errorBox.hidden = true; }
function validate() {
  clearInvalid();
  const bad = [...form.elements].filter((el) => el.required && (el.type === "checkbox" ? !el.checked : !String(el.value).trim()));
  const email = form.elements.email;
  if (email.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim()) && !bad.includes(email)) bad.push(email);
  bad.forEach((el) => el.classList.add("invalid"));
  if (bad.length) { errorBox.textContent = `Please complete ${bad.length} highlighted field${bad.length > 1 ? "s" : ""}. Nothing was sent.`; errorBox.hidden = false; }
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
    if (!r.ok) throw new Error(`The booking service returned HTTP ${r.status}. ${text.slice(0, 300)}`);
    let ref = text.trim();
    try { const d = JSON.parse(text); ref = typeof d === "string" ? d : (d.reference || d.Reference || ref); } catch (_) { /* plain text body */ }
    show(ref.replace(/^"|"$/g, "") || payload.reference, payload.email, text);
  } catch (err) {
    errorBox.textContent = `Your request was not sent. ${err.message} (Lab: check the URL, that the workflow is PUBLISHED, and its Activity tab.)`;
    errorBox.hidden = false;
  } finally { setLoading(false); }
});

function setLoading(on) { submitBtn.disabled = on; spinner.hidden = !on; btnLabel.textContent = on ? "Logging your request…" : "Send my request"; }

function show(ref, email, raw) {
  document.getElementById("resultRef").textContent = ref;
  document.getElementById("resultEmail").textContent = email;
  document.getElementById("resultRaw").textContent = raw || "(empty body)";
  form.hidden = true; result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("againBtn").addEventListener("click", () => {
  form.reset(); clearInvalid(); demoSelect.value = ""; result.hidden = true; form.hidden = false;
});
