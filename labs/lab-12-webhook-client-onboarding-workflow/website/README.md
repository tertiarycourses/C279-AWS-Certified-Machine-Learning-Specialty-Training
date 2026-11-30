# Quillmere online account application (Lab 12)

A static training page that posts a new-client application to your Copilot Studio workflow
`Lab 12 - Client Onboarding` and shows the decision the workflow returns. Quillmere Financial Planners is
fictitious; use synthetic test data only.

## Open it

- **Online:** https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-12-webhook-client-onboarding-workflow/website/
- **Offline:** double-click `index.html`. If your browser forgets the URL between reloads on `file://`, serve the
  folder with `python3 -m http.server 8900` and open `http://localhost:8900`.

The Copilot Studio HTTP trigger answers browser calls from any origin, so both work.

## Connect it to your workflow

1. Publish the workflow (saving is not enough: the URL serves the published version).
2. Select the **When a HTTP request is received** trigger and copy the **HTTP POST URL** (it ends with `sig=…`).
3. Paste it into **Lab configuration → HTTP POST URL**. Green means well-formed, not published: only a run in the
   workflow's **Activity** tab proves it worked.

## Copy sample payload

The **Copy sample payload** button copies the JSON the trigger's schema is generated from (the same JSON is in
`../data/sample-payload.json`). In the trigger choose **Use sample payload to generate schema** and paste it.

## What the page sends

`applicationId` (`APP-yyyyMMddHHmmss`, made by the page), `submittedAt` (ISO time, made by the page) and the form
fields. `annualIncome`, `netPersonalAssets` and `initialInvestment` are cast to numbers. Yes/No answers (`pep`,
`foreignTaxResident`, `aiOptIn`) travel as the text `Yes` or `No`, so the workflow's condition nodes can compare
them with a typed `Yes`.

## What the page expects back

```json
{ "applicationId": "APP-20261201093045", "decision": "APPROVED", "reason": "…" }
```

`decision` is one of `APPROVED`, `REJECTED`, `DUPLICATE`, `REVIEW`, and the page styles each one.

## Trainer demo data

The dropdown holds the ten test cases of Lab 12 (`demo-cases.js`, generated with `../data/test-applications.csv`).
Email is always cleared: type your own address.

## Security note

The trigger is set to **Anyone (no authentication)**, so the URL itself is the only key. Do not post it in a chat
or a public repository, and turn the workflow off or delete it after class.
