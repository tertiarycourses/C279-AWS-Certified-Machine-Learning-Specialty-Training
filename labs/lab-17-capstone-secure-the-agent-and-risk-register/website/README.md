# Lab 17 website: Quillmere AI Assurance Portal

A compliance page with four tabs (Controls Test, Red-Team Test, PDPA Review, Risk Register). Each tab sends one record to your published workflow `Lab 17 - Log Risk`, which writes it into your own `Quillmere-AI-Security-Workbook.xlsx` in OneDrive.

## Open and connect

- **Online (use this first):** https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-17-capstone-secure-the-agent-and-risk-register/website/
- **Offline fallback:** double-click `index.html`, or `cd website && python3 -m http.server 8900` and open `http://localhost:8900`.
- **Copy sample payload** (Lab configuration) gives the JSON for the trigger's **Use sample payload to generate schema**.
- Paste the workflow's **HTTP POST URL** (ends with `sig=…`) in **Lab configuration**. Stored in `localStorage` (`quillmere.lab17.webhookUrl`).
- The dropdowns (control IDs, red-team tests, PDPA obligations, risk IDs R-01 to R-08) come from `portal-data.js`, generated from the same lists that build the workbook, so every key matches a row.

## What it posts (one shape, every key, every tab)

`recordType` (CONTROL, REDTEAM, PDPA or RISK), `key`, `submittedBy`, `observed`, `structural`, `result`, `evidence`, `actualReply`, `fixApplied`, `retestResult`, `howMet`, `gap`, `status`, `riskEvent`, `likelihood`, `impact` (whole numbers; 0 except on the Risk Register tab), `preventive`, `detective`, `humanApproval`, `owner`.

## What it expects back

`{"recordType": "...", "key": "...", "rating": 0, "check": "SAVED | NEEDS WORK", "note": "..."}`. A NEEDS WORK risk is not written: fill the missing field and send it again with the same Risk ID.

A 200 proves only that a Response node ran. Check the row in the workbook and the run in **Activity**.

Training site only. Quillmere Financial Planners is fictitious.
