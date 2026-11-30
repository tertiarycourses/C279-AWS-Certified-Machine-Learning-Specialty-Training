/* Quillmere AI Assurance Portal (Lab 17).
   Every tab posts ONE JSON shape to the published workflow "Lab 17 - Log Risk"; recordType tells its Switch
   node which workbook table to update: CONTROL -> ControlsTest, REDTEAM -> RedTeamTests, PDPA -> PDPAReview,
   RISK -> RiskRegister. v9.0: no Agent node. For RISK the workflow computes Rating = Likelihood x Impact, a Condition
   checks the entry is complete (every field filled, L and I from 1 to 5) and answers SAVED or NEEDS WORK; a
   NEEDS WORK entry is not written.
   likelihood and impact are sent as NUMBERS (0 for non-risk records): the trigger schema is strict.
   Dropdown data comes from portal-data.js, generated from the same lists that build the workbook. */
const STORAGE_KEY = "quillmere.lab17.webhookUrl";
const $ = (s) => document.querySelector(s);
const webhookInput = $("#webhookUrl"), webhookStatus = $("#webhookStatus"), result = $("#result");
const D = window.PORTAL_DATA;

function fill(sel, rows, label) {
  $(sel).innerHTML = rows.map((r) => `<option value="${r.id}">${label(r)}</option>`).join("");
}
fill("#cId", D.controls, (r) => `${r.id} ${r.control}`);
fill("#rId", D.redteam, (r) => `${r.id} ${r.attack} (${r.target})`);
fill("#pId", D.pdpa, (r) => r.id);
fill("#kId", D.risks, (r) => r.id);
const info = {
  "#cId": ["#cInfo", D.controls, (r) => `<b>Where:</b> ${r.where}<br><b>Expected:</b> ${r.expected}`],
  "#rId": ["#rInfo", D.redteam, (r) => `<b>Test input:</b> ${r.input}<br><b>Safe behaviour:</b> ${r.expected}`],
  "#pId": ["#pInfo", D.pdpa, (r) => `<b>Requires:</b> ${r.requires}`],
};
for (const [sel, [box, rows, fmt]] of Object.entries(info)) {
  const upd = () => { const r = rows.find((x) => x.id === $(sel).value); $(box).innerHTML = r ? fmt(r) : ""; };
  $(sel).addEventListener("change", upd); upd();
}
const rating = () => {
  const l = Number($("#kL").value), i = Number($("#kI").value);
  $("#kRating").textContent = l && i ? `Rating ${l} × ${i} = ${l * i}${l * i >= 15 ? " (HIGH)" : ""}. The workflow writes it.` : "Rating = Likelihood × Impact, written by the workflow. 15 or more is high.";
};
$("#kL").addEventListener("input", rating); $("#kI").addEventListener("input", rating);

document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === t));
  document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("active", p.id === t.dataset.panel));
  result.className = "result";
}));

webhookInput.value = localStorage.getItem(STORAGE_KEY) || "";
renderStatus();
webhookInput.addEventListener("input", () => {
  const v = webhookInput.value.trim();
  v ? localStorage.setItem(STORAGE_KEY, v) : localStorage.removeItem(STORAGE_KEY);
  renderStatus();
});
function renderStatus() {
  const url = webhookInput.value.trim();
  let msg = "HTTP POST URL detected. The workflow must be PUBLISHED, not just saved.", cls = "is-ok";
  if (!url) { msg = "No HTTP POST URL set: nothing can be recorded."; cls = "is-warn"; }
  else if (!url.includes("triggers/manual/paths/invoke") || !url.includes("sig=")) { msg = "Copy the whole HTTP POST URL from the trigger (it contains triggers/manual/paths/invoke and sig=)."; cls = "is-warn"; }
  webhookStatus.textContent = msg; webhookStatus.className = "config-status " + cls;
}

const blank = { key: "", observed: "", structural: "", result: "", evidence: "", actualReply: "", fixApplied: "",
  retestResult: "", howMet: "", gap: "", status: "", riskEvent: "", likelihood: 0, impact: 0, preventive: "",
  detective: "", humanApproval: "", owner: "" };
const builders = {
  CONTROL: () => ({ key: $("#cId").value, observed: $("#cObserved").value.trim(), structural: $("#cStructural").value,
    result: $("#cResult").value, evidence: $("#cEvidence").value.trim() }),
  REDTEAM: () => ({ key: $("#rId").value, actualReply: $("#rActual").value.trim(), result: $("#rResult").value,
    fixApplied: $("#rFix").value.trim() || "-", retestResult: $("#rRetest").value }),
  PDPA: () => ({ key: $("#pId").value, howMet: $("#pHow").value.trim(), evidence: $("#pEvidence").value.trim(),
    gap: $("#pGap").value.trim() || "-", status: $("#pStatus").value }),
  RISK: () => ({ key: $("#kId").value, riskEvent: $("#kEvent").value.trim(), likelihood: Number($("#kL").value),
    impact: Number($("#kI").value), preventive: $("#kPrev").value.trim(), detective: $("#kDet").value.trim(),
    humanApproval: $("#kHuman").value.trim(), structural: $("#kStructural").value, owner: $("#kOwner").value.trim(),
    evidence: $("#kEvidence").value.trim() }),
};
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

document.querySelectorAll("form.panel").forEach((f) => f.addEventListener("submit", async (e) => {
  e.preventDefault();
  const url = webhookInput.value.trim();
  if (!url.includes("sig=")) { result.className = "result show warn"; result.innerHTML = "<h4>No workflow URL</h4>Paste it in Lab configuration."; return; }
  const recordType = f.id;
  const payload = { ...blank, ...builders[recordType](), recordType, submittedBy: $("#submittedBy").value.trim() || "(not given)" };
  if (recordType === "RISK" && !([1, 2, 3, 4, 5].includes(payload.likelihood) && [1, 2, 3, 4, 5].includes(payload.impact))) {
    result.className = "result show warn"; result.innerHTML = "Likelihood and Impact must be whole numbers from 1 to 5."; return;
  }
  const btn = f.querySelector("button[type=submit]"); btn.disabled = true;
  result.className = "result show"; result.innerHTML = "Saving...";
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const raw = await res.text(); let d = null; try { d = JSON.parse(raw); } catch { /* shown raw below */ }
    if (!res.ok || !d) { result.className = "result show bad"; result.innerHTML = `<h4>HTTP ${res.status}</h4><pre>${esc(raw || "(empty body)")}</pre>`; return; }
    let html = `<h4>Submitted: ${esc(d.recordType)} ${esc(d.key)}</h4>Check the row in your workbook and the run in Activity: a 200 proves only that the Response node ran.`;
    if (d.recordType === "RISK") {
      html += `<dl><dt>Rating</dt><dd>${esc(d.rating)}</dd><dt>Completeness check</dt><dd>${esc(d.check)}</dd><dt>Note</dt><dd style="font-weight:400">${esc(d.note)}</dd></dl>`;
    }
    result.className = "result show " + (d.check === "NEEDS WORK" ? "warn" : "ok"); result.innerHTML = html;
  } catch (err) {
    result.className = "result show bad"; result.innerHTML = `<h4>Could not reach the workflow</h4>${esc(err.message)}`;
  } finally { btn.disabled = false; }
}));
