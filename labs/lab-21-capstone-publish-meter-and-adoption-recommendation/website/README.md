# Publish decision page (Lab 21)

A static page for the Lab 21 webhook `Lab 21 - Record Decision`: it writes one Cost Model row or one
Recommendation item at a time into your security workbook.

## Open it
- **Live (GitHub Pages):** https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-21-capstone-publish-meter-and-adoption-recommendation/website/
- **Offline:** double-click `index.html`, or `python3 -m http.server 8900` in this folder and open `http://localhost:8900`.

## Use it
1. **Lab configuration** > **Copy sample payload** for the trigger's **Use sample payload to generate schema**.
2. Paste the HTTP POST URL > **Save URL** (kept in this browser only).
3. **1 · Cost Model row**: pick an Item, keep or replace the planning numbers, **Save Cost Model row**.
4. **2 · Recommendation item**: pick an Item, read its test, write your entry, **Save recommendation**.

## What it posts and expects
```json
POST  { "kind": "cost" | "recommendation", "item": "...", "monthlyVolume": 240, "creditsPerUnit": 1.3,
        "monthlyCredits": 312, "monthlySGD": 4.06, "notes": "...", "entry": "..." }
200   { "status": "SAVED" | "REVISE", "item": "..." }
```
The page computes Monthly credits (volume x credits per unit) and Monthly SGD (x SGD 0.013) before it posts, so the
workflow needs no formulas. Items come from `items.js`, read from your workbook's tables; never retype one.

## Files
`index.html`, `script.js` (hand-written); `style.css`, `items.js` (written by `build/labs/topic5_files.py`).

Training lab - Quillmere Financial Planners is fictitious. No real account, payment or advice.
