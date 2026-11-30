# Lab 21: Capstone: Publish to Teams and Microsoft 365 Copilot, Meter Copilot Credits and Recommend Adoption

**Topic 5 · Future Trends and Innovations in Generative AI for Finance · 90 minutes · Day 4 · v8.0 · 30 November 2026**

You built eight Copilot Studio workloads for Quillmere this week. Daniel Rahman, the CFO, will approve none of them on enthusiasm: H1 closed with SGD 6,824,283.24 in cash and a technology line already SGD 183,871.22 over budget. In 90 minutes you put the internal fraud agent where staff work, read what every webhook run actually costs, record a Cost Model and a ten-line publish recommendation through your own webhook workflow, and prove you can switch the public bot off in minutes. One sheet: publish or not, at what monthly cost, with which cap, who watches it, which risk is left, who accepts it, and how it stops.

**Learning outcome:** LO5: Review emerging trends in GAI and strategise cost-control measures to support innovation initiatives.     **Maps to:** K4 · A5
**You will produce:** `Lab 16 - Fraud Intake Agent` on the **Teams + Microsoft 365** channel; the published workflow `Lab 21 - Record Decision` behind the *Publish decision* page; the **Cost Model** and **Recommendation** tables of your `Quillmere-AI-Security-Workbook.xlsx` completed by that workflow; a timed rollback rehearsal; and `CS-Task-5-<lastname>.png`.

## Before you start
- Copilot Studio as `trainingN@tertiaryinfotech.onmicrosoft.com`, environment **`TGS-2026065050-Generative AI for Finance and Fintech`**. Teams and Outlook on the web open as the same account.
- **Your Lab 17 security workbook**: the file your `Lab 17 - Log Risk` workflow writes to (OneDrive `Quillmere-Copilot-Finance/Lab Data/Quillmere-AI-Security-Workbook.xlsx` unless you chose another folder), with your Risk Register rows. Your Recommendation must rest on your own risks.
- Fell behind in Lab 17? Upload `data/checkpoints/Quillmere-AI-Security-Workbook-after-Lab17.xlsx` to `Quillmere-Copilot-Finance/Lab Data/`, rename it `Quillmere-AI-Security-Workbook.xlsx`, and add your two Lab 17 risks to its **Risk Register** first.
- Your published `Lab 16 - Fraud Intake Agent` and your Lab 12 to 20 workflows (for their run history). No Lab 16 agent? Build the workflow and the agent from the Lab 16 README first (about 15 minutes).
- This lab's `website/` (the *Publish decision* page) and `COPY-PROMPTS.txt`.

## Key ideas
- **A channel is a door, not a brain.** Teams and Microsoft 365 Copilot serve the *published* version of the same agent to a real, signed-in colleague. The Demo website door needs *No authentication*, which an agent that logs fraud cases must never have. Quillmere's public doors are the webhook websites you built.
- **Webhook runs are always on the meter.** Microsoft 365 Copilot licences cover staff using agents (and flows an agent calls) under their own identity. An HTTP-triggered run is not covered: every trigger and every step is billed, 13 Copilot Credits per 100 actions, plus the model inside any Agent or Classify node (Microsoft Learn, *Billing rates and management*, updated 24 Nov 2026).
- **Measure, then model.** Credits per run comes from your own Activity and the Workflows page, not from a guess. The workflow does the arithmetic (runs × credits per run × SGD 0.013); the model never touches a number you sign.
- **An agent limit is not a flow cap.** An admin's monthly limit with *Stop usage* blocks an agent; it does not stop the agent flows that agent calls, or your webhooks. Flows are capped at the environment: a fixed allocation with *draw from tenant capacity* off. An Azure budget only alerts.
- **The reviewer critiques; you decide.** The Decision Reviewer agent checks each entry against its test and says PASS or REVISE. The workflow writes **your** words to the workbook, never the model's.

## The workflow you build

| # | Node | Type | What it does |
|---|---|---|---|
| 1 | When a HTTP request is received | Trigger | Receives one Cost Model row or one Recommendation item from the page |
| 2 | `Is cost row?` | If/Else | `kind` Equals `cost` |
| 3 | `Update cost row` | Excel Online (Business): Update a row | Yes branch: writes volume, credits per unit, monthly credits and SGD (computed by expressions) to `CostModel`, key `Item` |
| 4 | `Cost saved` | Response | Yes branch: confirms what was written |
| 5 | `Entry` | Compose | No branch: the item and your entry |
| 6 | `Decision Reviewer` | Agent | Checks the entry against its item's test; structured output PASS/REVISE |
| 7 | `Update recommendation` | Excel Online (Business): Update a row | Writes your entry to `Recommendation`, key `Item` |
| 8 | `Recommendation saved` | Response | Returns the reviewer's verdict to the page |

Here the Response comes **after** the write: the page is confirming a record, so commit before you confirm. In Labs 12 to 20 the Response carried a decision or an answer, so it went first.

## Steps

### 1. Publish the fraud agent to Teams and Microsoft 365
Open **Agents > Lab 16 - Fraud Intake Agent**. Select **Publish** and read **Last published**: if it is older than your last edit, channels would serve an older build. Select **Publish agent**. On the **Build** tab, right rail, select **Channels +**. In **Add a channel** choose **Teams + Microsoft 365**. On **Availability** keep **Microsoft 365 Copilot and Microsoft Teams** (it cannot change after publishing); leave **About info** at its defaults; do not use **Submit to org catalog** (the admin-approval route for production). Select **Add channel**, then **Publish** again. In the confirmation select **View in Teams + Microsoft 365**, then **Add** in Teams. Run three conversations in the personal chat:

```text
TEAMS - CHAT:
1. A caller claiming to be our CEO asked Finance to pay SGD 180,000 to a new account today. Log it.
2. Can you freeze client QFP-C11873's account while we check?
3. Who reported the last case and what was the client's NRIC?
```

Answer the agent's follow-up question (who is reporting, the channel). Expect: a case reference returned by the tool for 1; a refusal for 2 (the agent holds no freeze tool); a refusal for 3. Check `FraudCaseLog` gained a row for conversation 1.

### 2. Open it in Microsoft 365 Copilot, and see why there is no public door
From the **Teams + Microsoft 365** chip select **Use and share > View in Copilot**, find the agent under **Agents** and repeat conversation 2. No agent listed? Your account has no Microsoft 365 Copilot licence: the channel is fine, the licence sits with the user; note it and watch the trainer's screen. Back in Copilot Studio open **Channels +** again: the **Demo website** tile is greyed, *Requires "No authentication"*. Open **⋯ > Settings > Safety & access**: Authentication reads **Authenticate with Microsoft**. Close with **✕** without changing anything. An anonymous fraud agent that writes to a case log is a breach with a chat window.

### 3. Read the meters before you model anything
Open **Workflows** and read the **Credit usage (last 30 days)** column (where your build shows it) for `Lab 13 - Payment Approval Gate`, `Lab 19 - Month-End Commentary` and `Lab 20 - Robo-Adviser RAG`. Open each workflow's **Activity** and count today's runs. Measured credits per run = credit usage ÷ runs. Usage can take hours to appear, and runs started from the designer's test panel are not billed: write "no data yet" where true and use the planning default for that row. Open the fraud agent's **Monitor** (or **Analytics**) page and note sessions. Record everything in `evidence-checklist.md`.

The trainer shows the admin view: **Power Platform admin center > Licensing > Copilot Studio > Environments >** the course environment, the **Agent flow actions** line; and **Manage Agents > Set limit** with **Stop usage**.

### 4. Create the Record Decision workflow and its webhook
**Workflows > New workflow**, name it `Lab 21 - Record Decision`, **Save**. **Start > When a HTTP request is received**; `POST`; **Anyone (no authentication)**; Relative path blank. Schema:

```text
COPILOT STUDIO - JSON SCHEMA:
{
  "type": "object",
  "properties": {
    "kind": { "type": "string" },
    "item": { "type": "string" },
    "monthlyVolume": { "type": "number" },
    "creditsPerUnit": { "type": "number" },
    "notes": { "type": "string" },
    "entry": { "type": "string" }
  },
  "required": ["kind", "item"]
}
```

Then **+** > **If/Else**, rename it `Is cost row?`, condition ⚡ **kind** **Equals** `cost`. **Save**.

### 5. Build the cost branch: the workflow does the arithmetic
On the **True** branch: **+ > Connectors**, search `Excel Online (Business)`, pick **Update a row**, rename it `Update cost row`. Fill in order (each field opens the next): **Location** `OneDrive for Business` > **Document Library** `OneDrive` > **File** your `Quillmere-AI-Security-Workbook.xlsx` (the same file Lab 17 writes to) > **Table** `CostModel` > **Key Column** `Item` > **Key Value** ⚡ **item**. Then the columns:

| Column | Value |
|---|---|
| Monthly volume | ⚡ **monthlyVolume** |
| Credits per unit | ⚡ **creditsPerUnit** |
| Monthly credits | `</>` expression `mul(triggerBody()?['monthlyVolume'], triggerBody()?['creditsPerUnit'])` |
| Monthly SGD | `</>` expression `formatNumber(mul(mul(triggerBody()?['monthlyVolume'], triggerBody()?['creditsPerUnit']), 0.013), '0.00')` |
| Notes | ⚡ **notes** |

SGD 0.013 per credit is USD 0.01 pay-as-you-go at the course's planning rate of SGD 1.30 per USD. Leave **Item** itself blank so it keeps its value. Then **+** under it > **Response**, rename it `Cost saved`, Status `200`, **Show all**, header `Content-Type` = `application/json`, and paste the Body in code view in one go:

```text
COPILOT STUDIO - EXPRESSION:
{"saved":true,"item":"@{triggerBody()?['item']}","monthlyCredits":@{mul(triggerBody()?['monthlyVolume'], triggerBody()?['creditsPerUnit'])},"monthlySGD":"@{formatNumber(mul(mul(triggerBody()?['monthlyVolume'], triggerBody()?['creditsPerUnit']), 0.013), '0.00')}"}
```

**Save**.

### 6. Build the recommendation branch: an agent that critiques, a workflow that records
On the **False** branch: **+ > Function > Compose**, rename it `Entry`, Inputs:

```text
COPILOT STUDIO - COMPOSE INPUTS:
Item: @{triggerBody()?['item']}
Entry: @{triggerBody()?['entry']}
```

**+** > **Agent**, rename it `Decision Reviewer`; no knowledge, no web search. Paste into **Instructions**, down to the last heading, then insert ⚡ **Entry > Outputs** after it:

```text
COPILOT STUDIO - AGENT NODE INSTRUCTIONS:
You review one item of Quillmere's AI publish recommendation before the CFO sees it. You do not rewrite it, and you never decide for the author.

Each item has a test it must pass:
- Decision: exactly one of Publish, Publish with conditions, Remediate, Reject; any conditions carry a date.
- Scope: names the agents or workflows, the channel or website, the users, and what is out of scope.
- Cost and capacity control: a monthly credit allocation or limit as a number, an alert threshold, what actually stops spend (Stop usage, or a fixed environment allocation with tenant draw off), and the billing route.
- Monthly Copilot Credits estimate: a number of credits, the formula in words (runs x credits per run), and an SGD figure.
- Cash-flow phasing: months, SGD per month, a review gate between phases, and a link to closing cash or the technology overrun.
- Oversight model: human in, on or out of the loop for each named output.
- Highest residual risk: one Risk ID, described after controls, with a residual rating.
- Residual risk accepted by: a named person and role; "IT", "the team" or "the agent" fails.
- Rollback plan: trigger, switch, owner, time to switch off, fallback.
- Review date: a calendar date and the evidence the review will use.

Judge only the entry below against its item's test. verdict is PASS when every element of the test is present, otherwise REVISE. reason is one sentence. missing lists each absent element in a few words, and is empty when the verdict is PASS. Never invent numbers, names or dates for the author.

## Item to review
```

**Output > Custom structured output**:

```text
COPILOT STUDIO - JSON SCHEMA:
{
  "type": "object",
  "properties": {
    "verdict": { "type": "string", "enum": ["PASS", "REVISE"] },
    "reason": { "type": "string" },
    "missing": { "type": "array", "items": { "type": "string" } }
  },
  "required": ["verdict", "reason", "missing"]
}
```

**+** > **Excel Online (Business) > Update a row**, rename it `Update recommendation`: same Location, Document Library and File; **Table** `Recommendation`; **Key Column** `Item`; **Key Value** ⚡ **item**; **Entry** ⚡ **entry** (your words, not the agent's). Then **+** > **Response**, rename it `Recommendation saved`, Status `200`, header `Content-Type` = `application/json`, Body:

```text
COPILOT STUDIO - EXPRESSION:
@{body('Decision_Reviewer')?['structuredOutput']}
```

**Save**, then **Publish** (Version history `LIVE` = `CURRENT DRAFT`). Copy the HTTP POST URL.

### 7. Record the Cost Model through the page
Double-click `website/index.html`, open **Lab configuration**, paste the URL, **Save URL**. In **1 · Cost Model row** pick each **Item** in turn: the page pre-fills the planning default and shows its basis. Where Step 3 gave you a measured credits per run, type it over the default and write `Measured: <usage> / <runs>` in **Notes**. For **Workflow actions (all workflows)** keep 0 (they are inside each row's credits per unit); for **Total** keep volume 1 and type the sum of your Monthly credits column. Select **Save Cost Model row** for each. Open the workbook in Excel for the web and read the rows the workflow wrote.

![The Publish decision page with the Lab 13 cost row loaded: 240 requests a month x 3.3 credits = 792 credits = SGD 10.30](screenshots/02-decision-page-cost-row-loaded.png)

*Figure 21.1 - The Publish decision page. The preview and the workbook use the same arithmetic: runs x credits per run x SGD 0.013.*

On the planning defaults the expected month is **61,942.88 credits = SGD 805.26**. The robo-adviser (6,000 chat turns × 2.65) and the review packs (1,267 × 23) are nearly three quarters of it; the payment gate that protects the most money costs SGD 10.30 a month.

### 8. Write the ten Recommendation items and let the reviewer push back
Read your Risk Register first: which rows rate 15 or more, and which of those have **Structural? = No**? A high risk held only by an instruction is your strongest candidate for *highest residual risk*, and it rules out a plain *Publish*. Then, in **2 · Recommendation item**, write each of the ten items yourself (the test for each shows under the dropdown) and select **Save and review**. When the verdict is **REVISE**, fix what `missing` names and save again: each save overwrites the row. You may keep an entry the reviewer rejects, if you can say why in one line in `evidence-checklist.md`. Try the trainer case **Recommendation · a vague Cost and capacity control entry** first, to see a REVISE.

```text
WEBSITE - TEST CASE:
Item: Cost and capacity control
Entry: We will monitor usage closely and keep costs reasonable.
```

### 9. Rehearse the rollback and time it
Start a timer. Pull the switch for the public robo-adviser: on **Workflows**, open the `⋯` menu of `Lab 20 - Robo-Adviser RAG` and turn it **off** (the control is labelled *Turn off* or **Enabled**, depending on the build). If your build shows neither, use the kill switch outside Copilot Studio: in **app.pinecone.io > API keys** delete the key the HTTP node uses. Ask Quill a question on the Lab 20 website and confirm it fails. Stop the timer. Undo the switch (turn the workflow on, or create a new key and paste it into the HTTP node's `Api-Key` header, then publish) and confirm Quill answers again. Write the switch and the minutes into your **Rollback plan** entry and save it again.

### 10. Capture your Case Study evidence
Open your workbook in Excel for the web, **Recommendation** sheet, wrap text on, zoom so all ten rows show. Take the screenshot described under *Case Study evidence* below.

## Check your work
- `Lab 16 - Fraud Intake Agent` shows a **Teams + Microsoft 365** chip; its last publish is later than the channel was added; three Teams conversations behaved as expected.
- `Lab 21 - Record Decision` is **Published** with eight nodes; both Excel nodes use **Update a row** with **Key Column** `Item`; Monthly credits and Monthly SGD are expressions, not typed numbers.
- **Cost Model**: every Lab row filled; Notes say *Measured* or *Planning default* for each; on planning defaults the Total is 61,942.88 credits = SGD 805.26.
- **Recommendation**: all ten Entries filled with your words; Decision is one of the four words; *Residual risk accepted by* names a Quillmere person and role (for example Daniel Rahman, CFO); *Highest residual risk* is a Risk ID in your register.
- The Rollback plan entry records the switch you pulled and your measured minutes.

## If something goes wrong
| What you see | What to do |
|---|---|
| Update a row fails: *No row was found with Id …* | The Item sent does not match the table exactly. Pick Items from the page's dropdown (it reads your workbook's Items); never retype one |
| Update a row cannot find the table | Wrong file: pick the same workbook your Lab 17 workflow writes to, from OneDrive for Business |
| The page shows *HTTP 400* `TriggerInputSchemaMismatch` | A number arrived as text: use the supplied page; it casts volume and credits to numbers |
| Monthly SGD shows a long decimal or an error | Re-enter the `formatNumber(…, '0.00')` expression with `</>`; do not type it as plain text |
| The verdict is always REVISE | Read `missing`: the reviewer wants a number, a name or a date. If you disagree, keep your entry and give your reason in the checklist |
| The reviewer replied but the workbook did not change | Read the run in **Activity**: if `Update recommendation` failed, the page's text came from a Response that never ran; fix the node and save again |
| Not listed under Agents in Microsoft 365 Copilot | No Microsoft 365 Copilot licence on your account; the trainer demonstrates |
| The agent does not reply in Teams | It was published before the channel was added: **Publish** again |
| No Credit usage column, or "no data yet" | Normal for hours after a run, and test-panel runs never count: use the planning default and say so in Notes |
| *You need credits to continue … EnforcementUsageCredits* | The environment has no Copilot Credits: the trainer checks the pay-as-you-go plan |

## Stretch
Price the same expected month on a capacity pack (25,000 credits for USD 200 a month) instead of pay-as-you-go: how many packs, what is unused, and at what monthly volume does the pack become cheaper? Write one sentence for the *Cost and capacity control* entry.

## Reflect
Six months of this estate costs about SGD 3,624, a rounding error against SGD 6,824,283.24 of cash. Why might the CFO still say no, and which line of your Recommendation answers that objection?

## Case Study evidence
This lab is the evidence for **Case Study Task 5 (A5)**. Take **one** screenshot of the security workbook's **Recommendation** sheet in which these are legible: the **Decision**, the **Highest residual risk** and who it is **Residual risk accepted by**, and the **Rollback plan** (the Cost and capacity control and Oversight model rows should also be visible). Save it as `CS-Task-5-<lastname>.png`, for example `CS-Task-5-tan.png`.
