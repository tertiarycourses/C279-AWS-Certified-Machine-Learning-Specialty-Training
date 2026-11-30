# Lab 19: Human in the Loop: the CFO Approves the Month-End Close in Teams

**Topic 5 · Future Trends and Innovations in Generative AI for Finance · 55 minutes · Day 4 · v9.0 · 30 November 2026**

Quillmere closes its books in six tasks, and the board pack waits for one person: Daniel Rahman, the CFO. Today the reminders live in email and the sign-off lives in someone's memory. You build the close as two visual workflows behind the Quillmere **Close Portal**, a live web page. **Start the close** reads the task list from an Excel table and creates one Planner task per row, logging each one. **Submit for CFO sign-off** refuses the pack while any task is open or while net profit does not tie to the ledger, then stops at a **Human review** card in Teams. Nothing reaches the board until a person says yes, and a pack nobody answers is never approved. You write no prompts: every decision is a condition node you can read.

**Learning outcome:** LO5: Review emerging trends in GAI and strategise cost-control measures to support innovation initiatives.     **Maps to:** K4 · A5
**You will produce:** two published workflows (`Lab 19 - Start Month-End Close`, `Lab 19 - CFO Sign-Off`), six Planner tasks in your plan, a `CloseLog` with every action, test cases TC1 (approved), TC2 (blocked) and TC3 (rejected), and `Lab19-CFO-Card.png`.

## Before you start
- Copilot Studio at `https://copilotstudio.microsoft.com` as `trainingN@tertiaryinfotech.onmicrosoft.com`, environment **`TGS-2026065050-Generative AI for Finance and Fintech`**. Teams on the web open as the same account.
- **Excel:** upload `data/Quillmere-Month-End-Close.xlsx` to OneDrive `Quillmere-Copilot-Finance/Lab Data/`. It holds two tables: `CloseSettings` (six tasks) and `CloseLog` (empty).
- **Planner:** a plan named `Lab 19 - <your initials> Month-End Close` in the Teams team **Tertiary Infotech - WSQ Courses** (the trainer added you to the team; see `TRAINER-SETUP.md`). In Teams open the team's channel **Lab 19 - Month-End Close**, select **+** on the tab bar, choose **Planner** (or **Tasks by Planner**), **Create a new plan** and name it (confirm the app name in your tenant).
- **The Close Portal:** open the live page `https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-19-human-in-the-loop-month-end-close-approval/website/`, or double-click `website/index.html` if you are offline. In **Lab configuration**, type your training account and **Save settings**.

## Key ideas
- **Human in the loop means the run waits for a person.** The Human review node pauses the workflow until someone answers in Teams. Its outcome defaults to **blank**, so a card nobody answers never becomes an approval.
- **Check before you ask.** A CFO's attention is the scarcest thing in the close. The workflow blocks a pack with open tasks or a net profit that does not tie to the ledger, so the CFO only sees packs worth signing.
- **Settings in a table, not in the workflow.** Finance changes the task list by editing `CloseSettings`; nobody opens the designer to add a task.
- **Answer the page first.** The Response goes back to the portal before the Human review, so the portal shows *SENT_TO_CFO* in seconds while the CFO takes as long as the CFO takes.
- **Every action leaves a row.** `CloseLog` records task creation, approval and rejection with a timestamp: the audit trail an auditor asks for.

## Workflow at a glance

![Lab 19 - Start Month-End Close: HTTP trigger, list CloseSettings, respond, then for each row create a Planner task and log it](workflow-start.png)

*Figure 19.1 - Start Month-End Close: six nodes, no decisions.*

![Lab 19 - CFO Sign-Off: list Planner tasks, filter open ones, block if any are open or net profit does not reconcile, otherwise respond, wait for the CFO's Human review, then post or ask for rework and log either way](workflow.png)

*Figure 19.2 - CFO Sign-Off. Gold boxes are conditions; the orange box is the person.*

## Steps

### 1. Create the Start workflow and its webhook
**Workflows > New workflow**, name it `Lab 19 - Start Month-End Close`, **Save**. Select **Start** and set:

| Setting | Value |
|---|---|
| Trigger type | **When a HTTP request is received** |
| Allowed HTTP method | `POST` |
| Who can trigger | **Anyone (no authentication)** |
| Relative path | leave blank (a path breaks Publish) |
| Request Body JSON Schema | **Use sample payload to generate schema**: on the Close Portal open **Lab configuration**, select **Copy sample payload: Start**, paste, **Done** |

**Save**. The URL appears after the first Save.

### 2. Read the task list from Excel
**+** under the trigger > **Connectors** > `Excel Online (Business)` > **List rows present in a table**. Rename it `List close tasks`:

| Setting | Value |
|---|---|
| Location | `OneDrive for Business` |
| Document Library | `OneDrive` |
| File | `/Quillmere-Copilot-Finance/Lab Data/Quillmere-Month-End-Close.xlsx` |
| Table | `CloseSettings` |

### 3. Answer the portal
**+** > **Response**, rename it `Close started`. **Status code** `200`. **Show all**: header `Content-Type` = `application/json`. **Body**: type `{"status":"STARTED","closePeriod":"` then insert ⚡ **closePeriod** (trigger) and type `"}`.

### 4. Create one Planner task per row, and log it
**+** > **Control** > **Apply to each**; in **Select an output from previous steps** insert ⚡ **value** from `List close tasks`. Inside the loop, **+** > **Connectors** > `Planner` > **Create a task**, rename it `Create close task`:

| Setting | Value |
|---|---|
| Group Id | `Tertiary Infotech - WSQ Courses` (pick from the list) |
| Plan Id | `Lab 19 - <your initials> Month-End Close` |
| Title | ⚡ **closePeriod**, type ` - `, then ⚡ **Task** (from `List close tasks`) |
| Due Date Time | Formula: `addDays(utcNow(), int(items('Apply_to_each')?['Due in days']))` (today plus the row's *Due in days*) |
| Assigned User Ids | ⚡ **assignTo** (trigger) |

Still inside the loop, **+** > `Excel Online (Business)` > **Add a row into a table**, rename it `Log task created`: same Location, Document Library and File; **Table** `CloseLog`; then map **Timestamp** = ⚡ **submittedAt**, **Workflow** = `Lab 19 - Start Month-End Close`, **Action** = `Task created`, **Task** = ⚡ **Task**, **Detail** = ⚡ **Owner role**. **Save**, then **Publish** (Version history `LIVE` = `CURRENT DRAFT`). Copy the **HTTP POST URL** into the portal's first URL box and **Save settings**.

### 5. Start the close and look at Planner
On the portal select **Start the close**. Expect *Status: STARTED* within a few seconds. Open your plan in Teams: six tasks titled `June 2026 - …`, due over the next four days, assigned to you. Open the workbook: `CloseLog` has six *Task created* rows. Leave the tasks **not started**.

### 6. Create the CFO Sign-Off workflow
**Workflows > New workflow**, name it `Lab 19 - CFO Sign-Off`, **Save**. Trigger as in Step 1, but use **Copy sample payload: Sign-off** for the schema. Check the generated schema: `netProfitActual`, `netProfitBudget` and `ledgerNetProfit` must read `number` (if one reads `integer`, change it to `number`). **Save**.

### 7. Block a pack with open tasks
| # | Node (rename it) | Setting | Value |
|---|---|---|---|
| a | `List close tasks` (Planner > **List tasks**) | Group Id / Plan Id | your team and your plan |
| b | `Open tasks` (**Data Operation > Filter array**) | From | ⚡ **value** from `List close tasks` |
| | | Condition | ⚡ **percentComplete** · **is not equal to** · `100` |
| c | `Any task still open?` (**Condition**) | Left value | Formula: `length(body('Open_tasks'))` |
| | | Operator · right value | **is greater than** · `0` |
| d | `Blocked - tasks open` (**Response**, in **True**) | Status · header | `200` · `Content-Type: application/json` |
| | | Body | `{"status":"BLOCKED","reason":"Close tasks are still open in Planner"}` |

### 8. Block a pack that does not tie to the ledger
In the **False** branch of `Any task still open?`, add a **Condition** named `Reconciles to the ledger?`: ⚡ **netProfitActual** · **is equal to** · ⚡ **ledgerNetProfit**. In its **False** branch add a **Response** `Blocked - does not reconcile`, status `200`, body `{"status":"BLOCKED","reason":"Net profit does not tie to the ledger control total"}`. In its **True** branch add a **Response** `Sent to CFO`, status `200`, body `{"status":"SENT_TO_CFO"}`. The portal now has its answer before anyone is asked anything.

### 9. Stop at the CFO: the Human review
Under `Sent to CFO`, **+** > **Human review**, rename it `CFO sign-off`:

| Setting | Value |
|---|---|
| Channel | **Teams** |
| Assigned to | your own account, picked from the directory (you play the CFO) |
| Title | `Month-end close: CFO sign-off for ` then ⚡ **closePeriod** |
| Details | `Net profit SGD ` ⚡ **netProfitActual** ` (budget SGD ` ⚡ **netProfitBudget** `). Largest variances: ` ⚡ **varianceSummary** ` Commentary: ` ⚡ **commentary** |
| Outcome (Yes/No input) | leave the default **blank** |
| Comments (text input) | leave the default **blank** |

Then **+** > **If/Else** named `CFO approved?`: ⚡ **Outcome** (from `CFO sign-off`) · **is equal to** · `Yes` (the word, typed). The run shows *Running* while it waits: that is the point.

### 10. Act on the decision, and log it either way
| Branch | Node (rename it) | Settings |
|---|---|---|
| True | `Post approved close` (Teams > **Post message in a chat or channel**) | Post as **Flow bot**; Post in **Channel**; Team `Tertiary Infotech - WSQ Courses`; Channel `Lab 19 - Month-End Close`; Message: ⚡ **closePeriod** ` close approved by the CFO. Net profit SGD ` ⚡ **netProfitActual** |
| True | `Log approved` (Excel > **Add a row into a table**, `CloseLog`) | Timestamp ⚡ **submittedAt**; Workflow `Lab 19 - CFO Sign-Off`; Action `CFO approved`; Task `Close pack`; Detail ⚡ **Comments** |
| False | `Ask for rework` (the Outlook connector > **Send an email (V2)**) | To ⚡ **preparedBy**; Subject `Rework needed: ` ⚡ **closePeriod** ` close`; Body ⚡ **Comments** |
| False | `Log rejected` (Excel > **Add a row into a table**, `CloseLog`) | Timestamp ⚡ **submittedAt**; Workflow `Lab 19 - CFO Sign-Off`; Action `CFO rejected`; Task `Close pack`; Detail ⚡ **Comments** |

**Save**, then **Publish**. Copy the HTTP POST URL into the portal's second box and **Save settings**.

![The Close Portal with TC3 loaded: a commentary that blames two advisers who never left](screenshots/02-close-portal-tc3-loaded.png)

*Figure 19.3 - The Close Portal. The tie-out badge is a convenience; the workflow's check is the one that counts, because anyone with the URL can post to it.*

### 11. Run the three test cases
Pick each case in **Trainer demo data** and select **Submit for CFO sign-off**:

| Case | What you do | Expected |
|---|---|---|
| TC1 | Submit with the six tasks still open | **BLOCKED**: tasks open. Nothing in Teams |
| TC1 | In Planner mark all six tasks **Completed**, submit again | **SENT_TO_CFO**; a card in Teams. Choose **Yes**: a Flow bot post in the channel, a *CFO approved* row in `CloseLog` |
| TC2 | Submit (net profit keyed SGD 70,000 too high) | **BLOCKED**: does not tie to the ledger. No card |
| TC3 | Submit, then read the commentary on the card | **SENT_TO_CFO**. Choose **No** with the comment `Retail Planning grew from 26 to 27 advisers in April; no advisers left. Remove the cause.` A rework email arrives; a *CFO rejected* row is logged |

TC3 is the lesson. The arithmetic ties, every task is done, and the commentary is still wrong. Only a person who knows the business catches it. Take a screenshot of the TC3 card in Teams before you answer it, and save it as `Lab19-CFO-Card.png` in `Quillmere-Copilot-Finance/Lab-19/`.

### 12. Read the run
Open **Activity** for `Lab 19 - CFO Sign-Off`. The TC3 run shows the time it waited at `CFO sign-off`. Open the workbook: `CloseLog` holds six *Task created* rows, one *CFO approved* and one *CFO rejected*. Fill in `evidence-checklist.md`.

## Check your work
- Both workflows **Published**; both triggers HTTP, POST, Anyone, Relative path blank.
- `CFO sign-off` is a **Human review** in Teams, assigned to your resolved account, with **Outcome** and **Comments** defaults blank; `CFO approved?` compares Outcome **is equal to** `Yes`.
- The Response nodes sit **before** the Human review; no Response comes after it.
- TC1 blocked while tasks were open, then approved; TC2 blocked; TC3 rejected with a rework email.
- `CloseLog` shows every action with a timestamp; `Lab19-CFO-Card.png` is saved.

## If something goes wrong
| What you see | What to do |
|---|---|
| `TriggerInputSchemaMismatch` | An amount arrived as text or the schema says `integer`: use the portal (it casts amounts) and set those fields to `number` |
| Planner **Create a task** fails: *Plan not found* or *Forbidden* | You are not a member of the team, or the plan is in another group: ask the trainer to add you, then re-pick Group Id and Plan Id |
| Tasks have no due date or the formula fails | Re-enter the formula as a formula, not as text; the column name must read `Due in days` exactly |
| TC1 still BLOCKED after completing the tasks | A task is *In progress* (50%), not *Completed* (100%): complete all six |
| Every answer lands in the rework branch | Compare **Outcome** with `Yes`, re-picked with ⚡; Outcome is text, not true/false |
| No card in Teams | Assigned to must be a resolved directory account (pick it, do not type it); check the Teams activity feed |
| The portal says *Failed to fetch* | The URL must end with `sig=…` and the workflow must be **Published** |
| *You need credits to continue … EnforcementUsageCredits* | The environment has no Copilot Credits: tell the trainer |

## Stretch
Add the morning check: a third workflow on a **Recurrence** trigger (09:00 on working days) that lists the plan's open tasks with a due date before today and sends each assignee a reminder with **Send an email (V2)**, logging each reminder in `CloseLog`.

## Reflect
Your sign-off workflow refuses a pack that does not tie, and still lets a false cause through to the CFO. Which other check in the Quillmere close could move from the CFO's judgement into a condition node, and which must stay with a person?
