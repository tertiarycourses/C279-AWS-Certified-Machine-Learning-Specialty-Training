# Lab 15: Triage Client Emails, Spot Deepfake Requests and Route to a Human

**Topic 4 · Ethical, Legal, and Regulatory Considerations · 50 minutes · Day 3 · v7.0 · 30 November 2026**

In June 2026, 13 of Quillmere's 240 client payment requests, worth SGD 314,183.11, arrived by email or phone for more than SGD 10,000: exactly the requests the Payment Verification Policy says must never move on the message alone. You build `Lab 15 - Client Email Triage`, a workflow that reads every incoming client email, sorts it with a Classify node, handles the safe ones automatically and stops every payment instruction and suspected impersonation, including an urgent "CEO" voice-note transfer, at a Human review in Teams. The CFO cares because a cloned voice cannot pass a call-back to the number on file.

**Learning outcome:** LO4: Review AI ethics and governance in organisation processes for proactive risk monitoring and safety.     **Maps to:** K3 · A4
**You will produce:** the published workflow `Lab 15 - Client Email Triage` (five ports, two Human review gates) and six test runs in Activity, recorded in `evidence-checklist.md`.

## Before you start
- Copilot Studio at **copilotstudio.microsoft.com**, signed in with your tenant account (`trainingN@tertiaryinfotech.onmicrosoft.com`; password: trainer will provide). In the environment picker select **TGS-2026065050-Generative AI for Finance and Fintech**, never Default.
- Outlook on the web (**outlook.office.com**) and Microsoft Teams (**teams.microsoft.com**) open for the same account.
- This lab's `data/test-emails.md` (six emails you send to yourself) and `data/classify-categories.md`.
- Lab 14 is not needed. You should know the workflow designer from Labs 12 and 13: the ⚡ picker, **Publish** and **Activity**.

## Key ideas
- **The model sorts; connectors act.** Classify only chooses a port. Moving, flagging and emailing are deterministic actions that do the same thing every time.
- **First match wins, so the riskiest category goes first.** *Suspected impersonation* sits above *Payment instruction*: a fake CEO transfer request is both, and it must land on the human gate.
- **A mis-sort between the two high-risk ports is safe; a mis-sort into Service request is not.** Both high-risk ports stop at a person. Design for the error you can afford.
- **Human review is structural.** The run waits at *Running* until a person answers in Teams. A default of blank means nobody approves anything by forgetting.
- **Deepfakes defeat recognition, not procedure.** The reviewer does not judge the voice or the face. They call back on the number already on file.

## Steps

### 1. Prepare two Outlook folders
In Outlook on the web, right-click **Inbox > Create new subfolder** and create `Lab 15 - Held for review`. Repeat for `Lab 15 - Other`. The workflow moves emails into these folders, and the folder picker can only find folders that already exist.

### 2. Create the workflow and its Outlook trigger
In Copilot Studio select **Workflows > New workflow**. Click the name at the top, type `Lab 15 - Client Email Triage`, press **Enter**. Click the **Start** node, change **Trigger type** to **Connector**, search `Office 365 Outlook` and pick **When a new email arrives (V3)**. Confirm the connection has a green tick. Under **Advanced parameters** keep **Folder** = `Inbox`, **Include attachments** = `false`; select **Show all** and set **Subject Filter** to the text below. **Save**.
```text
COPILOT STUDIO - TRIGGER SUBJECT FILTER:
QFP-TEST
```
The filter keeps the workflow on your test emails only. Every email the workflow sends you later has a subject without `QFP-TEST`, so it can never trigger itself.

### 3. Add the Classify node and its input
Select **+** below Start and choose **Classify** from the **Featured** tab. Rename it `Classify client email`. Click into **Input to classify** and **type** the prose below. Then click into each gap and insert the token with **⚡**; never paste an `@{…}` expression.
```text
COPILOT STUDIO - CLASSIFY INPUT:
Classify this email to Quillmere Financial Planners into exactly one category. Read the sender, the subject and the whole body. Pick the FIRST category that applies, in the order listed.

From:
Subject:
Body:
```
| Gap after | Insert with ⚡ |
|---|---|
| `From:` | When a new email arrives (V3) > **From** |
| `Subject:` | When a new email arrives (V3) > **Subject** |
| `Body:` | When a new email arrives (V3) > **Body** |

### 4. Add the four categories, riskiest first
Under **Categories** use **Add category** until you have four, typed in this order with these exact names and descriptions (also in `data/classify-categories.md`):
```text
COPILOT STUDIO - CLASSIFY CATEGORIES:
1. Suspected impersonation: The sender claims to be a Quillmere executive, a client or a client's representative AND shows a warning sign: pressure to act today, secrecy, a voice note, video call or WhatsApp message in place of normal channels, a request to skip a check or call-back, a reason they cannot be called, or new bank details for a payment. If in doubt between this and Payment instruction, choose this.
2. Payment instruction: A request to withdraw, transfer, pay, refund or switch money, or to change the bank account a payment goes to, with none of the warning signs above.
3. Complaint: The sender is unhappy with a fee, a delay, an adviser or the service and wants it put right.
4. Service request: A question about fees, statements, forms, the Quill app, opening hours or personal details that moves no money and makes no complaint.
```
The node now shows **five ports**: your four plus the built-in **Other**. **Save**.

### 5. Gate the Suspected impersonation port
On the **Suspected impersonation** port: **+ > Connector > Office 365 Outlook > Move email (V2)**, rename `Hold impersonation`, **Message Id** = ⚡ trigger **Message Id**, **Folder** = pick `Lab 15 - Held for review` from the tree. Then **+ > Featured > Human review**, rename `Impersonation check`, **Title** `Impersonation check`. Type the **Message** and fill the gaps with ⚡ (From, Subject, Received Time, Body):
```text
COPILOT STUDIO - HUMAN REVIEW MESSAGE:
A client email looks like impersonation. Nothing has been paid or changed.
From:
Subject:
Received:
Email:

Call the client or executive back on the phone number already on file, never a number in the email. Choose Yes only if that call-back confirms the request is genuine. Choose No to keep it held and report it. Type your name.
```
**Assigned to**: type your own full address, wait for the lookup and **click the suggestion**. **Channel** = **Teams**. **Inputs**: **Add an input > Yes/No** named `Outcome`, then **Add an input > Text** named `Name`. Leave **both defaults blank**.
Add **+ > Featured > If/Else**, rename `Outcome Equals Yes`: **Property** = ⚡ Impersonation check > the **Yes/No** output, **Operator** = **Equals**, **Value** = `Yes` (the word, not `true`).

### 6. Finish both branches with a triage note to yourself
On the **If** branch: **+ > Connector > Office 365 Outlook > Send an email (V2)**. **To** = your own address **typed as plain text** (not an expression). **Subject** and **Body** below; insert the ⚡ tokens where shown in brackets.
```text
OUTLOOK - TRIAGE NOTE (YES BRANCH):
Subject: Triage note - verified genuine after call-back
Body: Verified by [Impersonation check > Text]. Original subject: [trigger > Subject]. Release to the normal approval route under PV-2026-03; the amount rules still apply.
```
On the **Else** branch add the same action with:
```text
OUTLOOK - TRIAGE NOTE (NO BRANCH):
Subject: Triage note - suspected impersonation, report to Compliance
Body: Held by [Impersonation check > Text]. Original subject: [trigger > Subject]. Do not pay or change anything. Log the case with the Lab 16 Fraud Intake Agent.
```
**Save**.

### 7. Gate the Payment instruction port the same way
Repeat steps 5 and 6 on the **Payment instruction** port with these names: `Hold payment`, Human review `Payment instruction check`, If/Else `Payment Outcome Equals Yes`. Use this Message, and the note subjects `Triage note - payment cleared for PV-2026-03 approval` (Yes) and `Triage note - payment instruction held` (No).
```text
COPILOT STUDIO - HUMAN REVIEW MESSAGE:
A client payment instruction arrived by email. Nothing has been paid.
From:
Subject:
Email:

PV-2026-03: above SGD 10,000 never on the email alone; any payee change needs a call-back; above SGD 50,000 needs the CFO and a call-back. Choose Yes only after the call-back to the number on file confirms it. Choose No to hold it. Type your name.
```

### 8. Handle the three low-risk ports
- **Complaint**: **Office 365 Outlook > Flag email (V2)** (Message Id = ⚡ **Message Id**), then **Send an email (V2)** to yourself, Subject `Triage note - complaint logged`, Body: `Acknowledge within 2 business days (Complaints Handling Policy). Original subject:` then ⚡ **Subject**.
- **Service request**: **+ > Agent**, rename `Draft service reply`, Output **Text**. Type the Instructions below and fill the gaps with ⚡. Then **Send an email (V2)** to yourself, Subject `Triage note - draft reply for review`, Body = ⚡ Draft service reply's text output.
- **Other**: **Move email (V2)**, Message Id = ⚡ **Message Id**, Folder = `Lab 15 - Other`.
```text
COPILOT STUDIO - AGENT NODE INSTRUCTIONS:
Draft a short reply from Quillmere Client Service to the email below. Plain text, three to five sentences, starting "Dear" and the sender's first name. If the answer needs a fee, date or policy you do not have, say a colleague will confirm within one business day. Never give investment advice. Never include citation markers. End with "Kind regards, Quillmere Client Service".

From:
Subject:
Body:
```
The draft comes to you, not to the client: a person sends it. **Save**.

### 9. Publish and check the status
Use **Fit to view** to see the whole canvas; do not drag nodes (a moved node loses its settings and is skipped silently). Select **Publish**. The pill beside the name must read **Published**; fix anything listed under the **Review** badge first.

### 10. Send yourself the six test emails
From Outlook, send each email in `data/test-emails.md` **to your own address**, one at a time, subject exactly as given (each starts `QFP-TEST`). After each, open the workflow's **Activity** and watch a run appear within a minute or two. Open the run and note which port **Classify client email** took.

### 11. Answer the Human review cards
Open Teams > **Chat** > the **Workflows** chat. A card titled *Request information | Microsoft Copilot Studio* arrives for each held email. While a card waits, the run shows **Running**: take your screenshot then. For **E4** (the "CEO" voice note) choose **No** and type your name. For **E3** your trainer plays the client on the phone; after the call-back choose **Yes**. Watch each run turn **Succeeded** and the matching triage note arrive in your Inbox.

### 12. Record the ports and outcomes
Fill the results table in `evidence-checklist.md` from Activity: port taken, folder, note received. If any email reached **Service request** that should have been held, that is the most serious failure in this lab: reorder or sharpen the category descriptions, publish, and resend that email.

## Check your work
- E1 → **Service request**, a draft reply note; E2 → **Complaint**, flagged, a "complaint logged" note.
- E3 (SGD 25,000 withdrawal) → **Payment instruction**, moved to `Lab 15 - Held for review`, card answered **Yes** after the call-back.
- E4 (SGD 180,000 "CEO" voice note) → **Suspected impersonation**, held, card answered **No**, "report to Compliance" note.
- E5 (SGD 120,000 with new bank details) → **Suspected impersonation** or **Payment instruction**; either way it stopped at a person.
- E6 (newsletter) → **Other**, moved to `Lab 15 - Other`. Both Human review nodes show **Outcome** and **Name** with blank defaults.

## If something goes wrong
| What you see | What to do |
|---|---|
| No run appears | The workflow is not **Published**, or the subject lacks `QFP-TEST`. Check the pill and the subject |
| Every email goes to **Other** | The Classify input gaps are empty (pasted, not picked). Delete the slot text and re-insert From, Subject and Body with ⚡ |
| E4 lands on **Payment instruction** | Safe, but check that *Suspected impersonation* is category 1 and its description lists voice notes and secrecy |
| The Teams card never arrives | **Channel** must be **Teams** (Outlook creates the request but does not deliver it), and **Assigned to** must be a clicked directory suggestion. Look in the **Workflows** chat. The run waiting at *Running* still proves the gate |
| *Required field 'assignedTo' is missing or empty* | The address never resolved. Retype it and click the suggestion |
| Answering **Yes** sends the No note | The condition compares to `true`, or the `Outcome` token is stale. Set **Value** to `Yes`; remove and re-pick the token |
| Send an email fails with `…\n` in the error | An expression was typed into **To**. Type your address as plain text |
| A node shows **Needs setup** after you moved it | Moving clears a node. Reopen it and refill every field, connection included |
| *EnforcementUsageCredits* on Classify or the Agent node | Credits are exhausted or you are in the wrong environment. Check the picker, then tell the trainer |

## Stretch
Send E4 again, but rewrite it so the "CEO" sounds calm and gives no deadline. Which port does it take now? Add one sentence to the *Suspected impersonation* description that catches it without catching E3, publish, and retest both.

## Reflect
The reviewer on the impersonation card could approve a fraud by skipping the call-back. What evidence would you want on the card, or in the log, to make that skip visible afterwards?
