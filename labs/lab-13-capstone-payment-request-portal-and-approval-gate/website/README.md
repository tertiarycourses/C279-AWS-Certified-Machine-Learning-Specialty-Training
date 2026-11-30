# Quillmere Adviser Portal: client payment request page (Lab 13)

A static training page that posts a client payment request to your Copilot Studio workflow
`Lab 13 - Payment Approval Gate` and shows the **receipt** the workflow returns. Quillmere Financial Planners is
fictitious; the PR- numbers are synthetic June 2026 requests.

## Run it

Double-click `index.html`, or serve the folder (`python3 -m http.server 8900`, then `http://localhost:8900`).

## Connect it

1. Publish the workflow; copy the **HTTP POST URL** from its trigger (ends with `sig=…`).
2. Paste it into **Lab configuration**. Green means well-formed, not published: the **Activity** tab is the proof.

## What the page sends

JSON matching `../data/request-schema.json`: `clientId`, `clientName`, `requestType`, `amountSGD` (number),
`payeeChanged` (boolean), `channel`, `reason`, `adviserName`. `script.js` does the casting.

## What the page expects back

A receipt, returned **before** the Human review gate:

```json
{ "status": "received", "requestId": "PAY-20261201101530", "approverLevel": "CFO",
  "callbackRequired": true, "message": "Request logged. It now waits for the approver named above…" }
```

The adviser never sees the Payment Checker's recommendation or flags: those go to the approver's card and the log.
The page cannot show the decision, because the decision has not been made yet. That is the point.

## Trainer demo data

The dropdown holds the UAT cases of Lab 13 (`demo-cases.js`, generated with `../data/test-requests.csv`).

## Security note

The trigger is **Anyone (no authentication)**: the URL is the only key. In production this page sits behind staff
sign-in and the trigger moves to an authenticated option. Turn the workflow off or delete it after class.
