# Lab 12: Webhook Client Onboarding: the Website Posts, Condition Nodes Decide

**Topic 3 · Practical Applications and Case Studies · 45 minutes · Day 3 · v9.0 · 30 November 2026**

Today a Quillmere client service officer keys every paper application into a spreadsheet. The same client ends up with two records under two spellings, and the onboarding rules in a binder get applied three different ways. In 45 minutes you replace that. Quillmere's online account application posts each form to a Copilot Studio workflow. Four condition nodes apply policy OB-2026-01 in order, the page gets its answer in seconds, and Excel gets an audit row. You type no prompt: you drag nodes, pick values and wire branches. The CFO cares because every decision is logged, identical for identical inputs, and explainable to MAS line by line.

**Learning outcome:** LO3: Review and adopt new GAI technologies by reviewing use cases in finance operations.     **Maps to:** A3
**You will produce:** the published workflow `Lab 12 - Client Onboarding` (HTTP trigger, four checks), ten decisions returned to the online application, ten new rows in the `OnboardingLog` table and decision letters in the trainer's inbox.

## Before you start
- Sign in at **copilotstudio.microsoft.com** with your tenant account `trainingN@tertiaryinfotech.onmicrosoft.com` (password: trainer will provide). Days 1 and 2 were prompts. From now to the end of the course you build visual workflows and agents in Copilot Studio.
- **Environment:** select **TGS-2026065050-Generative AI for Finance and Fintech** in the environment picker (the display name keeps the course's earlier title). Never build in Default.
- Upload `data/Lab 12 - Quillmere Onboarding.xlsx` to OneDrive for Business, folder `Quillmere-Copilot-Finance/Lab Data/` (create the folders if they do not exist). Open it in Excel for the web and check two tables: `Clients` (5 synthetic clients) and `OnboardingLog` (2 seeded rows). Close it again: an open workbook can lock the table while the workflow writes.
- Open the online application: **https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-12-webhook-client-onboarding-workflow/website/**. If the link is down, double-click `website/index.html` in this folder.
- Read the one-page policy `data/Quillmere-Onboarding-Policy-OB-2026-01.txt`. You will build exactly its four checks.
- Ask the trainer for the address that receives decision letters in class.

## Key ideas
- **A webhook is a door any system can knock on.** The trigger *When a HTTP request is received* gives your workflow a URL. Any web page, app or core system can POST JSON to it and start a run. No person clicks "Run".
- **Rules are nodes, not sentences.** Each check in OB-2026-01 becomes one If/Else node. The same application gets the same answer on every run, a compliance officer can read the canvas, and no model call is paid for (only the workflow actions are billed).
- **Order is a control.** The checks run top to bottom and the first one that fires decides. A 15-year-old who is also a politically exposed person is REJECTED as under 18, not sent to review.
- **Clean the data where the rule runs.** `Clean NRIC` upper-cases and trims the NRIC before the lookup, so ` s0000101a ` and `S0000101A` are the same person. A fix written into the workflow is *structural*: it works every time.
- **REVIEW means a person.** Politically exposed persons, tax residents abroad, higher-risk sources of funds and every Accredited Investor application go to compliance, not to a refusal.
- **Answer the page first, then do the paperwork.** The Response comes before the log and the email, so a slow mail server never leaves the applicant staring at a spinner.

## Workflow at a glance

![Lab 12 - Client Onboarding: the canvas you build, top to bottom](workflow.png)

| # | Node (rename exactly) | Type | Job |
|---|---|---|---|
| 1 | When a HTTP request is received | Trigger | Receives the application JSON from the website |
| 2 | `Clean NRIC` | Compose | NRIC in upper case with spaces removed (Formula 1) |
| 3 | `Age` | Compose | Age in whole years from the date of birth (Formula 2) |
| 4 | `Find existing client` | Excel Online (Business) > List rows present in a table | Duplicate check against the `Clients` table |
| 5 | `Decision`, `Reason` | Initialize variable (x2) | Start at APPROVED with an approval sentence |
| 6 | `Already a client?` | If/Else | Check 1 (Formula 3) |
| 7 | `Under 18?` | If/Else | Check 2 |
| 8 | `Needs a person?` | If/Else, rows joined by **Or** | Check 3 |
| 9 | `Retirement account under 55?` | If/Else, rows joined by **And** | Check 4 |
| 10 | Response | Response | Sends the decision back to the page |
| 11 | `Log decision` | Excel Online (Business) > Add a row into a table | Audit row in `OnboardingLog` |
| 12 | `Send decision letter` | Office 365 Outlook > Send an email (V2) | The letter (to the trainer in class) |

Each check's True branch holds two **Set variable** nodes (Decision and Reason). The checks nest: each one sits in the False branch of the one above it.

![The online application with demo case TC4 loaded](screenshots/02-demo-case-loaded.png)

## Steps

### 1. Create the workflow and its HTTP trigger
In Copilot Studio, confirm the environment, then **Workflows** > **New workflow**. Rename it exactly `Lab 12 - Client Onboarding` and **Save**. Select the **Start** node > **Trigger type** > **When a HTTP request is received**, then set:

| Setting | Value |
|---|---|
| Allowed HTTP method | `POST` |
| Who can trigger the flow? | **Anyone (no authentication)** |
| Relative path | leave blank (a path makes Publish fail on `inputs.relativePath`) |
| Request Body JSON Schema | select **Use sample payload to generate schema** |

On the online application, click **Copy sample payload** (the same JSON is in `data/sample-payload.json`). Paste it into the sample box and select **Done**. The schema appears. Find `annualIncome`, `netPersonalAssets` and `initialInvestment` and change each one's `"type": "integer"` to `"type": "number"`, so an amount with cents is accepted. Every other field, including `pep`, `foreignTaxResident` and `aiOptIn`, stays `"string"`: the website sends Yes and No as text so the checks can compare them with a typed `Yes`. If your designer shows no sample-payload option (confirm in your tenant), paste `data/request-schema.json` into the schema box instead: it is the same schema, already typed. **Save**. The **HTTP POST URL** appears at the bottom of the trigger panel, and it serves requests only after you publish.

### 2. Two Compose nodes: `Clean NRIC` and `Age`
Select **+** below the trigger > **Function** > **Compose**. Click the node title and rename it `Clean NRIC`. Click in **Inputs**, open the expression editor (**fx** or `</>`), enter Formula 1 and select **Add**:

Formula 1: `toUpper(trim(triggerBody()?['nric']))`: the NRIC without spaces, in capitals.

Add a second **Compose** below it, rename it `Age`, and enter Formula 2 the same way:

Formula 2: `div(sub(ticks(utcNow()), ticks(triggerBody()?['dateOfBirth'])), 315360000000000)`: whole years between the date of birth and today (315,360,000,000,000 ticks is 365 days).

Both inputs show as a single purple expression chip. **Save**.

### 3. `Find existing client` (Excel)
Select **+** > **Connectors** tab > search `Excel Online (Business)` > **List rows present in a table**. Sign in if asked, then rename the node `Find existing client`. Open **Show all** under Advanced parameters so **Filter Query** appears.

| Setting | Value |
|---|---|
| Location | OneDrive for Business |
| Document Library | OneDrive |
| File | browse to `/Quillmere-Copilot-Finance/Lab Data/Lab 12 - Quillmere Onboarding.xlsx` |
| Table | `Clients` |
| Filter Query | type `NRIC eq '` then insert ⚡ **Clean NRIC** > **Outputs**, then type `'` |

The finished filter reads `NRIC eq '` + a chip + `'`. **Save**.

### 4. Two variables: `Decision` and `Reason`
Select **+** > **Built-in tools** > **Variables** > **Initialize variable** (confirm in your tenant where the designer lists the Variables nodes). Add two, one below the other:

| Name | Type | Value |
|---|---|---|
| `Decision` | String | `APPROVED` |
| `Reason` | String | type `Your application for a ` + ⚡ trigger **accountType** + ` has been approved. A licensed Quillmere adviser will contact you before any money is invested.` |

The workflow starts by assuming approval. The four checks below can only change it.

### 5. Check 1: `Already a client?`
Select **+** > **If/Else** and rename it `Already a client?`. Build one row:

| Left value | Operator | Right value |
|---|---|---|
| Formula 3: `length(body('Find_existing_client')?['value'])` (the number of matching rows) | is greater than | `0` |

In the **True** branch add two **Set variable** nodes:

| Node name | Variable | Value |
|---|---|---|
| `Set Decision DUPLICATE` | Decision | `DUPLICATE` |
| `Set Reason DUPLICATE` | Reason | `Our records show you are already a Quillmere client. Your adviser will call you to add a new account to your existing profile.` |

Leave the **False** branch open: check 2 goes there.

### 6. Check 2: `Under 18?`
Inside the **False** branch of `Already a client?`, add an **If/Else** named `Under 18?`:

| Left value | Operator | Right value |
|---|---|---|
| ⚡ **Age** > **Outputs** | is less than | `18` |

True branch: `Set Decision UNDER 18` (Decision = `REJECTED`) and `Set Reason UNDER 18` (Reason = `We can open an account only for applicants aged 18 or over.`).

### 7. Check 3: `Needs a person?`
Inside the **False** branch of `Under 18?`, add an **If/Else** named `Needs a person?`. Add six rows and switch the join from **And** to **Or** (confirm in your tenant where the And/Or switch sits):

| Left value | Operator | Right value |
|---|---|---|
| ⚡ trigger **pep** | is equal to | `Yes` |
| ⚡ trigger **foreignTaxResident** | is equal to | `Yes` |
| ⚡ trigger **sourceOfFunds** | is equal to | `Cryptocurrency Proceeds` |
| ⚡ trigger **sourceOfFunds** | is equal to | `Gift or Inheritance` |
| ⚡ trigger **sourceOfFunds** | is equal to | `Other` |
| ⚡ trigger **accountType** | is equal to | `Accredited Investor Portfolio` |

True branch: `Set Decision REVIEW` (Decision = `REVIEW`) and `Set Reason REVIEW` (Reason = `Your application needs a review by a member of our compliance team, who will contact you within five working days.`). Spell each right value exactly as the website sends it: a capital letter out of place and the row never matches.

### 8. Check 4: `Retirement account under 55?`
Inside the **False** branch of `Needs a person?`, add an **If/Else** named `Retirement account under 55?` with two rows joined by **And**:

| Left value | Operator | Right value |
|---|---|---|
| ⚡ trigger **accountType** | is equal to | `Retirement Income Account` |
| ⚡ **Age** > **Outputs** | is less than | `55` |

True branch: `Set Decision RETIREMENT AGE` (Decision = `REJECTED`) and `Set Reason RETIREMENT AGE` (Reason = `The Retirement Income Account is for clients aged 55 and over. A Wrap Investment Account may suit you instead; your adviser can explain the difference.`). Leave the False branch empty: Decision stays APPROVED. **Save**.

### 9. Answer the page: Response
Back on the main line, below the whole `Already a client?` block, select **+** > **Connectors** tab > search `Response` > **Response** (category *Request*; not *Get response details*). Under **Advanced parameters** select **Show all** so **Headers** and **Body** appear.

| Setting | Value |
|---|---|
| Status code | `200` |
| Headers | `Content-Type` = `application/json` |
| Body | type the three lines below and insert each ⚡ token between the quotes |

```json
{
  "applicationId": "⚡ trigger applicationId",
  "decision": "⚡ variable Decision",
  "reason": "⚡ variable Reason"
}
```

The editor auto-closes `{` when you type it; delete the extra brace. **Save**.

### 10. `Log decision` (Excel)
Below the Response, add **Excel Online (Business)** > **Add a row into a table**, renamed `Log decision`: same Location, Document Library and File as step 3, **Table** `OnboardingLog`. The column boxes appear:

| Column | Value |
|---|---|
| ApplicationID | ⚡ trigger **applicationId** |
| SubmittedAt | ⚡ trigger **submittedAt** |
| FullName | ⚡ trigger **fullName** |
| NRIC | ⚡ **Clean NRIC** > **Outputs** |
| AccountType | ⚡ trigger **accountType** |
| Decision | ⚡ variable **Decision** |
| Reason | ⚡ variable **Reason** |
| PEP | ⚡ trigger **pep** |
| TaxResidentAbroad | ⚡ trigger **foreignTaxResident** |
| SourceOfFunds | ⚡ trigger **sourceOfFunds** |

The website makes the reference number and the submission time, so the workflow needs no formula for them. **Save**.

### 11. `Send decision letter`
Add **Office 365 Outlook** > **Send an email (V2)**, renamed `Send decision letter`.

| Setting | Value |
|---|---|
| To | type the trainer's address as plain text (a typed expression in **To** fails with `OpenApiOperationParameterTypeConversionFailed`) |
| Subject | type `Your Quillmere application ` + ⚡ trigger **applicationId** |
| Body | type the letter below, inserting the ⚡ tokens where shown |

> Dear ⚡ **fullName**,
> Thank you for applying to open an account with Quillmere Financial Planners.
> ⚡ **Reason**
> Your application reference is ⚡ **applicationId**. Please quote it in any correspondence.
> Yours sincerely, Client Onboarding, Quillmere Financial Planners
> *Training lab: Quillmere Financial Planners is fictitious. No account has been opened.*

No NRIC, no income and no screening answers go in the letter: those belong in the audit log, not in a client's inbox. **Save**.

### 12. Publish and connect the online application
Select **Publish** (saving is not enough: the URL serves the published version). Open **⋯ > Version history** and confirm `LIVE` = `CURRENT DRAFT`. Select the trigger and copy the whole **HTTP POST URL** (it ends with `sig=…`). On the online application, paste it into **Lab configuration > HTTP POST URL**. The status line turns green when the URL is well-formed; that proves the shape, not that it is published.

![Lab configuration panel with the URL pasted and the Copy sample payload button](screenshots/03-lab-configuration.png)

### 13. Run the test cases and read the evidence
Pick each case from **Trainer demo data**, type **your own email** (it is cleared on purpose), tick the declaration and **Submit application**. Expect a few seconds. Run TC1 to TC5 and TC10 at least; run the rest if time allows.

| Case | You send | Expected | Check that fires |
|---|---|---|---|
| TC1 | New client, Wrap Investment Account, SGD 25,000 | APPROVED | none |
| TC2 | `S0000101A`, already a client | DUPLICATE | 1 |
| TC3 | ` s0000101a `, lower case and padded | DUPLICATE | 1, thanks to `Clean NRIC` |
| TC4 | Politically exposed person = Yes | REVIEW | 3 |
| TC5 | Born 2010 | REJECTED (under 18) | 2 |
| TC6 | Retirement Income Account at 41 | REJECTED (age 55) | 4 |
| TC7 | Retirement Income Account at 62 | APPROVED | none |
| TC8 | Accredited Investor Portfolio, income SGD 420,000, opted in | REVIEW | 3 (a person verifies the status) |
| TC9 | Tax resident abroad, cryptocurrency proceeds | REVIEW | 3 |
| TC10 | Aged 15 **and** politically exposed | REJECTED (under 18) | 2 fires before 3 |

After each case open the workflow's **Activity** tab and the run: **Succeeded**, every node green, and the path the run took highlighted through the checks. A decision on the page proves only that the Response ran; the log row and the letter after it can still fail. Then open `Lab 12 - Quillmere Onboarding.xlsx` and find your row in `OnboardingLog` by its APP- reference.

## Check your work
- `Lab 12 - Client Onboarding` is **Published**; Version history shows `LIVE` = `CURRENT DRAFT`; the canvas matches the workflow picture above.
- TC2 **and** TC3 both return DUPLICATE: the clean-up happens in the workflow, before the lookup.
- TC10 returns REJECTED, not REVIEW: the checks nest, so the first one that fires wins.
- TC8 returns REVIEW: no Accredited Investor account opens without a person checking the status and the opt-in.
- Every run has a green run in Activity, a new `OnboardingLog` row and a letter in the trainer's inbox with no NRIC in it.

## If something goes wrong
| What you see | What to do |
|---|---|
| Website shows HTTP 400 `TriggerInputSchemaMismatch` | A field arrived with the wrong type. Regenerate the schema from the sample payload, then change only the three amounts to `number`. |
| Publish fails on `inputs.relativePath` | Clear **Relative path**. |
| TC3 comes back APPROVED | The Filter Query uses the raw trigger NRIC instead of ⚡ **Clean NRIC** > **Outputs**, or the chip is dead text. |
| Every case comes back APPROVED | The checks are in the True branches, or `Needs a person?` is still joined by **And**. Compare your canvas with the workflow picture. |
| TC4 comes back APPROVED | The right value reads `yes` or `true`: it must be the text `Yes`, exactly as the website sends it. |
| `Find existing client` fails with a file or table error | The workbook is open in Excel for the web, or the File points at another copy. Close it, re-pick the file. |
| `Log decision` fails | A column name in the table was edited. Re-download the workbook from `data/`, upload it again, re-pick the Table. |
| Email node fails with `OpenApiOperationParameterTypeConversionFailed` | An expression was typed into **To**. Type the trainer's address as plain text. |
| Edits have no effect on the website | The draft is not published: **⋯ > Version history**, then **Publish**. |
| A node shows *Needs setup* after you dragged it | Moving a node clears its configuration. Re-enter every field and the Connection. |

## Stretch
Add the minimum initial investments to the workflow. Add a `Products` table to the workbook (AccountType, MinInvestmentSGD) with the five minimums from the policy card. Read the row with **Get a row** (Key Column `AccountType`), then add a fifth check, `Below the minimum?`. Excel returns every value as text, so the right value must be the formula `float(body('Get_product_rules')?['MinInvestmentSGD'])`: compare text with a number and the run fails. Then add **Add a row into a table** to `Clients` in the APPROVED path and submit TC1 twice: the second run returns DUPLICATE.

## Reflect
TC4, TC8 and TC9 end in REVIEW, and nothing in your workflow tells a person about them yet. Who at Quillmere should get those cases, and what would you add so a REVIEW can never sit unread? Lab 13 builds exactly that gate.
