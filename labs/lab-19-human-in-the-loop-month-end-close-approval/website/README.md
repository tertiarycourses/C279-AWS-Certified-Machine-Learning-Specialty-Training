# Quillmere Close Portal (Lab 19)

A static page for the two Lab 19 webhooks: **Start the close** posts to `Lab 19 - Start Month-End Close`;
**Submit for CFO sign-off** posts to `Lab 19 - CFO Sign-Off`.

## Open it
- **Live (GitHub Pages):** https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-19-human-in-the-loop-month-end-close-approval/website/
- **Offline:** double-click `index.html`, or `python3 -m http.server 8900` in this folder and open `http://localhost:8900`.

## Use it
1. **Lab configuration**: type your training account, then **Copy sample payload: Start** / **Sign-off** for each
   trigger's **Use sample payload to generate schema**.
2. Paste both HTTP POST URLs and **Save settings** (kept in this browser only, `localStorage`).
3. **Start the close**, then check Planner. Load a **Trainer demo data** case and **Submit for CFO sign-off**.

## What it posts and expects
```json
Start    { "action": "start", "closePeriod": "June 2026", "assignTo": "you@...", "preparedBy": "you@...", "submittedAt": "2026-..." }
Sign-off { "closePeriod": "June 2026", "preparedBy": "you@...", "submittedAt": "...", "netProfitActual": 1381767.31,
           "netProfitBudget": 1771689.64, "ledgerNetProfit": 1381767.31, "varianceSummary": "...", "commentary": "..." }
200      { "status": "STARTED" | "BLOCKED" | "SENT_TO_CFO", "reason": "..." }
```
Amounts are numbers (cast in `script.js`), or the trigger fails with `TriggerInputSchemaMismatch`.

## Files
`index.html`, `script.js` (hand-written); `style.css`, `close-data.js` (written by `build/labs/topic5_files.py`).

Training lab - Quillmere Financial Planners is fictitious. No real account, payment or advice.
