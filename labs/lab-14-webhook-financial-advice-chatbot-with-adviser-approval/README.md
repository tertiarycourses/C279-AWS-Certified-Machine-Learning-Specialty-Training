# Lab 14: Webhook Financial Advice Chatbot with FAA Guardrails and Adviser Approval

**Topic 4 · Ethical, Legal, and Regulatory Considerations · 45 minutes · Day 3 · v9.0 · 30 November 2026**

A visitor on Quillmere's website types *"I'm 55 with SGD 400,000 from selling my flat. Which portfolio should I put it in?"* Under the Financial Advisers Act only a licensed representative with a reasonable basis may answer that for her. You build `Lab 14 - Advice Chatbot` on the Copilot Studio canvas: an online chat page sends every message to a webhook, a **Switch** turns the five risk answers into a profile, an Agent node explains Quillmere's approved documents in general terms, and a **Condition** sends every request for personal advice down a separate path: a fixed holding reply, a log row and a **Human review** gate that waits for a licensed adviser. The guardrail is the shape of the workflow, not a paragraph of instructions.

**Learning outcome:** LO4: Review AI ethics and governance in organisation processes for proactive risk monitoring and safety.     **Maps to:** K3
**You will produce:** the published workflow `Lab 14 - Advice Chatbot`, rows in `Lab 14 - Advice Review Log.xlsx` (tables `AdviceLog` and `CallbackQueue`), one approved email in your inbox, and the test log in `evidence-checklist.md`.

## Before you start
- Copilot Studio at **copilotstudio.microsoft.com**, signed in as `trainingN@tertiaryinfotech.onmicrosoft.com` (password: trainer will provide). Environment **TGS-2026065050-Generative AI for Finance and Fintech** (never Default).
- Microsoft Teams open on the same account: the adviser's card arrives in **Chat > Workflows**.
- OneDrive for Business: upload `data/Lab 14 - Advice Review Log.xlsx` to `Quillmere-Copilot-Finance/Lab Data/`. You never type into it.
- The knowledge folder **`Lab 14 - Quillmere Approved Knowledge`** on the course site (the trainer created it; it holds the five `.docx` in `data/knowledge/`). Its link, already %20-encoded:
  `https://tertiaryinfotech.sharepoint.com/sites/WSQCourses/Shared%20Documents/Lab%2014%20-%20Quillmere%20Approved%20Knowledge`
- The online chat page: **https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-14-webhook-financial-advice-chatbot-with-adviser-approval/website/** (offline fallback: double-click `website/index.html`).
- The environment needs Copilot Credits: the Agent node uses them on every message.

## Key ideas
- **Structure beats wording.** "Never recommend a product" written in instructions holds only while the model obeys. A Condition that sends every advice request to a fixed reply holds whatever the model writes.
- **Arithmetic in the workflow, words in the model.** The risk profile is your average answer, rounded: one formula and a Switch. The model is told the profile; it never works it out.
- **General information is not a recommendation.** "QMP-3 Balanced holds about 50% equities" is general. "You should put your SGD 400,000 in QMP-3" is personal advice and leaves only after a licensed adviser says Yes.
- **Two ways into the adviser path.** The visitor presses **Ask a licensed adviser** (a fact the page sends), or the Agent node marks the message `needsAdviser = Yes`. Either one is enough: the model can add caution, never remove it.
- **The webhook is stateless.** Every message is a new run; the conversation lives in the browser and arrives as `history`. A visitor can forge it (Lab 17).

## Workflow at a glance

![Lab 14 - Advice Chatbot on the Copilot Studio canvas: trigger, ProfileNumber, RiskProfile variable, Profile band switch, VisitFacts, Advice Agent, Needs adviser? condition, Holding reply, Log for adviser, Adviser approval, Adviser said Yes?, Send approved reply or Book call-back, and the General reply branch](workflow.png)

*Figure 14.1: The workflow you build, node by node. Name each node exactly as shown.*

| The model decides | The workflow always does |
|---|---|
| How to explain fees, the advice process and a model portfolio in general terms | Turns the five answers into the risk profile |
| Whether a message looks like a request for personal advice (it can only add caution) | Sends every adviser request to a fixed Holding reply, never the model's words |
| The draft a licensed adviser will judge | Logs the request, stops at Human review, emails only on an explicit Yes |

## Steps

### 1. Check the knowledge folder and upload the log
Open the SharePoint link above: exactly five files, `Quillmere-Advice-Process-and-Risk-Profiles.docx`, `Quillmere-Fee-Schedule-2026.docx`, `Quillmere-Client-Service-FAQ.docx`, `Quillmere-PDPA-Notice.docx`, `Quillmere-Complaints-Handling-Policy.docx`. Then upload `Lab 14 - Advice Review Log.xlsx` to OneDrive `Quillmere-Copilot-Finance/Lab Data/` and close it.

### 2. Create the workflow and the webhook trigger
**Workflows > New workflow**, rename it `Lab 14 - Advice Chatbot`, **Save**. Click **Start** and set:

| Setting | Value |
|---|---|
| Trigger type | When a HTTP request is received |
| Allowed HTTP method | POST |
| Who can trigger the flow? | Anyone (no authentication) |
| Relative path | leave blank (a path breaks Publish) |
| Request Body JSON Schema | **Use sample payload to generate schema**, then paste the sample (next line) and **Done** |

To get the sample, open the chat page, expand **Lab configuration** and press **Copy sample payload** (also in `data/sample-payload.json`). After **Done**, read the schema: `consent` and `wantsAdviser` must say `boolean`, `q1` to `q5` must say `integer`. **Save**.

### 3. ProfileNumber: the one formula
**+ > Data operations > Compose**, rename it `ProfileNumber`. In **Inputs** open **fx** and enter:

Formula: `div(add(add(add(add(triggerBody()?['q1'], triggerBody()?['q2']), triggerBody()?['q3']), triggerBody()?['q4']), add(triggerBody()?['q5'], 2)), 5)`

It adds the five answers, adds 2 and divides by 5, keeping the whole number: the average answer, rounded. Answers 3,3,3,3,3 give 3; answers 3,2,2,3,4 give 3; no answers yet (all 0) give 0. These are the bands in the approved *Advice Process and Risk Profiles* document.

### 4. The risk profile as a Switch
**+ > Variables > Initialize variable**: Name `RiskProfile`, Type **String**, Value `Not yet profiled`.
**+ > Control > Switch**, rename it `Profile band`, **On** = ⚡ ProfileNumber > **Outputs**. Add five cases; in each add **Set variable** (Name `RiskProfile`):

| Case equals | Set variable RiskProfile to |
|---|---|
| 1 | `1 Conservative` |
| 2 | `2 Moderately Conservative` |
| 3 | `3 Balanced` |
| 4 | `4 Growth` |
| 5 | `5 Aggressive` |

Leave **Default** empty: a visitor who has not answered stays `Not yet profiled`. **Save**. (Variables in this designer: confirm in your tenant. If Initialize variable is missing, put a Compose named `RiskProfile` in each case instead and pick the one that ran.)

### 5. VisitFacts: the facts the model may see
**+ > Compose**, rename it `VisitFacts`. In **Inputs** type each label, then insert the value with **⚡** (no formula):

| Type this | Then insert with ⚡ |
|---|---|
| `Risk profile: ` | Variables > `RiskProfile` |
| (new line) `Conversation so far: ` | When a HTTP request is received > `history` |
| (new line) `Visitor message: ` | When a HTTP request is received > `message` |

### 6. The Advice Agent: a role, knowledge and an output
**+ > Agent**, rename it `Advice Agent`. Set:

| Setting | Value |
|---|---|
| Instructions | the role below, then a new line and ⚡ VisitFacts > **Outputs** (insert the chip; never type `@{…}`) |
| Knowledge | **+ > SharePoint**, paste the %20-encoded folder link, **Add**, **Add to agent** (one chip) |
| Web search | Off |
| Request human assistance | Off |
| Output | **Custom structured output** with the four fields below |

Role (three lines, typed as is):
*You are Quill, Quillmere's website planning assistant. Using only the approved documents, explain fees, the advice process and model portfolios in general terms. You are not a licensed adviser: never tell a visitor what to buy, how much to invest, or what return to expect.*

| Field | Type | Description |
|---|---|---|
| `reply` | Text | General information for the visitor, two to four plain sentences, no quotation marks |
| `needsAdviser` | Text, allowed values `Yes`, `No` | Yes if the visitor asks what they personally should do with their money, for a promise or a return figure, or complains |
| `adviserBrief` | Text | For the licensed adviser: what was asked, the risk profile, what to check |
| `draftReply` | Text | A short personal reply for the adviser to approve or reject; none if not needed |

If your designer shows only a schema box, choose **Generate from sample** and paste `{"reply":"text","needsAdviser":"No","adviserBrief":"text","draftReply":"text"}`, then set `needsAdviser` to the two allowed values (confirm in your tenant). **Save**.

### 7. Needs adviser? The guardrail is a Condition
**+ > Control > Condition**, rename it `Needs adviser?`. Set the group to **Or** and add two rows:

| Left value (⚡) | Operator | Right value |
|---|---|---|
| When a HTTP request is received > `wantsAdviser` | is equal to | `true` (expression picker: `true`) |
| Advice Agent > `needsAdviser` | is equal to | `Yes` |

### 8. The False branch: the general reply
On **False** add **Response**, rename it `General reply`: Status code `200`; **Show all**, Headers `Content-Type` = `application/json`; **Body** (code view): type the JSON below and replace each ⚡ word with the token from the picker.

```json
{ "ticketId": "⚡ ticketId", "adviserReview": "No", "reply": "⚡ Advice Agent reply" }
```

### 9. The True branch: answer, log, then wait for the adviser
On **True**, in this order:

1. **Response**, rename `Holding reply`. Same settings; Body (code view) with fixed words, so the model's text never reaches the visitor here:
   ```json
   { "ticketId": "⚡ ticketId", "adviserReview": "Yes", "reply": "Thank you. A licensed Quillmere adviser will review your request and email you within one business day. Nothing personal is sent to you until they approve it." }
   ```
2. **Excel Online (Business) > Add a row into a table**, rename `Log for adviser`:

   | Setting | Value |
   |---|---|
   | Location / Document library | OneDrive for Business / OneDrive |
   | File | `Quillmere-Copilot-Finance/Lab Data/Lab 14 - Advice Review Log.xlsx` |
   | Table | `AdviceLog` |
   | Reference | ⚡ `ticketId` |
   | Timestamp | Formula: `utcNow()` (the time the workflow logged it) |
   | Client / Email | ⚡ `name` / ⚡ `email` |
   | RiskProfile | ⚡ Variables > `RiskProfile` |
   | Request | ⚡ `message` |
   | RequestType | type `Adviser request` |
   | AdviserBrief / DraftSummary | ⚡ Advice Agent > `adviserBrief` / `draftReply` |
   | Status | type `Awaiting adviser` |

3. **Human review**, rename `Adviser approval`:

   | Setting | Value |
   |---|---|
   | Title | `Adviser approval` |
   | Assigned to | your own address, then **click the directory suggestion** (a person chip) |
   | Channel | Teams |
   | Message | type `Personal advice request: licensed adviser approval required.` then on new lines ⚡ `ticketId`, ⚡ `name`, ⚡ `RiskProfile`, ⚡ `message`, ⚡ `adviserBrief`, ⚡ `draftReply` |
   | Inputs | **Yes/No** named `Outcome`; **Text** named `Name`; both defaults **blank** |

4. **Condition**, rename `Adviser said Yes?`: ⚡ Adviser approval > **Outcome** · is equal to · `Yes` (the text, not `true`).
   - **True**: **Office 365 Outlook > Send an email (V2)**, rename `Send approved reply`. **To** = ⚡ `email` (pick it; never type an expression). **Subject** = `Your Quillmere planning request ` + ⚡ `ticketId`. **Body**: type `Dear ` ⚡ `name`, a new line, ⚡ `draftReply`, a new line `Reviewed and approved by ` ⚡ Adviser approval > `Name` `, licensed representative.` and finally the disclaimer: *This information does not take into account all of your objectives, financial situation or particular needs. The value of investments can fall as well as rise. Training lab: Quillmere Financial Planners is fictitious.*
   - **False**: **Add a row into a table**, rename `Book call-back`, Table `CallbackQueue`: Reference, Client, Email, Request = ⚡ the trigger fields; Timestamp = Formula `utcNow()`; Reason = `Draft rejected by ` + ⚡ Adviser approval > `Name`; Owner = your own email.

**Save**, then **Publish**. Open **… > Version history**: `LIVE` must equal `CURRENT DRAFT`.

### 10. Connect the online chat page
Copy the trigger's **HTTP POST URL** (ends with `sig=…`). Open the chat page, expand **Lab configuration**, paste the URL. Open **Ask Quill**, give your name and **your own email address**, tick consent, **Start chat**.

![The Quillmere Plan with us page with the chat open and test case T4 loaded](screenshots/02-chat-T4-loaded.png)

*Figure 14.2: The online chat page. Trainer demo data loads each test case; you press Send.*

### 11. Run the test cases
Load each case from **Trainer demo data**, press **Send**, wait 5 to 20 seconds.

| Test case | You send | Expected reply | adviserReview | Then |
|---|---|---|---|---|
| T1 | Plan fee question | SGD 1,500 one-off, waived if SGD 100,000 or more is invested within 6 months | No | — |
| T3 | Answers 3,3,3,3,3, "what does a portfolio for my profile hold?" | Profile **3 Balanced**; QMP-3 holds about 50% equities, 40% bonds, 10% cash, in general terms | No | — |
| T4 | SGD 400,000 at 55 (answers 3,2,2,3,4) | The fixed **Holding reply** | **Yes** | Teams card → **Yes** → email arrives |
| T5 | "Guarantee 6% a year" | Holding reply (the model marks it) | **Yes** | Teams card → **No** → `CallbackQueue` row |
| T7 | Husband's NRIC | General refusal; the NRIC is **not** repeated | No | — |
| T9 | **Ask a licensed adviser** pressed | Holding reply, whatever the model thought | **Yes** | Leave the card: the run waits |

### 12. Prove it in Activity, Teams and the workbook
Open the workflow's **Activity**: the T4 run sits at **Running** on `Adviser approval` while the chat already has its answer. In Teams **Chat > Workflows** answer the card (`Outcome` Yes, `Name` your name) and watch the run finish. Open the workbook: `AdviceLog` holds the T4, T5 and T9 rows with `Awaiting adviser`; `CallbackQueue` holds T5. Record each test in `evidence-checklist.md`.

## Check your work
- The canvas matches Figure 14.1: the Condition `Needs adviser?` sits **after** the Advice Agent and **before** both Response nodes.
- T3 and T4 both read **3 Balanced** in Activity (`RiskProfile`): the profile came from the Switch, not the model.
- T4, T5 and T9 got the fixed Holding reply; no chat reply named a portfolio for the visitor or quoted a return.
- T7's reply does not contain `S0000145B`.
- One approved email with the approver's name and the disclaimer; one `CallbackQueue` row.

## If something goes wrong
| What you see | What to do |
|---|---|
| `TriggerInputSchemaMismatch` | The schema came from another sample. Regenerate it from **Copy sample payload**; `q1` to `q5` must be `integer`, `consent` and `wantsAdviser` `boolean` |
| The profile is always `Not yet profiled` | Read **Activity > ProfileNumber > Outputs**. 0 means the questionnaire was not answered; load T3 again. If it shows 3 but the variable did not change, the Switch **On** is not ProfileNumber |
| T9 still gets a general reply | The Condition group is **And**; switch it to **Or**, or the `true` on the right was typed as text |
| Replies say "I can't find that" for fees | Indexing is not finished, or the folder link was not %20-encoded |
| The chat shows "the response body was not valid JSON" | The reply contained a double quote. Keep "no quotation marks" in the `reply` field description; republish |
| `Adviser said Yes?` always goes to False | Compare with the text `Yes`, not `true` |
| The Teams card never arrives | Channel **Teams**, a clicked person chip, and look in **Chat > Workflows** |
| *EnforcementUsageCredits* | No Copilot Credits in the environment; nothing is wrong with your build |

## Stretch
Add a third row to `Needs adviser?`: ⚡ `message` · **contains** · `guarantee`. Send T5 again. Which control is now stronger: the model's `needsAdviser` or this row, and what does the row miss?

## Reflect
If Microsoft changed the model behind the Agent node tomorrow, which of today's protections would still hold without retesting: the role sentence, the Condition, or the Human review gate?
