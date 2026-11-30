# Quillmere fraud screening console (Lab 11 training site)

A static page that posts payment requests, one at a time, as JSON to your Copilot Studio workflow
`Lab 11 - Quillmere Fraud Screening`, and shows the verdict (`CLEAR` or `FLAGGED - <reasons>`).

**Open it**
- Live (GitHub Pages): https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-11-synthetic-payments-fraud-screening-webhook/website/
- Local fallback: double-click `index.html`, or run `python3 -m http.server 8900` in this folder and open http://localhost:8900

**Use it**
1. Publish your workflow, copy the trigger's **HTTP POST URL** and paste it into the **Lab configuration** panel.
2. **Copy sample payload** gives the JSON for *Use sample payload to generate schema*. `amountSGD` and
   `sameDayTotalSGD` must be **number** in the schema; `payeeAccountChanged` is text `Yes` / `No`.
3. Run the UAT cases from **Trainer demo data**, then **Send next 20** until all 240 June requests are screened.

`payments.js` is generated from `labs/_data/quillmere-client-payments.csv` (240 synthetic requests) by
`build/labs/topic3_files.py`; do not edit it by hand. Each run uses Copilot Credits: screen the full queue once.
