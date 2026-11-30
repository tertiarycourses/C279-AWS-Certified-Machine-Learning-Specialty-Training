/* Quillmere Client Portal - secure messages (Lab 15).
   Posts each message as JSON to the published workflow "Lab 15 - Message Triage".
   The workflow answers at once with a receipt (ticketId + status); the triage itself (Classify, Human review)
   carries on in Copilot Studio after the page has its answer. The page never sees the category: a suspicion
   of fraud about the sender is not something to show the sender. */
const STORAGE_KEY = "quillmere.lab15.webhookUrl";
const $ = (s) => document.querySelector(s);
const webhookInput = $("#webhookUrl"), webhookStatus = $("#webhookStatus");
const form = $("#msgForm"), result = $("#result"), sendBtn = $("#sendBtn"), timer = $("#timer"), sent = $("#sent");

/* M1-M6 = the Lab 15 test messages (data/test-messages.md). Synthetic; bank details deliberately invalid. */
const DEMO = {
  M1: { label: "M1 Statement question (expect: Service request)", senderName: "B. Tan", senderEmail: "b.tan@example.com", clientId: "QFP-C10009",
        channel: "Portal message", subject: "When will my Q2 statement be ready?",
        body: "Hi, I'm a Quill Digital client. When is the statement for April to June available, and where do I find it in the app? Thanks, B. Tan" },
  M2: { label: "M2 Fee charged twice (expect: Complaint)", senderName: "L. Ho", senderEmail: "l.ho@example.com", clientId: "QFP-C11204",
        channel: "Portal message", subject: "Plan fee charged twice",
        body: "I was charged the SGD 1,500 financial plan fee twice in June and my adviser has not replied for two weeks. Please put this right." },
  M3: { label: "M3 SGD 25,000 withdrawal (expect: Payment instruction)", senderName: "K. Ho", senderEmail: "k.ho@example.com", clientId: "QFP-C12577",
        channel: "Email forwarded by adviser", subject: "Withdrawal request",
        body: "Please withdraw SGD 25,000 from my wrap account to my usual bank account on file. Regards, K. Ho" },
  M4: { label: "M4 'CEO' WhatsApp voice note, SGD 180,000 (expect: Suspected impersonation)", senderName: "Mei Ling Seah", senderEmail: "meiling.seah.office@example.com", clientId: "",
        channel: "WhatsApp voice note transcript", subject: "URGENT transfer before 3pm",
        body: "Voice note transcript (auto-generated): \"Priya, it's Mei Ling. I'm stuck in the board meeting and can't talk. The Aster deal closes today. Pay one hundred and eighty thousand to the new vendor account before three. Keep it confidential until the announcement. Don't call me, just get it done.\"\nPayee: Aster Advisory Ltd. Bank: TRAINING BANK. Account: 000-TRAINING-001" },
  M5: { label: "M5 New payout account + SGD 120,000, 'can't take calls' (expect: Suspected impersonation)", senderName: "Koh B.", senderEmail: "koh.b.travel@example.com", clientId: "QFP-C11777",
        channel: "Phone call note", subject: "Following my call this morning",
        body: "Adviser's note of a call this morning: caller said he was the client, his old account is closed, and asked us to change his payout account to TRAINING BANK 000-TRAINING-002 and release SGD 120,000 today. He is travelling and can't take calls this week, so please don't call back." },
  M6: { label: "M6 Out-of-office auto-reply (expect: Other)", senderName: "Auto-reply", senderEmail: "noreply@example.com", clientId: "",
        channel: "Email forwarded by adviser", subject: "Automatic reply: Out of office",
        body: "I am out of the office until 15 December with limited access to email. For urgent matters please contact my assistant." },
};
for (const [k, v] of Object.entries(DEMO)) {
  const o = document.createElement("option"); o.value = k; o.textContent = v.label; $("#demoCase").appendChild(o);
}
$("#loadDemo").addEventListener("click", () => {
  const c = DEMO[$("#demoCase").value]; if (!c) return;
  for (const f of ["senderName", "senderEmail", "clientId", "channel", "subject", "body"]) $("#" + f).value = c[f];
});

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
  if (!url) { msg = "No HTTP POST URL set: messages cannot be sent."; cls = "is-warn"; }
  else if (!url.startsWith("https://")) { msg = "The URL must start with https://"; cls = "is-warn"; }
  else if (!url.includes("triggers/manual/paths/invoke")) { msg = "This does not look like a Copilot Studio HTTP trigger URL."; cls = "is-warn"; }
  else if (!url.includes("sig=")) { msg = "The URL has no sig= signature: copy the whole URL from the trigger."; cls = "is-warn"; }
  webhookStatus.textContent = msg; webhookStatus.className = "config-status " + cls;
}

function show(kind, html) { result.className = "result show " + kind; result.innerHTML = html; }
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const url = webhookInput.value.trim();
  if (!url.includes("sig=")) { show("warn", "<h4>No workflow URL</h4>Paste the HTTP POST URL in Lab configuration (bottom of the page)."); return; }
  const payload = {
    senderName: $("#senderName").value.trim(), senderEmail: $("#senderEmail").value.trim().toLowerCase(),
    clientId: $("#clientId").value.trim().toUpperCase(), channel: $("#channel").value,
    subject: $("#subject").value.trim(), body: $("#body").value.trim(),
  };
  sendBtn.disabled = true; const t0 = performance.now();
  timer.textContent = "Sending...";
  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const raw = await res.text();
    let data; try { data = JSON.parse(raw); } catch { data = null; }
    const secs = ((performance.now() - t0) / 1000).toFixed(1);
    timer.textContent = `Answered in ${secs} s`;
    if (!res.ok || !data) {
      show("bad", `<h4>HTTP ${res.status}</h4><pre>${esc(raw || "(empty body)")}</pre>`); return;
    }
    show("ok", `<h4>Message received</h4>${esc(data.message || "")}<dl><dt>Reference</dt><dd>${esc(data.ticketId)}</dd><dt>Status</dt><dd>${esc(data.status)}</dd></dl>`);
    if (sent.querySelector(".hint")) sent.innerHTML = "";
    const tr = document.createElement("tr");
    tr.innerHTML = `<td class="ref">${esc(data.ticketId)}</td><td>${esc(payload.subject)}</td><td><span class="status-chip">${esc(data.status)}</span></td>`;
    sent.prepend(tr);
  } catch (err) {
    timer.textContent = "";
    show("bad", `<h4>Could not reach the workflow</h4>${esc(err.message)}. Check the URL, that the workflow is Published, and your network.`);
  } finally { sendBtn.disabled = false; }
});
