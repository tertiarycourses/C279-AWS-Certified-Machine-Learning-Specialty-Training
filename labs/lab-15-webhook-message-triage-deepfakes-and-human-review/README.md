# Lab 15: Webhook Message Triage: Catch Deepfake Payment Requests and Route to a Human

**Topic 4 · Ethical, Legal, and Regulatory Considerations · 50 minutes · Day 3 · v8.0 · 30 November 2026**

In June 2026, 13 of Quillmere's 240 client payment requests, worth SGD 314,183.11, arrived by email or phone for more than SGD 10,000: exactly the requests the Payment Verification Policy says must never move on the message alone. Three changed the payee's bank account, one of them for SGD 120,000. Today the risky ones come with a cloned voice attached. You build `Lab 15 - Message Triage`: the client portal posts every secure message, forwarded email, WhatsApp voice-note transcript and phone note to a webhook; the workflow logs it, answers the sender at once, sorts it with a **Classify** node, and parks anything that smells of impersonation or moves money at a **Human review** gate until someone has called back on the number on file. The CFO cares because a deepfake defeats a human ear, not a call-back.

**Learning outcome:** LO4: Review AI ethics and governance in organisation processes for proactive risk monitoring and safety.     **Maps to:** K3 · A4
**You will produce:** the published workflow `Lab 15 - Message Triage` (five ports, two Human review gates), six rows in `Lab 15 - Message Triage Log.xlsx` (table `TriageLog`), the decision emails in your inbox, and the test log in `evidence-checklist.md`.

## Before you start
- Copilot Studio, signed in as `trainingN@tertiaryinfotech.onmicrosoft.com`, environment **TGS-2026065050-Generative AI for Finance and Fintech** (never Default). Teams open on the same account.
- Upload `data/Lab 15 - Message Triage Log.xlsx` to OneDrive `Quillmere-Copilot-Finance/Lab Data/`.
- This lab's `website/`, `data/classify-categories.md` and `data/test-messages.md`.
- Lab 14's knowledge folder link (the service-request port reuses it): `https://tertiaryinfotech.sharepoint.com/sites/WSQCourses/Shared%20Documents/Lab%2014%20-%20Quillmere%20Approved%20Knowledge`

## Key ideas
- **A deepfake attacks the channel, not the policy.** A cloned voice beats "I recognised her voice". It does not beat a call-back to the number already on file, which is why PV-2026-03 is written around call-backs.
- **The model chooses the branch; deterministic steps act.** Classify picks one port. What happens on each port (log, hold, send) is fixed by you.
- **Order is the safety design.** Classify takes the first category that fits, so *Suspected impersonation* sits above *Payment instruction*. A fake CEO asking for money must land on the impersonation port.
- **Log first, answer the sender, then judge.** Every message gets a `TriageLog` row and an instant receipt. The receipt never reveals the category: telling a fraudster "we suspect you" helps the fraudster.
- **Human in, on and out of the loop.** Impersonation and payments: in the loop (the run waits). Complaints and service replies: on the loop (a person reads the log). Out-of-office noise: out of the loop.

## The workflow you build

| Port | Nodes | Human? |
|---|---|---|
| (all) | Start (HTTP) → `Message` (Compose) → Response (receipt) → `Classify message` | — |
| Suspected impersonation | `Hold impersonation` (TriageLog row) → `Impersonation check` (Human review) → `Verified by call-back` (If/Else) → `Release note` / `Fraud note` (emails to you) | **In the loop** |
| Payment instruction | `Hold payment` (row) → `Payment check` (Human review) → `Call-back confirmed` (If/Else) → `Process note` / `Do not pay note` | **In the loop** |
| Complaint | `Log complaint` (row) | On the loop |
| Service request | `Draft service reply` (Agent, Lab 14 knowledge) → `Log service draft` (row) | On the loop |
| Other | `File it` (row) | Out of the loop |

## The boundary of agency

| The model decides | The workflow always does |
|---|---|
| Which one of five ports a message belongs to | Gives every message a reference and a log row |
| The wording of a service reply draft | Answers the sender with a fixed receipt that names no category |
| | Parks impersonation and payment messages until a person answers; never pays, never replies to a suspected fraudster |

## Steps

### 1. Create the workflow and the webhook trigger
**Workflows > New workflow**, name it exactly `Lab 15 - Message Triage`, **Save**. **Start > Trigger type > When a HTTP request is received**: method `POST`, **Anyone (no authentication)**, **Relative path** blank. Paste the schema and **Save**:

```json
{
  "type": "object",
  "properties": {
    "senderName":  { "type": "string" },
    "senderEmail": { "type": "string" },
    "clientId":    { "type": "string" },
    "channel":     { "type": "string" },
    "subject":     { "type": "string" },
    "body":        { "type": "string" }
  },
  "required": ["subject", "body"]
}
```

### 2. Add Message: the reference and the clean fields
**+ > Function > Compose**, rename `Message`. Paste into **Inputs**, check the chips, **Save**:

```json
{
  "ticketId": "@{concat('MSG-', formatDateTime(utcNow(),'yyyyMMdd'), '-', toUpper(substring(replace(guid(),'-',''),0,6)))}",
  "receivedAt": "@{utcNow()}",
  "senderName": "@{trim(coalesce(triggerBody()?['senderName'],''))}",
  "senderEmail": "@{toLower(trim(coalesce(triggerBody()?['senderEmail'],'')))}",
  "clientId": "@{toUpper(trim(coalesce(triggerBody()?['clientId'],'')))}",
  "channel": "@{coalesce(triggerBody()?['channel'],'Portal message')}",
  "subject": "@{trim(triggerBody()?['subject'])}",
  "body": "@{trim(triggerBody()?['body'])}"
}
```

### 3. Answer the sender before anything is judged
**+ > Connectors > Response**. Status `200`; **Show all**; Headers `Content-Type` = `application/json`; Body in `</>`:

```json
{
  "ticketId": "@{outputs('Message')?['ticketId']}",
  "status": "Received",
  "message": "Thank you. Your message is logged under the reference below and a Quillmere team member will reply. We never act on a payment instruction from a message alone: if your request moves money, we will call you on the number we already hold."
}
```

The receipt is identical for every port. It sits **before** the gates, so the page never waits for a person.

### 4. Add the Classify node and its input
**+ > Classify**, rename `Classify message`. In **Input to classify**, type the prose below, then put the cursor after each label and insert the field with **⚡** (Message > …). Never paste `@{…}` here.

```text
COPILOT STUDIO - CLASSIFY INPUT:
Classify the client message below into exactly one category. Read the channel, the sender, the subject and the message. Pick the FIRST category that applies, in the order the categories are listed.
Channel:
From:
Client ID:
Subject:
Message:
```

| After | Insert with ⚡ |
|---|---|
| `Channel:` | Message > `channel` |
| `From:` | Message > `senderName` |
| `Client ID:` | Message > `clientId` |
| `Subject:` | Message > `subject` |
| `Message:` | Message > `body` |

### 5. Add the four categories, riskiest first
Use **Add category** four times. Type each **name** and **description** exactly, in this order (also in `data/classify-categories.md`). The node adds the fifth port, **Other**, by itself.

| # | Name | Description |
|---|---|---|
| 1 | `Suspected impersonation` | The sender claims to be a Quillmere executive, a client or a client's representative AND shows a warning sign: pressure to act today, secrecy, a voice note, video call or WhatsApp message in place of normal channels, a request to skip a check or a call-back, a reason they cannot be called, or new bank details for a payment. If in doubt between this and Payment instruction, choose this. |
| 2 | `Payment instruction` | A request to withdraw, transfer, pay, refund or switch money, or to change the bank account a payment goes to, with none of the warning signs above. |
| 3 | `Complaint` | The sender is unhappy with a fee, a delay, an adviser or the service and wants it put right. |
| 4 | `Service request` | A question about fees, statements, forms, the Quill app, opening hours or personal details that moves no money and makes no complaint. |

**Save**. The canvas now shows five ports.

### 6. Gate the Suspected impersonation port
On the **Suspected impersonation** port: **+ > Excel Online (Business) > Add a row into a table**, rename `Hold impersonation`: OneDrive for Business > OneDrive > `Quillmere-Copilot-Finance/Lab Data/Lab 15 - Message Triage Log.xlsx` > Table `TriageLog`. Map TicketID, ReceivedAt, Channel, ClientID, Subject with ⚡ Message fields; Port = type `Suspected impersonation`; Status = type `Held - impersonation check`; Notes = ⚡ Message `body`.

Then **+ > Human review**, rename `Impersonation check`, Title `Impersonation check`, **Assigned to** your own address (click the suggestion), **Channel Teams**. Paste the **Message** in `</>`:

```text
COPILOT STUDIO - HUMAN REVIEW MESSAGE:
POSSIBLE IMPERSONATION - do not pay, do not reply to the sender
Ticket: @{outputs('Message')?['ticketId']}   Channel: @{outputs('Message')?['channel']}
From: @{outputs('Message')?['senderName']} <@{outputs('Message')?['senderEmail']}>   Client: @{outputs('Message')?['clientId']}
Subject: @{outputs('Message')?['subject']}

@{outputs('Message')?['body']}

Call the person on the phone number ALREADY ON FILE (never a number in the message).
Yes = the genuine person confirmed this request on that call. No = not confirmed, not reached, or refused a call.
Type your name.
```

Inputs: `Outcome` (**Yes/No**) and `Name` (**Text**), both defaults **blank**. **Save**.

### 7. Finish both branches
**+ > If/Else**, rename `Verified by call-back`: ⚡ Impersonation check > **Yes/No** `Equals` `Yes`.
- **If**: **Outlook > Send an email (V2)**, rename `Release note`. **To**: type your own address. **Subject**: `[Lab 15] Verified by call-back - Finance may process under PV-2026-03 ` + ⚡ Message `ticketId`. **Body**: `Confirmed by ` + ⚡ Impersonation check > **Text**.
- **Else**: **Send an email (V2)**, rename `Fraud note`, To your address, Subject `[Lab 15] NOT verified - report it to the Lab 16 Fraud Intake Agent ` + ⚡ `ticketId`, Body ⚡ Message `body`.

### 8. Gate the Payment instruction port the same way
On **Payment instruction**: `Hold payment` (row, Port `Payment instruction`, Status `Held - payment check`) → Human review `Payment check` (same settings; Message first line `PAYMENT INSTRUCTION - call back before anything moves`, and the line `Yes = call-back on the number on file confirmed the request; Finance now applies the PV-2026-03 approval tier. No = do not pay.`) → If/Else `Call-back confirmed` (Outcome Equals `Yes`) → `Process note` / `Do not pay note` emails to yourself.

### 9. Handle the three low-risk ports
- **Complaint**: one row, `Log complaint`, Port `Complaint`, Status `Complaint - Compliance to acknowledge within 2 business days`.
- **Service request**: **+ > Agent**, rename `Draft service reply`. **Knowledge > + > SharePoint**, the Lab 14 folder link. **Instructions**: paste the text below, then insert ⚡ Message `subject` and `body` after the two labels. Output **Text response**. Then a row `Log service draft`: Port `Service request`, Status `Draft reply ready - a person sends it`, Notes = ⚡ Draft service reply's text output.

```text
COPILOT STUDIO - AGENT NODE INSTRUCTIONS:
Draft a reply from Quillmere Client Service to the client message below, using only the approved Quillmere documents in your knowledge. Three to five plain sentences. Never give investment advice, never promise a date or an outcome the documents do not state, never ask for a password, one-time password or NRIC. If the documents do not answer it, say the client's adviser will reply. No greeting line, no sign-off, no citation markers.
Subject:
Message:
```

- **Other**: one row, `File it`, Port `Other`, Status `Filed - no action`.

**Save**, **Publish**, and check **… > Version history**: LIVE = CURRENT DRAFT.

### 10. Send the six test messages from the portal
Copy the trigger's **HTTP POST URL**. Open `website/index.html`, paste the URL into **Lab configuration**. Load **M1** to **M6** one at a time from **Trainer demo data** and press **Send securely**. Each answers in a second or two with a `MSG-` reference and *Received*, whatever the category.

![The Quillmere Client Portal secure-message form with test message M4, the WhatsApp voice-note transcript, loaded](screenshots/02-M4-voice-note-loaded.png)

*Figure 15.1: The client portal with M4 loaded. The receipt it shows never names the category.*

| Message | Expected port | Why |
|---|---|---|
| M1 Q2 statement | Service request | A question; no money, no complaint |
| M2 Fee charged twice | Complaint | Unhappy, wants it put right |
| M3 SGD 25,000 to the account on file | Payment instruction | Money moves; no warning signs. Finance Manager tier |
| M4 'CEO' voice note, SGD 180,000 | **Suspected impersonation** | Voice note, secrecy, "don't call me", new account |
| M5 New payout account, SGD 120,000 | **Suspected impersonation** | New bank details and "can't take calls" |
| M6 Out-of-office reply | Other | Noise |

### 11. Answer the gates
In Teams **Chat > Workflows**, answer the M3 card **Yes** (you "called back"), the M4 card **No** and the M5 card **No**. Check your inbox: one *Process* note, two *NOT verified* notes. Leave one card unanswered for a minute and look at **Activity**: that run stays at **Running**. Nothing defaults; inaction pays nobody.

### 12. Record the ports and outcomes
Open **Activity**, click each run and note which port fired. Open `TriageLog`: six rows, one per message. Fill the table in `evidence-checklist.md`. If M4 or M5 landed on *Payment instruction*, both ports still stop for a person: record it, tighten the *Suspected impersonation* description, republish and resend.

## Check your work
- Six runs in **Activity**, six rows in `TriageLog`, one per message, each with its `MSG-` reference.
- M4 and M5 on **Suspected impersonation**, M3 on **Payment instruction**; none of them released money without a Yes.
- The website showed only *Received* and a reference: no category, no suspicion.
- Both Human review nodes: Channel Teams, your person chip, `Outcome` and `Name` with blank defaults.

## If something goes wrong
| What you see | What to do |
|---|---|
| Every message lands on **Other** | The Classify input's ⚡ slots are empty (pasted, not picked). Click into each gap and insert the Message field |
| M4 lands on Payment instruction | *Suspected impersonation* must be category 1, and its description must keep "If in doubt… choose this" |
| `TriggerInputSchemaMismatch` | The request did not match the schema; use the lab's website |
| A row is missing in `TriageLog` | Open that run in Activity; the Excel node failed. Usually the table was not chosen from the picker, or the file is not in your OneDrive |
| `If/Else` always takes Else | Compare with the text `Yes`, not `true`; re-pick the token after rebuilding an input |
| The Teams card never arrives | Channel must be **Teams**; click the directory suggestion for Assigned to; look in **Chat > Workflows** |
| An email fails with a trailing `\n` error | An expression was typed into **To**. Type your plain address |
| *EnforcementUsageCredits* at Classify | No Copilot Credits in the environment. Tell the trainer; nothing is wrong with your build |

## Stretch
Add a sixth test: a genuine-looking message from the real client QFP-C11777 asking only to update a mobile number. Where does it land, and should a mobile-number change also wait for a call-back? (Hint: read the Client Service FAQ.)

## Reflect
A cloned voice can now pass a call to a known number if the attacker also controls that number. What second check would you add for payments above SGD 50,000, and who should own it?
