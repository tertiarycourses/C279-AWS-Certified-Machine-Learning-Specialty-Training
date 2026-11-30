# Lab 13: Capstone: Payment Approval Gate and User Acceptance Test

**Topic 3 · Practical Applications and Case Studies · 60 minutes · Day 3 · v7.0 · 30 November 2026**

On 21 June a SGD 120,000.00 withdrawal to a new bank account reached Quillmere through an adviser. Lab 12 would have logged it and told the requester "received". Now you put a person between the request and the money: a Human review gate whose answer starts blank, so a request nobody answers is a request nobody pays. Then you do what the CFO actually needs before go-live: lead a user acceptance test, record what failed, and sign it off or refuse to.

**Learning outcome:** LO3: Review and adopt new GAI technologies by reviewing use cases in finance operations.     **Maps to:** A3
**You will produce:** the published workflow `Lab 13 - Payment Approval Gate`, a completed `Quillmere-UAT-Test-Script.xlsx` (entry criteria, 8 test cases, defect log, exit criteria and sign-off) and the Case Study screenshot `CS-Task-3-<lastname>.png`.

## Before you start
- Copilot Studio with your `trainingN@tertiaryinfotech.onmicrosoft.com` account; environment **TGS-2026065050-Generative AI for Finance and Fintech** selected (never Default).
- Lab 12 completed: `Lab 12 - Payment Request Form`, and `Lab 12 - Payment Request Log.xlsx` (table `PaymentLog`) in OneDrive `Quillmere-Copilot-Finance/Lab Data/`. Missing? Upload the Lab 12 workbook from Lab 12's `data/` folder; you do not need the Lab 12 workflow itself.
- Microsoft Teams open on the same account (web or desktop): the approval card arrives in **Chat > Workflows**.
- Download `data/Quillmere-UAT-Test-Script.xlsx` and `data/Quillmere-Payment-Verification-Policy-PV-2026-03.txt`; upload the workbook to `Quillmere-Copilot-Finance/Lab-13/`.
- In class you are the approver for every band: the card is assigned to your own account.

## Key ideas
- **Human in the loop:** the Human review node always fires and the run waits at *Running* until a person submits the card. A model's "request help" toggle fires only when the model feels unsure; it is not a control.
- **Fail safe by default:** the Outcome input has **no default**. A pre-filled "Yes" turns the gate into a rubber stamp, and the canvas looks identical either way.
- **Log before the gate:** the request is in `PaymentLog` as `Awaiting approval` before anyone sees it, so an unanswered request is visible, not lost.
- **User acceptance test (UAT):** the business, not the builder, proves the system does what the policy needs. Entry criteria say when testing may start, test cases state the expected result before you run them, the defect log records every failure, and exit criteria decide sign-off.

## Steps

### 1. Clear the way and rebuild the trigger
In **Workflows**, switch the **Enabled** toggle of `Lab 12 - Log Payment Requests` **off**; both workflows watch the same form, and two enabled workflows mean two rows per request. Select **New workflow** and name it:
```text
COPILOT STUDIO - WORKFLOW NAME:
Lab 13 - Payment Approval Gate
```
Rebuild Lab 12's first two nodes (the designer has no Save As): **Start > Trigger type > Connector > Microsoft Forms > When a new response is submitted**, Form ID `Lab 12 - Payment Request Form`; then **+ > Get response details**, same Form ID, Response ID = ⚡ **Response Id**. **Save**.

### 2. Log the request before the gate
**+** below Get response details > **Connectors > Excel Online (Business) > Add a row into a table**. Rename it `Log request`. Location `OneDrive for Business`, Document Library `OneDrive`, File `Quillmere-Copilot-Finance > Lab Data > Lab 12 - Payment Request Log.xlsx`, Table `PaymentLog`. Map the columns exactly as in Lab 12, except **Status** = `Awaiting approval`. Leave Approver and DecisionAt empty. **Save**.

### 3. Add the Human review gate
**+** below Log request > **Featured** tab > **Human review** (also in the left **Add** panel). Confirm the **Connection** shows a green tick. Rename the node `Payment approval`.
- **Title**: type `Payment request ` then ⚡ **Client ID**, then ` - SGD `, then ⚡ **Amount (SGD)**.
- **Message**: type the text below; insert each `<token>` with ⚡ from *Get response details* (do not type the angle brackets).
```text
COPILOT STUDIO - HUMAN REVIEW MESSAGE (insert the <tokens> with the lightning picker):
Reference: <Response Id>
Client: <Client ID>
Request: <Request type> of SGD <Amount (SGD)>
Payee account changed: <Payee account changed?>
Requested by: <Requested by email>
Reason: <Reason>

Policy PV-2026-03: under SGD 10,000 finance officer; SGD 10,000 to 50,000 Finance Manager; over SGD 50,000 CFO plus call-back to the number on file. Any payee change: call the client on the number on file BEFORE you approve, whatever the amount.
Choose Yes to approve or No to reject, and write your reason in Comments. If you do nothing, nothing is paid.
```
- **Assigned to (first to respond)**: type your full work address, wait for the directory lookup and **click the suggestion** so it becomes a person chip.
- **Channel**: **Teams**. Never Outlook: on this tenant the Outlook channel creates the request and never delivers it.
- **Inputs**: **Add an input > Yes/No**, label `Outcome`; **Add an input > Text**, label `Comments`. Leave **both defaults blank**.

**Save**.

### 4. Branch on the decision
**+** below Payment approval > **If/Else**. Rename it `Outcome is Yes`. Condition: **Property** = ⚡ *Payment approval* > **Yes/No**; **Operator** = **Equals**; **Value** = type `Yes` (the string; never `true`). The **Else** branch appears automatically.

### 5. Build the reject path first
On the **Else** branch: **+ > Excel Online (Business) > Update a row**. Rename it `Record rejection`. Same Location, Document Library, File and Table. **Key Column** = `RequestID`; **Key Value** = ⚡ **Response Id** (the same token Log request used). Set **Status** = `Rejected`; **Approver** = type your own work address (the resolved approver); **DecisionAt** = `</>` `utcNow()`; **Comments** = ⚡ *Payment approval* > **Text**. Leave the other columns empty so they keep their values. Then **+ > Send an email (V2)**, rename `Send rejection`: To = ⚡ **Requested by email**; Subject `Payment request not approved - ` + ⚡ **Client ID**; Body states that nothing will be paid and quotes ⚡ **Text** as the reason. **Save**.

### 6. Route approvals by amount
On the **If** branch: **+ > If/Else**. Rename it `Over SGD 50,000`. **Property**: insert ⚡ **Amount (SGD)**, then open **`</>`** beside the field and wrap what it shows in `float( … )`, so the condition compares a number, not text. **Operator** = **is greater than**; **Value** = `50000`. Policy PV-2026-03 says *over* 50,000, so exactly 50,000.00 must take the Else branch.
```text
COPILOT STUDIO - EXPRESSION PATTERN (keep the question id exactly as the editor shows it):
float(outputs('Get_response_details')?['body/r<question id>'])
```
If the `</>` view does not show the token's reference, open a Lab 12 run > **Get response details > Run Details > Outputs**, find the key whose value is the amount (it starts with `r`), and type the pattern with that key.

### 7. Build both approve paths
Inside **Over SGD 50,000**:
- **If** branch: **Update a row** `Record CFO approval` (Key Column `RequestID`, Key Value ⚡ **Response Id**, Status `Approved - release after CFO call-back`, Approver = your address, DecisionAt `utcNow()`, Comments ⚡ **Text**), then **Send an email (V2)** `Send CFO-band approval`: Subject `Payment request approved subject to call-back - ` + ⚡ **Client ID**; Body says Quillmere will call the client on the number on file before release.
- **Else** branch: **Update a row** `Record approval` (Status `Approved`, the same other fields), then **Send an email (V2)** `Send approval`: Subject `Payment request approved - ` + ⚡ **Client ID**.

Check that no branch is empty. **Save**, then **Publish**. The pill reads **Published**.

### 8. Capture your Case Study evidence now
Click the **Payment approval** node so its panel shows the Outcome input with an empty default, the **Assigned to** person chip and Channel **Teams**. Zoom the canvas out until `Outcome is Yes` and both of its branches are visible beside the panel. Take the screenshot `CS-Task-3-<lastname>.png` (see Case Study evidence below).

### 9. Open the UAT script and pass the entry gate
Open `Quillmere-UAT-Test-Script.xlsx` from `Lab-13`. Read **Read Me**: you are the UAT lead. On **Entry Criteria**, set each row E1-E7 to Yes only when you have checked it. Do not start testing while any row is No.

### 10. Run the test cases
On **Test Cases**, submit the form once for each of UAT-01 to UAT-06 using the Client ID, type, amount and payee value in the row, with your own address in **Requested by email**. Submit UAT-03 first and leave its card alone: it is the fail-safe test and needs ten minutes of silence. For each other case, open Teams **Chat > Workflows**, read the card (UAT-07: is anything pre-selected?), take the action in the row and submit. Cards can take one to two minutes to arrive. After each decision, check **Activity** and `PaymentLog`, then fill **Actual result** and **Pass/Fail**. Finish with UAT-08 on the workbook. Ask Copilot to help you write up, never to decide a result.
```text
COPILOT CHAT - WORK:
Using the attached Quillmere-UAT-Test-Script.xlsx, summarise my UAT run for the CFO in under 120 words: cases passed, failed and blocked, open defects by severity, and whether every exit criterion is met. Quote the test IDs. Do not change any result and do not recommend sign-off if an exit criterion is No.
```

### 11. Log every failure, fix, retest
For any Fail or Blocked case, add a row to **Defect Log**: what happened, what the policy expected, the steps to reproduce, severity, owner. Fix the workflow (one change at a time), **Publish** again, rerun only that case and record the retest result. A card that never arrives is a defect too (Blocked, severity Medium); the run parked at *Running* still proves UAT-03.

### 12. Decide sign-off
On **Exit and Sign-off**, read the formula summary, mark X1-X5, and fill the sign-off table: your decision as UAT lead (Accept / Accept with conditions / Reject), with conditions written out. Your neighbour or the trainer role-plays Priya Nair (Finance Manager) and Daniel Rahman (CFO). If any Critical or High defect is open, the only honest decision is Reject.

## Check your work
- Workflow `Lab 13 - Payment Approval Gate` is Published; Lab 12's workflow is off.
- The Human review node: Teams channel, a person chip in Assigned to, Outcome (Yes/No) and Comments (Text) with blank defaults.
- `Outcome is Yes` compares Equals `Yes`; the Else (reject) branch updates PaymentLog and emails; the If branch splits at SGD 50,000.
- PaymentLog after UAT: UAT-01 `Approved`, UAT-02 `Rejected`, UAT-03 still `Awaiting approval` with no Approver or DecisionAt, UAT-04 (SGD 120,000.00) `Approved - release after CFO call-back`, UAT-05 (SGD 50,000.00) `Approved`, UAT-06 `Rejected`.
- The UAT workbook has every Actual result, Pass/Fail, any defects with retests, X1-X5 and a sign-off decision.

## If something goes wrong
| What you see | What to do |
|---|---|
| No card in Teams; the run shows *Running* | Wait two minutes; look in **Chat > Workflows**, not the Approvals app. Check Channel = Teams and Assigned to is a clicked person chip. If it still does not arrive, log a Blocked defect; the parked run still passes UAT-03. |
| `Required field 'assignedTo' is missing or empty` | The address was typed and tabbed away. Retype it and click the directory suggestion. |
| Approving does nothing; every run takes Else | Value must be `Yes`, not `true`. If you deleted and re-created the Outcome input, remove the token in Property and pick it again. |
| The run fails at `Over SGD 50,000` with a type error, or 120,000 takes the Else branch | The Forms amount is text. Wrap the Amount token in `float()` (Step 6). Log it as a defect, fix, retest UAT-04 and UAT-05. |
| `Update a row` cannot find the row | Key Column must be `RequestID` and Key Value the same ⚡ **Response Id** token that `Log request` wrote. |
| Two rows per submission | `Lab 12 - Log Payment Requests` is still enabled. Switch it off. |
| Publish fails with `EnforcementUsageCredits` | The environment is out of Copilot Credits. Tell the trainer. |
| A node shows *Needs setup* after you moved it | Moving a node clears it. Reopen it and fill every field again. |

## Stretch
Route the card by band: replace the single gate with an If/Else on the amount before the gate and give each band its own Human review, assigned to the role in PV-2026-03 (in class, all to you). Add UAT cases for each band and rerun the regression set.

## Reflect
Your Approver column is a typed address and the platform records only the responder's object ID. Would an auditor accept that as evidence of who approved SGD 120,000.00, and what would you change before go-live?

## Case Study evidence
This lab is the evidence for **CS Task 3 (A3)**: "Build the finance agent flow and add a human approval gate whose default outcome is blank so that inaction fails safe. (Lab 13.)"

Capture **one** screenshot of the workflow designer, saved as `CS-Task-3-<lastname>.png`, in which all of these are visible:
- the **Payment approval** (Human review) node panel open, showing the **Outcome** input with its **default left blank**;
- the **resolved approver**: Assigned to shows your account as a person chip, Channel = Teams;
- on the canvas, the `Outcome is Yes` If/Else with **both** the approve branch and the reject branch built (not empty).

Crop out passwords and anything outside the browser window. Keep your completed `Quillmere-UAT-Test-Script.xlsx` as supporting evidence.
