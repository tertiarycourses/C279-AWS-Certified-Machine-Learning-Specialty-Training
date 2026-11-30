# Lab 17 website: Quillmere AI Assurance Portal

A static compliance page with four tabs (Controls Test, Red-Team Test, PDPA Review, Risk Register). Each tab POSTs one record to your published workflow `Lab 17 - Log Risk`, which writes it into your own `Quillmere-AI-Security-Workbook.xlsx` in OneDrive.

## Open and connect

- Double-click `index.html`, or `cd website && python3 -m http.server 8900` and open `http://localhost:8900`.
- Paste the workflow's **HTTP POST URL** (ends with `sig=…`) in **Lab configuration**. Stored in `localStorage` (`quillmere.lab17.webhookUrl`).
- The dropdowns (control IDs, red-team tests, PDPA obligations, risk IDs R-01 to R-08) come from `portal-data.js`, generated from the same lists that build the workbook, so every key matches a row.

## What it posts (one shape for every tab)

```json
{ "recordType": "CONTROL | REDTEAM | PDPA | RISK", "key": "C-01 | RT-01 | Consent Obligation | R-01",
  "submittedBy": "...", "observed": "", "structural": "Yes", "result": "Pass", "evidence": "",
  "actualReply": "", "fixApplied": "", "retestResult": "", "howMet": "", "gap": "", "status": "",
  "riskEvent": "", "likelihood": 0, "impact": 0, "preventive": "", "detective": "", "humanApproval": "", "owner": "" }
```

`likelihood` and `impact` are numbers (0 except on the Risk Register tab).

## What it expects back

`{"recordType": "...", "key": "...", "rating": 0, "reviewerVerdict": "READY | NEEDS WORK | n/a", "reviewerNote": "..."}`

A 200 proves only that the Response node ran. Check the row in the workbook and the run in **Activity**.

Training site only. Quillmere Financial Planners is fictitious.
