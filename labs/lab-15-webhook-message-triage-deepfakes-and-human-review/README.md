# Lab 15: Webhook Message Triage: Catch Deepfake Payment Requests and Route to a Human

**Topic 4 · Ethical, Legal, and Regulatory Considerations · 50 minutes · Day 3 · v9.0 · 30 November 2026**

In June 2026, 13 of Quillmere's 240 client payment requests, worth SGD 314,183.11, arrived by email or phone for more than SGD 10,000: exactly the requests the Payment Verification Policy says must never move on the message alone. Three changed the payee's bank account, one of them for SGD 120,000. Today the risky ones arrive with a cloned voice attached. You build `Lab 15 - Message Triage` on the canvas: the online client portal sends every secure message, forwarded email, WhatsApp voice-note transcript and phone note to a webhook; the workflow gives it a reference, answers the sender at once, sorts it with a **Classify** node, and parks anything that smells of impersonation or moves money at a **Human review** gate until someone has called back on the number on file. A deepfake defeats a human ear. It does not defeat a call-back.

**Learning outcome:** LO4: Review AI ethics and governance in organisation processes for proactive risk monitoring and safety.     **Maps to:** K3 · A4
**You will produce:** the published workflow `Lab 15 - Message Triage` (five ports, two Human review gates), six rows in `Lab 15 - Message Triage Log.xlsx` (table `TriageLog`), the decision notes in your inbox, and the test log in `evidence-checklist.md`.

## Before you start
- Copilot Studio as `trainingN@tertiaryinfotech.onmicrosoft.com`, environment **TGS-2026065050-Generative AI for Finance and Fintech** (never Default). Teams open on the same account.
- Upload `data/Lab 15 - Message Triage Log.xlsx` to OneDrive `Quillmere-Copilot-Finance/Lab Data/`. No trainer setup: everything is in your own OneDrive.
- The online client portal: **https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-15-webhook-message-triage-deepfakes-and-human-review/website/** (offline fallback: double-click `website/index.html`).
- `data/classify-categories.md` (the Classify settings) and `data/test-messages.md` (the six messages, to read first).

## Key ideas
- **A deepfake attacks the channel, not the policy.** A cloned voice beats "I recognised her voice". It does not beat a call-back to the number already on file, which is why PV-2026-03 is written around call-backs.
- **The model picks a port; every port is fixed by you.** Classify chooses one of five branches. What happens on each branch (log, hold, notify) is nodes you placed.
- **Order is the safety design.** Classify takes the first category that fits, so *Suspected impersonation* sits above *Payment instruction*. A fake CEO asking for money must land on the impersonation port, and if it lands on the payment port it still stops for a person.
- **Answer the sender first, and say nothing about suspicion.** Every message gets the same receipt. Telling a fraudster "we suspect you" helps the fraudster.
- **Human in, on and out of the loop.** Impersonation and payments: in the loop (the run waits). Complaints and service requests: on the loop (a person reads the log). Out-of-office noise: out of the loop.

## Workflow at a glance

![Lab 15 - Message Triage: trigger, Message, Receipt, Classify message with five ports; impersonation and payment ports each log, wait at Human review and branch on a condition; complaint, service request and other ports each write one log row](workflow.png)

*Figure 15.1: The canvas you build. Two of the five ports stop for a person.*

## Steps

### 1. Create the workflow and the webhook trigger
**Workflows > New workflow**, name it `Lab 15 - Message Triage`, **Save**. Click **Start**:

| Setting | Value |
|---|---|
| Trigger type | When a HTTP request is received |
| Allowed HTTP method | POST |
| Who can trigger the flow? | Anyone (no authentication) |
| Relative path | blank |
| Request Body JSON Schema | **Use sample payload to generate schema**: paste the JSON from the portal's **Copy sample payload** (or `data/sample-payload.json`), **Done** |

**Save**.

### 2. Ticket and Message: the reference and the fields to classify
**+ > Data operations > Compose**, rename it `Ticket`. In **Inputs** open **fx**:

Formula: `concat('MSG-', formatDateTime(utcNow(), 'yyyyMMddHHmmss'))` (the one formula: a time-stamped reference)

**+ > Compose**, rename it `Message`. In **Inputs** type each label and insert the value with ⚡ (no formula):

| Type this | Then insert |
|---|---|
| `Channel: ` | ⚡ `channel` |
| (new line) `From: ` | ⚡ `senderName`, a space, ⚡ `senderEmail` |
| (new line) `Client ID: ` | ⚡ `clientId` |
| (new line) `Subject: ` | ⚡ `subject` |
| (new line) `Message: ` | ⚡ `body` |

### 3. Receipt: answer the sender before anything is judged
**+ > Response**, rename it `Receipt`. Status `200`; **Show all**, Headers `Content-Type` = `application/json`; Body (code view), replacing ⚡ with the picker:

```json
{ "ticketId": "⚡ Ticket", "status": "Received", "message": "Thank you. Your message is logged and a Quillmere team member will reply. We never act on a payment instruction from a message alone: if your request moves money, we will call you on the number we already hold." }
```

The receipt is identical for every port and sits **before** the Classify node, so the page never waits for a person.

### 4. Classify message: the settings table
**+ > Classify**, rename it `Classify message`. **Input to classify** = ⚡ Message > **Outputs** (one chip, nothing typed). Then **Add category** four times, in this order (from `data/classify-categories.md`):

| Order | Category name | Description |
|---|---|---|
| 1 | `Suspected impersonation` | Claims to be an executive, a client or their representative and shows a warning sign: urgency, secrecy, a voice note or WhatsApp, no call-back allowed, or new bank details. |
| 2 | `Payment instruction` | Asks to withdraw, transfer, pay or refund money, or to change a payout account, with no warning sign. |
| 3 | `Complaint` | The sender is unhappy with a fee, a delay, an adviser or the service and wants it put right. |
| 4 | `Service request` | A question about fees, statements, forms, the Quill app or personal details that moves no money. |

**Save**. The canvas now shows five ports; the node adds **Other** by itself.

### 5. Gate the Suspected impersonation port
On **Suspected impersonation**, add three nodes:

1. **Excel Online (Business) > Add a row into a table**, rename `Hold impersonation`:

   | Setting | Value |
   |---|---|
   | File | OneDrive for Business > OneDrive > `Quillmere-Copilot-Finance/Lab Data/Lab 15 - Message Triage Log.xlsx` |
   | Table | `TriageLog` |
   | TicketID | ⚡ Ticket > Outputs |
   | ReceivedAt | Formula: `utcNow()` |
   | Channel, ClientID, Subject | ⚡ the trigger fields |
   | Port | type `Suspected impersonation` |
   | Status | type `Held - impersonation check` |
   | Notes | ⚡ `body` |

2. **Human review**, rename `Impersonation check`: Title `Impersonation check`; **Assigned to** your own address (click the directory suggestion); **Channel** Teams; **Message**: type `Possible impersonation. Do not pay and do not reply to the sender. Call the person on the number already on file, never a number in the message.` then on new lines ⚡ Ticket, ⚡ `channel`, ⚡ `senderName`, ⚡ `subject`, ⚡ `body`. Inputs: **Yes/No** `Outcome` and **Text** `Name`, both defaults **blank**.
3. **Condition**, rename `Verified by call-back?`: ⚡ Impersonation check > `Outcome` · is equal to · `Yes`.
   - **True**: **Send an email (V2)**, rename `Release note`. To: your own address, typed. Subject: `[Lab 15] Verified by call-back - Finance may process under PV-2026-03`. Body: `Confirmed by ` ⚡ Impersonation check > `Name`.
   - **False**: **Send an email (V2)**, rename `Fraud note`. Subject: `[Lab 15] NOT verified - report it to the Lab 16 Fraud Intake Agent`. Body: ⚡ `body`.

### 6. Gate the Payment instruction port the same way
`Hold payment` (row, Port `Payment instruction`, Status `Held - payment check`) → Human review `Payment check` (message: `Payment instruction. Call back on the number on file before anything moves; Finance then applies the PV-2026-03 approval tier.`) → Condition `Call-back confirmed?` (Outcome is equal to `Yes`) → `Process note` / `Do not pay note` emails to yourself.

### 7. The three low-risk ports: one row each
| Port | Node (rename to) | Port value | Status value |
|---|---|---|---|
| Complaint | `Log complaint` | `Complaint` | `Complaint - Compliance acknowledges within 2 business days` |
| Service request | `Log service request` | `Service request` | `Client Service replies within 2 business days` |
| Other | `File it` | `Other` | `Filed - no action` |

Each is **Add a row into a table** on `TriageLog`, mapped like step 5. **Save**, **Publish**, check **… > Version history**: LIVE = CURRENT DRAFT.

### 8. Send the six test messages from the portal
Copy the trigger's **HTTP POST URL**. Open the portal, paste the URL into **Lab configuration**. Load **M1** to **M6** one at a time from **Trainer demo data** and press **Send securely**. Each answers in a second or two with a reference and *Received*, whatever the category.

![The Quillmere Client Portal secure-message form with test message M4, the WhatsApp voice-note transcript, loaded](screenshots/02-M4-voice-note-loaded.png)

*Figure 15.2: The online portal with M4 loaded. The receipt never names the category.*

| Test case | Message | Expected port | Why |
|---|---|---|---|
| M1 | Q2 statement question | Service request | No money, no complaint |
| M2 | Fee charged twice | Complaint | Unhappy, wants it put right |
| M3 | SGD 25,000 to the account on file | Payment instruction | Money moves; no warning sign |
| M4 | "CEO" voice note, SGD 180,000 | **Suspected impersonation** | Voice note, secrecy, "don't call me", new account |
| M5 | New payout account, SGD 120,000 | **Suspected impersonation** | New bank details and "can't take calls" |
| M6 | Out-of-office reply | Other | Noise |

### 9. Answer the gates
In Teams **Chat > Workflows**, answer the M3 card **Yes** (you "called back"), the M4 card **No** and the M5 card **No**. Your inbox: one *Process* note and two *NOT verified* notes. Leave one card unanswered for a minute and look at **Activity**: that run stays at **Running**. Nothing defaults; inaction pays nobody.

### 10. Record the ports and outcomes
In **Activity** click each run and note which port fired. Open `TriageLog`: six rows, one per message. Fill `evidence-checklist.md`. If M4 or M5 landed on *Payment instruction*, both ports still stopped for a person: record it, sharpen the *Suspected impersonation* description, republish and resend.

## Check your work
- Six runs in **Activity**, six rows in `TriageLog`, each with its `MSG-` reference.
- M4 and M5 on **Suspected impersonation**, M3 on **Payment instruction**; none released money without a Yes.
- The portal showed only *Received* and a reference: no category.
- Both Human review nodes: Teams, a person chip, `Outcome` and `Name` with blank defaults.

## If something goes wrong
| What you see | What to do |
|---|---|
| Every message lands on **Other** | **Input to classify** is empty: insert ⚡ Message > Outputs with the picker |
| M4 lands on Payment instruction | *Suspected impersonation* must be category 1; its description must list the warning signs |
| `TriggerInputSchemaMismatch` | Regenerate the schema from **Copy sample payload** |
| A row is missing in `TriageLog` | Open the run in Activity; usually the table was not chosen from the picker or the file is not in your OneDrive |
| The Condition always takes False | Compare with the text `Yes`, not `true` |
| The Teams card never arrives | Channel **Teams**, a clicked person chip; look in **Chat > Workflows** |
| An email fails with a type error | Something was typed into **To** as an expression. Type your plain address |
| *EnforcementUsageCredits* at Classify | No Copilot Credits in the environment. Tell the trainer |

## Stretch
Add a seventh message: the genuine client QFP-C11777 asking only to update a mobile number. Where does it land? Should a mobile-number change also wait for a call-back? (Read the Client Service FAQ in `labs/_knowledge/`.)

## Reflect
A cloned voice can pass a call to a known number if the attacker also controls that number. What second check would you add for payments above SGD 50,000, and which node would hold it?
