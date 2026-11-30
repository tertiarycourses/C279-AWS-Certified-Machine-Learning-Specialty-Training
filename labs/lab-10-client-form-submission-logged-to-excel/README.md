# Lab 10: Client Form Submission: a Website Posts to a Webhook, the Workflow Logs It in Excel

**Topic 3 · Practical Applications and Case Studies · 60 minutes · Day 2 · v9.0 · 30 November 2026**

Every week Quillmere's website collects review bookings that someone retypes into a spreadsheet, late and with typos. In this lab the website does the work. A client fills in "Book a review with your adviser" and presses Send. Your first Copilot Studio workflow receives the form as a webhook, writes one row into an Excel table and hands the client a reference number in seconds. Then it emails a confirmation. Four nodes, no prompts, no retyping.

**Learning outcome:** LO3: Review and adopt new GAI technologies by reviewing use cases in finance operations.     **Maps to:** A3
**You will produce:** the published workflow `Lab 10 - Quillmere Client Requests` (4 nodes), at least four new rows in the `ClientRequests` table of `Quillmere-Client-Requests.xlsx`, and four confirmation emails.

## Before you start
- Copilot Studio with your course account, environment **TGS-2026065050-Generative AI for Finance and Fintech**.
- Upload `data/Quillmere-Client-Requests.xlsx` to **OneDrive for Business**, folder `Quillmere-Copilot-Finance/Lab Data/` (create the folders if needed). It holds the table `ClientRequests` with one sample row: leave that row.
- Open the website. **Live:** https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-10-client-form-submission-logged-to-excel/website/ — **local fallback:** double-click `website/index.html`.
- No trainer setup is needed: the workbook is yours, in your own OneDrive.

## Key ideas
- **A webhook is a doorbell.** The workflow waits at a URL. When the website posts JSON to it, a run starts. Nobody clicks Run.
- **The sample payload writes the schema.** The trigger learns the shape of the data from one example, so every field becomes a ⚡ token you can drop into later nodes.
- **Excel as a log, not a calculator.** The workflow appends rows to a named table. You open the workbook only to read what arrived.
- **Log, answer, then notify.** The row is written first, so "request logged" is true when the client reads it. The email goes last, because it is the slow step.

## Workflow at a glance

![Lab 10 workflow: HTTP trigger, Log the request (Excel Add a row), Answer the page (Response), Acknowledge by email](workflow.png)

![The Quillmere Book a review page with test case D1 loaded and the Lab configuration panel on the right](screenshots/02-demo-case-loaded.png)

## Steps

### 1. Create the workflow
Copilot Studio > **Workflows > + New workflow** (blank). Rename it at the top: `Lab 10 - Quillmere Client Requests`. You see a canvas with a **Start** node. Ignore any "describe your workflow" box: you build every node yourself.

### 2. Set the trigger: When a HTTP request is received
Select the **Start** node and choose the trigger:

| Setting | Value |
|---|---|
| Trigger | **When a HTTP request is received** |
| Who can trigger the flow | **Anyone** (no authentication) |
| Method | **POST** |
| Relative path | leave **blank** (a path stops Publish) |

On the website, select **Copy sample payload** in the Lab configuration panel. Back in the trigger, select **Use sample payload to generate schema**, paste, and select **Done**. Every field in this form is text, so the schema should list twelve `"type": "string"` fields: `reference`, `submittedAt`, `clientName`, `clientId`, `email`, `mobile`, `requestType`, `preferredDate`, `preferredTime`, `meetingType`, `message`, `consent`. The website makes the reference (`REQ-` plus the date and time), so the workflow needs no formula at all.

### 3. Add "Log the request" (Excel Online)
Select **+** under the trigger > **Connectors** tab > search `Excel Online (Business)` > **Add a row into a table**. Rename the node `Log the request`. Sign in if asked.

| Setting | Value |
|---|---|
| Location | **OneDrive for Business** |
| Document Library | **OneDrive** |
| File | `/Quillmere-Copilot-Finance/Lab Data/Quillmere-Client-Requests.xlsx` |
| Table | `ClientRequests` |

The table's thirteen columns appear as fields. Map each one with the ⚡ **dynamic content** picker (select the field, then the token from *When a HTTP request is received*):

| Column | Value |
|---|---|
| Reference | ⚡ reference |
| SubmittedAt | ⚡ submittedAt |
| ClientName | ⚡ clientName |
| ClientID | ⚡ clientId |
| Email | ⚡ email |
| Mobile | ⚡ mobile |
| RequestType | ⚡ requestType |
| PreferredDate | ⚡ preferredDate |
| PreferredTime | ⚡ preferredTime |
| MeetingType | ⚡ meetingType |
| Message | ⚡ message |
| Consent | ⚡ consent |
| Status | type `New` |

### 4. Add "Answer the page" (Response)
**+** under `Log the request` > **Connectors** > search `Response` > **Response** (category *Request*). Rename it `Answer the page`.

| Setting | Value |
|---|---|
| Status code | `200` |
| Body (under **Advanced parameters > Show all**) | ⚡ reference |

The website shows whatever the body holds as the client's reference, so a single token is enough.

### 5. Add "Acknowledge by email" (Outlook)
**+** under `Answer the page` > **Connectors** > search `Office 365 Outlook` > **Send an email (V2)**. Rename it `Acknowledge by email`.

| Setting | Value |
|---|---|
| To | type **your own course address** (in class the test emails are fake `@example.com` addresses; in production this is ⚡ email) |
| Subject | `We have your request ` then ⚡ reference |
| Body | `Dear ` ⚡ clientName `, thank you. We have logged your ` ⚡ requestType ` request for ` ⚡ preferredDate ` (` ⚡ preferredTime `). Your adviser will call you within one business day. Quillmere Client Service` |

Type the literal text and insert each token with the ⚡ picker. Never type a token's name by hand: it would arrive as plain text.

### 6. Save, publish and copy the URL
Select **Save**, then **Publish**. Open the trigger again: the **HTTP POST URL** is now filled. Copy the whole URL (it ends with `sig=…`). **Version history** must show the LIVE version equal to the CURRENT DRAFT. A URL from a saved but unpublished workflow does not answer.

### 7. Connect the website and send test case D1
On the website, paste the URL into **HTTP POST URL of your workflow**. The status turns green. Choose **D1 - Annual review booking** in **Trainer demo data** and select **Send my request**. Within a few seconds the page shows **Request logged** and your reference, such as `REQ-20261202063015`.

### 8. Read the evidence
Check three places, in this order:

| Where | What you should see |
|---|---|
| Copilot Studio > your workflow > **Activity** | One run, every node green |
| `Quillmere-Client-Requests.xlsx` > `ClientRequests` | A new row below the sample, with the same reference and Status `New` |
| Your inbox | "We have your request REQ-…" with the client's name and date |

The page saying "logged" is not the proof. The Activity run and the Excel row are.

### 9. Run the rest of the test cases
| Test | You send (Trainer demo data) | Expected result |
|---|---|---|
| D2 | Update my contact details | Logged; a second row; email sent |
| D3 | Fee question from a prospect (no client ID) | Logged with an empty ClientID; no error |
| D4 | Name with an apostrophe and an accent | Row shows `Nur'Ain binte Ahmad` and `Café` exactly |
| D5 | Missing email | The page refuses and posts **nothing**: no new run in Activity |

Record any surprise in the Notes column of the table you keep for Lab 13's user acceptance test.

## Check your work
- `Lab 10 - Quillmere Client Requests` is **Published**, with 4 nodes: trigger, `Log the request`, `Answer the page`, `Acknowledge by email`.
- `ClientRequests` has four new rows (D1-D4), each with a `REQ-` reference that matches the page and the email.
- D4's name and message are stored with the apostrophe and the accent intact.
- D5 produced no run.

## If something goes wrong
| What you see | What to do |
|---|---|
| Page: "HTTP 404" or no answer | The workflow is saved but not published, or the URL is cut short. Publish, then copy the whole URL again. |
| Page: "HTTP 400 … TriggerInputSchemaMismatch" | The schema does not match the payload. Regenerate it from **Copy sample payload**. |
| Run fails at `Log the request`: table not found | The file is not in `Quillmere-Copilot-Finance/Lab Data/` or the table was renamed. Re-upload the workbook from `data/`. |
| The row shows the word `clientName` instead of a name | You typed the token's name. Delete it and insert the ⚡ token from the picker. |
| The email has no subject reference | The ⚡ reference token was not inserted after the literal text. |
| A run appears twice | You pressed Send twice. Delete the duplicate row; the console shows a spinner while it waits. |

## Stretch
Mark the unusual requests: set **Status** to `Check first` when the request type is *Something else*. Use an **If/Else** node with the condition builder (⚡ requestType · *is equal to* · `Something else`) and two `Log the request` nodes, one per branch. Test it with D4.

## Reflect
The page says "Request logged" only after the Excel row exists, but the email goes after the page answers. Which failure would hurt a client more: an email that never arrives, or a confirmation for a request that was never logged? Why?
