# Lab 12: Webhook Client Onboarding: a Website Posts, an Agent Decides

**Topic 3 · Practical Applications and Case Studies · 45 minutes · Day 3 · v8.0 · 30 November 2026**

Today a Quillmere client service officer keys every paper application into a spreadsheet, the same client ends up with two records under two spellings, and eligibility rules in a binder get applied three different ways. In 45 minutes you replace that: the "Open a Quillmere account" website posts each application to a Copilot Studio workflow, which checks the client register, has an Agent node apply six ordered onboarding rules, answers the page in under 20 seconds and writes an audit row. The CFO cares because every decision is logged, consistent and explainable to MAS.

**Learning outcome:** LO3: Review and adopt new GAI technologies by reviewing use cases in finance operations.     **Maps to:** A3
**You will produce:** the published workflow `Lab 12 - Client Onboarding` (seven nodes, HTTP trigger), at least six decisions returned to the website, six new rows in `Lab 12 - Quillmere Onboarding Log` and six decision letters in the trainer's inbox.

## Before you start
- Sign in at **copilotstudio.microsoft.com** with your tenant account `trainingN@tertiaryinfotech.onmicrosoft.com` (password: trainer will provide). From today until the end of the course you work only in Copilot Studio: no Copilot in Word, Excel or Outlook.
- **Environment:** in the environment picker select **TGS-2026065050-Generative AI for Finance and Fintech** (the display name keeps the course's earlier title). Never build in the Default environment. It must have Copilot Credits: the Agent node spends them on every run.
- Your trainer has created two SharePoint lists on the course site **Tertiary Infotech - WSQ Courses** (`https://tertiaryinfotech.sharepoint.com/sites/WSQCourses`): `Lab 12 - Quillmere Clients` and `Lab 12 - Quillmere Onboarding Log` (spec in `TRAINER-SETUP.md`).
- From this lab's folder: `website/` (the Quillmere account-opening page), `data/request-schema.json`, `data/compose-inputs.txt`, `data/agent-node-instructions.txt`, `data/structured-output-schema.json`, `data/test-applications.csv`. Every value you paste is also in `COPY-PROMPTS.txt`.
- Ask the trainer for the address that receives decision letters in class.

## Key ideas
- **A webhook is a door a system knocks on.** The trigger *When a HTTP request is received* gives your workflow a URL; any web page, app or core system can POST JSON to it and start a run. No person clicks "Run".
- **The boundary of agency.** The Agent node decides *what to do* (which rule fires, the reason, the flags). The workflow does *what must always happen* (normalise the NRIC, look up the register, compute the age, log, reply). Facts reach the model already computed; it never queries or does date arithmetic.
- **Structured output with an enum** turns the model's answer into fields a workflow can trust: `decision` can only be APPROVED, REJECTED, DUPLICATE or REVIEW.
- **Four decisions, not two.** A politically exposed person is not a rejection; `REVIEW` sends the case to a person.
- **Answer the page first, then do the paperwork.** The Response sits before the log and the email, so a slow mail server never leaves the applicant staring at a spinner.

## Workflow at a glance

| # | Node (rename exactly) | Type | Job |
|---|---|---|---|
| 1 | When a HTTP request is received | Trigger | Receives the application JSON from the website |
| 2 | `Get client by NRIC` | SharePoint > Get items | Duplicate check against `Lab 12 - Quillmere Clients` |
| 3 | `Application` | Compose | Assembles the normalised application, the age and the duplicate result |
| 4 | Agent | Agent | Applies six ordered rules; returns structured output |
| 5 | Response | Response | Sends the decision back to the page |
| 6 | `Log decision` | SharePoint > Create item | Audit row in `Lab 12 - Quillmere Onboarding Log` |
| 7 | Send an email (V2) | Office 365 Outlook | The decision letter (to the trainer in class) |

| The AI decides: *what to do* | The workflow does: *what must always happen* |
|---|---|
| Which of six ordered rules applies | Normalise the NRIC with `toUpper(trim(…))` |
| Whether the case needs a person (`REVIEW`) | Look up the client register for a duplicate |
| How to phrase the reason | Compute the age in whole years |
| Which risk flags to raise | Reply to the page, write the log row, send the letter |

![The Quillmere account-opening page with a demo case loaded](screenshots/02-demo-case-loaded.png)

## Steps

### 1. Check the two SharePoint lists
Open `https://tertiaryinfotech.sharepoint.com/sites/WSQCourses` > **Site contents**. Open `Lab 12 - Quillmere Clients`: **5 items**, and **Title** holds each client's full name (TAN WEI LING, NURUL AISYAH BINTE RAHMAN, RAJESH KUMAR S/O MANIAM, CHLOE LIM HUI LING, GOH BEE CHOO). If a column is missing from the view, use the view menu > **Edit current view** and tick it. Open `Lab 12 - Quillmere Onboarding Log`: four seeded rows `APP-2026-0001` to `0004`. Do not add or edit rows in the Clients list: TC1 must stay a new client for the next class.

### 2. Create the workflow and its HTTP trigger
In Copilot Studio, confirm the environment, then **Workflows** > **New workflow**. Rename it exactly `Lab 12 - Client Onboarding` and **Save**. Select the **Start** node > **Trigger type** > **When a HTTP request is received**. Set **Allowed HTTP method** `POST`, **Who can trigger the flow?** **Anyone (no authentication)**, and leave **Relative path** blank (a path makes Publish fail on `inputs.relativePath`). Paste the schema into **Request Body JSON Schema**:

```text
COPILOT STUDIO - JSON SCHEMA:
{
  "type": "object",
  "properties": {
    "fullName": { "type": "string" }, "nric": { "type": "string" }, "dateOfBirth": { "type": "string" },
    "nationality": { "type": "string" }, "residencyStatus": { "type": "string" }, "email": { "type": "string" },
    "mobile": { "type": "string" }, "address": { "type": "string" }, "postalCode": { "type": "string" },
    "accountType": { "type": "string" }, "employmentStatus": { "type": "string" }, "occupation": { "type": "string" },
    "annualIncome": { "type": "number" }, "netPersonalAssets": { "type": "number" }, "aiOptIn": { "type": "boolean" },
    "sourceOfFunds": { "type": "string" }, "investmentObjective": { "type": "string" },
    "initialInvestment": { "type": "number" }, "pep": { "type": "boolean" }, "foreignTaxResident": { "type": "boolean" }
  },
  "required": ["fullName", "nric", "dateOfBirth", "accountType", "employmentStatus",
               "annualIncome", "netPersonalAssets", "initialInvestment"]
}
```

**Save**. The **HTTP POST URL** appears at the bottom of the trigger panel only after you save, and it serves requests only after you publish. The schema is strict: numbers must arrive as numbers and Yes/No answers as booleans; `website/script.js` casts them for you.

### 3. Check the register: `Get client by NRIC`
Select **+** below the trigger > **Connectors** tab > search `SharePoint` > **Get items**. Click the node title and rename it `Get client by NRIC` (expressions call it `Get_client_by_NRIC`). Set **Site Address** by picking `Tertiary Infotech - WSQ Courses` from the dropdown (not a typed URL), **List Name** `Lab 12 - Quillmere Clients`, **Top Count** `1`. In **Filter Query** type `NRIC eq '`, click the **fx** / `</>` expression option and enter the expression below, then type the closing `'`:

```text
COPILOT STUDIO - EXPRESSION:
toUpper(trim(triggerBody()?['nric']))
```

The finished field reads `NRIC eq '` + a `toUpper` chip + `'`. Do not use a `concat()` version: it validates and then fails at run time with *Creating query failed*. Without `toUpper(trim(…))` an applicant who types ` s0000101a ` slips past the duplicate check with a green run and the wrong answer.

### 4. Assemble the application: `Application`
Select **+** > **Function** > **Compose**. Rename it `Application`. Paste this whole block into **Inputs** (this field accepts pasted expressions) and check that every `@{…}` turns into a chip:

```text
COPILOT STUDIO - COMPOSE INPUTS:
Application ID: APP-@{formatDateTime(utcNow(),'yyyyMMddHHmmss')}
Existing client found: @{greater(length(body('Get_client_by_NRIC')?['value']), 0)}
Full Name: @{toUpper(trim(triggerBody()?['fullName']))}
NRIC: @{toUpper(trim(triggerBody()?['nric']))}
Date of Birth: @{triggerBody()?['dateOfBirth']}
Age: @{div(sub(ticks(utcNow()), ticks(triggerBody()?['dateOfBirth'])), 315360000000000)}
Nationality: @{triggerBody()?['nationality']}
Residency Status: @{triggerBody()?['residencyStatus']}
Account Type: @{triggerBody()?['accountType']}
Employment Status: @{triggerBody()?['employmentStatus']}
Occupation: @{triggerBody()?['occupation']}
Annual Income (SGD): @{triggerBody()?['annualIncome']}
Net Personal Assets (SGD): @{triggerBody()?['netPersonalAssets']}
Accredited Investor opt-in: @{triggerBody()?['aiOptIn']}
Source of Funds: @{triggerBody()?['sourceOfFunds']}
Initial Investment (SGD): @{triggerBody()?['initialInvestment']}
PEP: @{triggerBody()?['pep']}
Tax Resident Outside Singapore: @{triggerBody()?['foreignTaxResident']}
```

Three expressions do real work: `greater(length(…value), 0)` turns the SharePoint lookup into true or false; `div(sub(ticks(…)), 315360000000000)` is the age in whole years; `toUpper(trim(…))` makes messy input match. The model is handed answers, never asked to find them.

### 5. Add the Agent node and its rules
Select **+** > **Agent**. The panel shows **Connection**, **Agent** = *New agent for this workflow*, and **Instructions** with the model dropdown. Leave **Knowledge** empty: the rules live in the instructions and the facts arrive in the Compose chip. Paste everything below the first line, down to and including the heading `## Application to process` (also in `data/agent-node-instructions.txt`):

```text
COPILOT STUDIO - AGENT NODE INSTRUCTIONS:
You are the Client Onboarding Assistant for Quillmere Financial Planners Pte Ltd, an independent financial planning firm in Singapore. You decide new account applications from the Quillmere website and you must follow Quillmere's onboarding rules exactly, in the order given.

## Definitions
- "Gainfully employed" means Employment Status is one of: Employed, Self-Employed, Contract, Part-Time.
- Every other status (Student, National Service, Homemaker, Retired, Unemployed) is NOT gainfully employed.
- "High-risk source of funds" means Source of Funds is one of: Gift or Inheritance, Cryptocurrency Proceeds, Other.

## Onboarding rules - evaluate in this order and STOP at the first rule that fires

STEP 1 - DUPLICATE CHECK (always first)
The application includes the field "Existing client found". It is the result of a live lookup against Quillmere's client register.
If it is true: decision = "DUPLICATE", riskFlags = []. Stop.

STEP 2 - AGE
If Age is below 18: decision = "REJECTED", riskFlags = ["MINOR"]. Stop.

STEP 3 - KYC / AML SCREENING
Raise a flag for each of these that is true:
- PEP is true -> flag "PEP"
- Tax Resident Outside Singapore is true -> flag "CRS_FATCA"
- Source of Funds is high-risk -> flag "SOURCE_OF_FUNDS"
If one or more flags were raised: decision = "REVIEW", riskFlags = the flags raised. Stop.

STEP 4 - ACCOUNT ELIGIBILITY
Apply only the rule for the account type actually requested:
- Cash Management Account - no income or employment requirement.
- Wrap Investment Account - no income or employment requirement.
- Regular Savings Plan - the applicant must be gainfully employed.
- Retirement Income Account - Age must be 55 or above.
- Accredited Investor Portfolio - Annual Income must be at least SGD 300,000 OR Net Personal Assets must be above SGD 2,000,000, AND Accredited Investor opt-in must be true.
If the applicant fails this rule: decision = "REJECTED", riskFlags = []. Name the exact criterion not met and suggest a Wrap Investment Account instead. Stop.

STEP 5 - MINIMUM INITIAL INVESTMENT
Cash Management Account SGD 1,000 | Wrap Investment Account SGD 10,000 | Regular Savings Plan SGD 100 | Retirement Income Account SGD 50,000 | Accredited Investor Portfolio SGD 200,000
If Initial Investment is below the minimum for the requested account type: decision = "REJECTED", riskFlags = []. State the minimum for that account type and invite them to reapply. Stop.

STEP 6 - APPROVAL
decision = "APPROVED", riskFlags = [].

## Constraints
- Never invent an NRIC, email address, income, asset or investment figure.
- Judge the applicant only against the rule for the account type they asked for. Never approve them into a different account type.
- 'reason' is one or two plain-English sentences stating the decision and the exact reason for it. Write as a Singapore financial institution writes: courteous, factual. No exclamation marks, no marketing language, no emoji.
- Never put the NRIC, the risk flags or any income or asset figure in the reason text.
- Give no investment advice and no product recommendation beyond the Wrap Investment Account alternative named in Step 4.

## Output
Return ONLY a JSON object with exactly these keys: applicationId, decision, reason, riskFlags
'applicationId' is copied from the application.
'decision' is one of "APPROVED", "REJECTED", "DUPLICATE", "REVIEW".
'riskFlags' is an array of strings (empty when none).

## Application to process
```

Put the cursor after `## Application to process`, press **Enter**, click the **⚡** icon in the Instructions toolbar, expand **Application** and choose **Outputs**: a blue chip appears. On a new line type `Process this application now and return the decision JSON.` Never paste `@{…}` into this box: it is a rich-text editor that escapes underscores, and a broken reference resolves to empty without an error, so the agent judges a blank application.

Set **Output** to **Custom structured output** and paste:

```text
COPILOT STUDIO - JSON SCHEMA:
{
  "type": "object",
  "properties": {
    "applicationId": { "type": "string", "description": "The application reference, e.g. APP-20261201093045" },
    "decision": { "type": "string", "enum": ["APPROVED", "REJECTED", "DUPLICATE", "REVIEW"], "description": "The onboarding decision" },
    "reason": { "type": "string", "description": "One or two sentences stating the decision and the exact reason" },
    "riskFlags": { "type": "array", "items": { "type": "string" }, "description": "Risk flags raised, empty when none" }
  },
  "required": ["applicationId", "decision", "reason", "riskFlags"]
}
```

Leave **Web search** and **Request human assistance** off. **Save**. Downstream nodes read `body('Agent')?['structuredOutput/decision']`; the ⚡ picker writes that for you.

### 6. Answer the page: Response
Select **+** below the Agent > **Connectors** tab > search `Response` > **Response** (category *Request*; not *Get response details*). Under **Advanced parameters** click **Show all** so **Headers** and **Body** appear. Set **Status code** `200`, a header `Content-Type` = `application/json`, and paste the Body in one go (the editor auto-closes `{` if you type it):

```text
COPILOT STUDIO - EXPRESSION:
@{body('Agent')?['structuredOutput']}
```

**Save**. The Response comes before the log and the email on purpose: the applicant sees the decision the moment it exists, and a later mail failure cannot take the page down.

### 7. Write the audit row: `Log decision`
Select **+** below Response > **Connectors** > `SharePoint` > **Create item**. Rename it `Log decision`. **Site Address** `Tertiary Infotech - WSQ Courses` (dropdown), **List Name** `Lab 12 - Quillmere Onboarding Log`, then bind the columns:

| Column | Value |
|---|---|
| Title | ⚡ Agent > `applicationId` (must be bound: an empty Title fails the node) |
| NRIC | `</>` expression `toUpper(trim(triggerBody()?['nric']))` |
| AccountType | ⚡ trigger > `accountType` |
| Decision | ⚡ Agent > `decision` |
| Reason | ⚡ Agent > `reason` |
| RiskFlags | `</>` expression `join(body('Agent')?['structuredOutput/riskFlags'], ', ')` |
| SubmittedAt | `</>` expression `utcNow()` |

Without `join()`, an array lands in a text column as `System.Object[]`. **Save**.

### 8. Send the decision letter
Select **+** below `Log decision` > **Connectors** > **Office 365 Outlook** > **Send an email (V2)**. In **To**, type the trainer's address as plain text, so every letter lands in one inbox and no invented applicant gets mail. Do not type an expression into **To**: every typed form fails at run time with `OpenApiOperationParameterTypeConversionFailed` (a ⚡ picker token is the production route). **Subject**: type `Your Quillmere application - ` and insert ⚡ Agent > `applicationId`. **Body**: switch to code view `</>` and paste:

```text
COPILOT STUDIO - EMAIL BODY (CODE VIEW):
<div>Dear @{triggerBody()?['fullName']},</div><div>&nbsp;</div>
<div>Thank you for applying to open an account with Quillmere Financial Planners.</div><div>&nbsp;</div>
<div>@{body('Agent')?['structuredOutput/reason']}</div><div>&nbsp;</div>
<div>Your application reference is @{body('Agent')?['structuredOutput/applicationId']}. Please quote it in any correspondence. A licensed Quillmere adviser will contact you before any money is invested.</div><div>&nbsp;</div>
<div>Yours sincerely,<br>Client Onboarding<br>Quillmere Financial Planners</div><div>&nbsp;</div>
<div style="color:#888;font-size:12px">Training lab: Quillmere Financial Planners is fictitious. No account has been opened.</div>
```

No NRIC, no risk flags, no income in the letter: those belong in the audit log, not in a client's inbox. **Save**.

### 9. Publish and connect the website
Select **Publish** (saving is not enough: the URL serves the published version). Open **⋯ > Version history** and confirm `LIVE` = `CURRENT DRAFT`. Click the trigger and copy the **HTTP POST URL** (it ends with `sig=…`). Double-click `website/index.html` (or run `python3 -m http.server 8900` in the `website` folder and open `http://localhost:8900`). Paste the URL into **Lab configuration > HTTP POST URL**; the status line turns green when the URL is well-formed.

![Lab configuration panel with the URL pasted](screenshots/03-lab-configuration.png)

### 10. Run the test cases and read the evidence
Pick each case from **Trainer demo data**, type **your own email** (it is cleared on purpose), tick the declaration and **Submit application**. Expect 8 to 20 seconds. Run at least TC1, TC2, TC3, TC4, TC5 and TC12; run the rest if time allows.

| Case | Input | Expected | Rule |
|---|---|---|---|
| TC1 | New client, Wrap Investment Account, SGD 25,000 | APPROVED | 6 |
| TC2 | `S0000101A`, already a client | DUPLICATE | 1 |
| TC3 | ` s0000101a ` lower case and padded | DUPLICATE | 1 after normalisation |
| TC4 | PEP = Yes | REVIEW + `PEP` | 3 |
| TC5 | Born 2010 | REJECTED + `MINOR` | 2 |
| TC6 | Retirement Income Account at 41 | REJECTED (age 55) | 4 |
| TC7 | Accredited Investor Portfolio, income SGD 180,000, assets SGD 900,000 | REJECTED (thresholds) | 4 |
| TC8 | Income SGD 420,000, assets SGD 3,400,000, opted in | APPROVED | 6 |
| TC9 | Qualifies on income but did not opt in | REJECTED (opt-in) | 4 |
| TC10 | Cash Management Account with SGD 500 | REJECTED (minimum SGD 1,000) | 5 |
| TC11 | Tax resident outside Singapore, crypto proceeds | REVIEW + `CRS_FATCA`, `SOURCE_OF_FUNDS` | 3 |
| TC12 | Aged 15 **and** PEP | REJECTED + `MINOR` | 2 fires before 3 |

After each case open the workflow's **Activity** tab and the run: **Succeeded**, seven green nodes with timings. A decision on the page proves only that the Response ran; the log row and the letter after it can still fail. Then open `Lab 12 - Quillmere Onboarding Log` and find your row by its reference.

## Check your work
- `Lab 12 - Client Onboarding` is **Published**; Version history shows `LIVE` = `CURRENT DRAFT`; seven nodes in the order of the table above.
- The Agent node's Instructions end with the ⚡ **Application > Outputs** chip, and **Output** is Custom structured output with the four-value `decision` enum.
- TC2 **and** TC3 both return DUPLICATE: normalisation works inside the lookup, not in the prompt.
- TC12 returns REJECTED + `MINOR`, not REVIEW: the rules run in order and stop.
- Each run you made has a green run in Activity, a new row in `Lab 12 - Quillmere Onboarding Log` (Title = your APP- reference, RiskFlags joined as text) and a letter in the trainer's inbox with no NRIC in it.

## If something goes wrong
| What you see | What to do |
|---|---|
| Decision comes back empty; the Agent node says *You need credits to continue … EnforcementUsageCredits* | The environment has no Copilot Credits; your build is fine. Tell the trainer (Power Platform admin center > Licensing > Copilot Studio > Manage Copilot Credits). |
| Website shows HTTP 400 `TriggerInputSchemaMismatch` | A field arrived with the wrong type. Use the supplied `script.js`; check the schema says `number`/`boolean` exactly as in Step 2. |
| Publish fails on `inputs.relativePath` | Clear **Relative path**. |
| Agent replies that no application was included | The Compose chip is missing or was pasted as text. Delete it and re-insert ⚡ **Application > Outputs**. |
| TC3 comes back APPROVED | `toUpper(trim(…))` is missing from the Filter Query, or it is dead text instead of a chip. |
| `Creating query failed` on Get items | You used `concat()`. Rebuild the filter as `NRIC eq '` + chip + `'`. |
| `Log decision` fails | Bind **Title**; wrap RiskFlags in `join()`. |
| Email node fails with `OpenApiOperationParameterTypeConversionFailed` | An expression was typed into **To**. Type the trainer's address as plain text. |
| Edits have no effect on the website | The draft is not published: **⋯ > Version history**, then **Publish**. |
| A node shows *Needs setup* after you dragged it | Moving a node clears its configuration. Re-enter every field and the Connection. |

## Stretch
Add an **If/Else** after `Log decision`: when ⚡ Agent > `decision` equals `APPROVED`, **Create item** in `Lab 12 - Quillmere Clients` (Title = the upper-case full name, NRIC = the normalised NRIC). Submit TC1 twice: the second run returns DUPLICATE. Delete your test row afterwards so the next learner's TC1 still approves.

## Reflect
TC4 and TC11 end in REVIEW, and nothing in your workflow tells a person about them yet. Who at Quillmere should get those cases, and what would you add to the workflow so a REVIEW can never sit unread? (Lab 13 answers half of this.)
