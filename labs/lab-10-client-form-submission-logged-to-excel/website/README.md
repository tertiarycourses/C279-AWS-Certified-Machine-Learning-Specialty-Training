# Quillmere "Book a review with your adviser" (Lab 10 training site)

A static page that posts the client's form as JSON to your Copilot Studio workflow `Lab 10 - Quillmere Client Requests`.

**Open it**
- Live (GitHub Pages): https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-10-client-form-submission-logged-to-excel/website/
- Local fallback: double-click `index.html`, or run `python3 -m http.server 8900` in this folder and open http://localhost:8900

**Use it**
1. Publish your workflow, copy the trigger's **HTTP POST URL** and paste it into the **Lab configuration** panel (kept in this browser only).
2. **Copy sample payload** gives the JSON for the trigger's *Use sample payload to generate schema*.
3. Pick a case from **Trainer demo data**, press **Send my request**, and read the reference the workflow returns.

The page makes the reference (`REQ-yyyyMMddHHmmss`) and the time, and sends every field as text. No data leaves your
browser except to the URL you paste. Quillmere Financial Planners is fictitious; use synthetic details only.
