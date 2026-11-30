# Lab 12: First Workflow: Log and Confirm Payment Requests

**Topic 3 · Practical Applications and Case Studies · 35 minutes · Day 3 · v7.0 · 30 November 2026**

Today a Quillmere client service officer retypes every payment request from an email into a spreadsheet, and the client hears nothing until someone remembers. In 35 minutes you build the replacement: a Microsoft Form triggers a Copilot Studio workflow that writes the request to the `PaymentLog` table first, then emails the requester a confirmation. Commit before you confirm: no client is ever told "we have it" about a request that was never recorded.

**Learning outcome:** LO3: Review and adopt new GAI technologies by reviewing use cases in finance operations.     **Maps to:** A3
**You will produce:** the published workflow `Lab 12 - Log Payment Requests`, two rows in `PaymentLog` and two confirmation emails.

## Before you start
- Sign in to **copilotstudio.microsoft.com** with your tenant account `trainingN@tertiaryinfotech.onmicrosoft.com` (password: trainer will provide). See `labs/TENANT-RESOURCES.md`.
- **Environment:** open the environment picker and select **TGS-2026065050-Generative AI for Finance and Fintech** (the live name keeps the course's earlier title). Never build in the Default environment. Check it before every build.
- Download `data/Lab 12 - Payment Request Log.xlsx` and upload it to OneDrive for Business `Quillmere-Copilot-Finance/Lab Data/` on the **same** tenant account.
- The trainer's form `Lab 12 - Payment Request Form` exists in the tenant. Use it, or build your own copy from `data/Lab 12 - Payment Request Form - rebuild sheet.txt` (5 minutes).
- Test values are in `data/Lab 12 - Test Submissions.txt`. They come from the June requests you reviewed in Lab 11.

## Key ideas
- A **workflow** is a fixed sequence the platform runs for you. A **trigger** starts it (a form submission); each **action** does one job (get the answers, add a row, send an email); a **connector** is the bridge to a service (Forms, Excel Online (Business), Office 365 Outlook).
- **Dynamic content** (the ⚡ picker) carries a value from an earlier step into a later field. Insert it; never type an expression into the Outlook **To** field.
- An **environment** is the walled garden your workflow lives in, with its own data, connections and Copilot Credits.
- Order is a control. The Excel row comes before the email, so the email proves the record exists.

## Steps

### 1. Open the workbook and confirm the table
Open `Lab 12 - Payment Request Log.xlsx` from OneDrive `Lab Data` in Excel for the web. Click any header cell, open **Table Design** and confirm **Table Name** = `PaymentLog`. You should see 11 columns: RequestID, SubmittedAt, ClientID, Type, AmountSGD, PayeeChanged, RequestedBy, Status, Approver, DecisionAt, Comments. Close the tab. The Excel connector writes only to a named table, never to loose cells.

### 2. Create the workflow and its trigger
In Copilot Studio confirm the environment, then select **Workflows > New workflow**. Click `Untitled workflow`, type exactly the name below and press **Enter**.
```text
COPILOT STUDIO - WORKFLOW NAME:
Lab 12 - Log Payment Requests
```
Click the **Start** node. Open **Trigger type** and choose **Connector**. In **Select a trigger**, search `Microsoft Forms` and select **When a new response is submitted**. Confirm the **Connection** row shows a green tick (if not: **Create new connection** and sign in). Set **Form ID** = `Lab 12 - Payment Request Form`. Select **Save**.

### 3. Get the answers
Select **+** below the trigger. Search `Get response details` and choose the **Microsoft Forms** action. **Form ID** = `Lab 12 - Payment Request Form` (same form). Click in **Response ID** and choose the suggested **Response Id** chip (or ⚡ **When a new response is submitted > Response Id**). The field must show a coloured token, not typed text. **Save**.

### 4. Write the request to PaymentLog
Select **+** below **Get response details** > **Connectors** tab > **Excel Online (Business)** > **Add a row into a table**. Rename the node `Log request`. Fill the fields top to bottom: **Location** = `OneDrive for Business`; **Document Library** = `OneDrive`; **File** = browse to `Quillmere-Copilot-Finance > Lab Data > Lab 12 - Payment Request Log.xlsx`; **Table** = `PaymentLog`. Wait for the 11 column fields, then map them:

| Column | Value |
|---|---|
| RequestID | ⚡ When a new response is submitted > **Response Id** |
| SubmittedAt | `</>` expression `utcNow()` |
| ClientID | ⚡ Get response details > **Client ID** |
| Type | ⚡ **Request type** |
| AmountSGD | ⚡ **Amount (SGD)** |
| PayeeChanged | ⚡ **Payee account changed?** |
| RequestedBy | ⚡ **Requested by email** |
| Status | type `Logged` |
| Approver, DecisionAt | leave empty (Lab 13 fills them) |
| Comments | ⚡ **Reason** |

**Save**.

### 5. Confirm to the requester, after the row
Select **+** below **Log request** > search `Send an email` > **Office 365 Outlook > Send an email (V2)**. Rename it `Send confirmation`. **To** = ⚡ Get response details > **Requested by email** (picker only). **Subject**: type `Payment request received - ` then insert ⚡ **Client ID**. **Body**: type the text below and insert the ⚡ tokens where the angle brackets are.
```text
COPILOT STUDIO - EMAIL BODY (insert the <tokens> with the lightning picker):
Your payment request has been logged.

Reference: <Response Id>
Client: <Client ID>
Request: <Request type> of SGD <Amount (SGD)>
Payee account changed: <Payee account changed?>

Nothing has been paid yet. Requests are approved under Quillmere Payment Verification Policy PV-2026-03; if the payee account changed, we will call the client on the number on file before any payment.
```
Confirm the canvas reads: trigger > Get response details > Log request > Send confirmation. Do not drag nodes; a moved node loses its settings.

### 6. Publish
Select **Save**, then **Publish**. The pill beside the name changes from **Draft** to **Published**. A workflow listens to its trigger only when published. In **Workflows**, confirm `Lab 12 - Log Payment Requests` is **Published** and **Enabled**.

### 7. Submit two test requests
Open the form (**Preview** in Forms, or the form link) and submit the first test line from `Lab 12 - Test Submissions.txt`, with your own work address in **Requested by email**.
```text
FORMS - TEST SUBMISSION 1:
Client ID: QFP-C14191 | Request type: Withdrawal | Amount (SGD): 7361.35 | Payee account changed?: No | Requested by email: <your work address> | Reason: June request PR-26005 (lab test)
```
Then submit the second.
```text
FORMS - TEST SUBMISSION 2:
Client ID: QFP-C11758 | Request type: Switch | Amount (SGD): 26860.50 | Payee account changed?: No | Requested by email: <your work address> | Reason: June request PR-26027 (lab test)
```

### 8. Prove it ran in the right order
Open the workflow > **Activity**. Two runs should show green ticks within a minute (refresh if needed). Open the newest run: **Log request** finished before **Send confirmation**. Open `Lab 12 - Payment Request Log.xlsx`: two rows with Status `Logged`, the RequestID equal to the form's response number, and AmountSGD 7361.35 and 26860.50. Open Outlook: two emails titled `Payment request received - QFP-C14191` and `... - QFP-C11758`.

## Check your work
- Workflow `Lab 12 - Log Payment Requests` is Published in **TGS-2026065050-Generative AI for Finance and Fintech**, four nodes in order.
- `PaymentLog` has 2 new rows, Status `Logged`, Approver and DecisionAt empty.
- Two confirmation emails arrived at your address, each quoting the reference and amount.
- Activity shows two succeeded runs; in each, Log request ran before Send confirmation.

## If something goes wrong
| What you see | What to do |
|---|---|
| No run in Activity | The workflow is not **Published**, is disabled, or the trigger's Form ID is a different form. |
| Publish fails with `EnforcementUsageCredits` | The environment has no Copilot Credits. Tell the trainer; nothing is wrong with your build. |
| The workflow is missing from the list | Check the environment picker: you built it in another environment. |
| File not listed in the picker | The workbook must be in OneDrive **for Business** on the account the Excel connection uses. |
| Table dropdown is empty | The sheet has no named table. Open the file and confirm `PaymentLog` in Table Design. |
| Send an email fails with `...\n` in the error | An expression was typed into **To**. Delete it and insert ⚡ **Requested by email**. |
| Get response details fails with BadRequest | Response ID must be the trigger's ⚡ **Response Id** token and both Form IDs must match. |
| Row written but no email | Open **Send confirmation > Run Details** and read the error; check the Outlook connection has a green tick. |

## Stretch
Add a second email after the confirmation, to your own address, with the subject `[PAYEE CHANGE]` and the request details. Then ask yourself why it should only fire when the payee changed, and which node from Lab 13 would let you do that.

## Reflect
If the email step had come before the Excel row and the Excel connection failed, what would the client believe, and what would Quillmere's records show?
