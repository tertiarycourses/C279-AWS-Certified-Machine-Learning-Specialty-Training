# Quillmere "Open an account" website (Lab 12)

A static training page that posts a new-client application to your Copilot Studio workflow
`Lab 12 - Client Onboarding` and shows the decision the workflow returns. Quillmere Financial Planners is
fictitious; use synthetic test data only.

## Run it

Double-click `index.html`. The Copilot Studio HTTP trigger answers browser calls from any origin, so the page
works straight from the file. If your browser forgets the URL between reloads on `file://`, serve the folder:

```bash
cd website
python3 -m http.server 8900
```

then open `http://localhost:8900`.

## Connect it to your workflow

1. Publish the workflow (saving is not enough: the URL serves the published version).
2. Click the **When a HTTP request is received** trigger and copy the **HTTP POST URL** (it ends with `sig=…`).
3. Paste it into **Lab configuration → HTTP POST URL**. The status line turns green when the URL is well-formed.
   Green does not mean published: only a run in the workflow's **Activity** tab proves that.

## What the page sends

JSON matching `../data/request-schema.json`. `script.js` casts `annualIncome`, `netPersonalAssets` and
`initialInvestment` to numbers and `aiOptIn`, `pep`, `foreignTaxResident` to booleans, because the trigger rejects
strings where its schema says number or boolean (`TriggerInputSchemaMismatch`).

## What the page expects back

The workflow's **Response** node returns the Agent node's structured output:

```json
{ "applicationId": "APP-20261201093045", "decision": "APPROVED", "reason": "…", "riskFlags": [] }
```

`decision` is one of `APPROVED`, `REJECTED`, `DUPLICATE`, `REVIEW`. The page styles each one. Risk flags are shown
only because this is a lab; a real site would never show a client their own screening flags.

## Trainer demo data

The dropdown holds the twelve test cases of Lab 12 (`demo-cases.js`, generated from the same list as
`../data/test-applications.csv`). Email is always cleared: type your own address.

## Security note

The trigger is set to **Anyone (no authentication)**, so the URL itself is the only key. Do not post it in a chat
or a public repository, and turn the workflow off or delete it after class.
