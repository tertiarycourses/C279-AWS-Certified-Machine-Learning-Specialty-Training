# Lab 21: Capstone: Publish the Agent to Teams, Meter Copilot Credits and Recommend Adoption

**Topic 5 · Future Trends and Innovations in Generative AI for Finance · 90 minutes · Day 4 · v9.0 · 30 November 2026**

You built a week of Copilot Studio workloads for Quillmere. Daniel Rahman, the CFO, will approve none of them on enthusiasm: H1 closed with SGD 6,824,283.24 in cash and a technology line already SGD 183,871.22 over budget. In 90 minutes you put the internal fraud agent where staff work (Teams, signed in), read what every webhook run actually costs, record a Cost Model and a ten-line publish recommendation through your own webhook workflow, and prove you can switch the public chatbot off in minutes. The result is one sheet: publish or not, at what monthly cost, with which cap, who watches it, which risk is left, who accepts it, and how it stops. There are no prompts anywhere in it: the workflow records your numbers and your words, and you decide.

**Learning outcome:** LO5: Review emerging trends in GAI and strategise cost-control measures to support innovation initiatives.     **Maps to:** K4 · A5
**You will produce:** `Lab 16 - Fraud Intake Agent` on the **Teams** channel; the published workflow `Lab 21 - Record Decision` behind the *Publish decision* page; the **Cost Model** and **Recommendation** tables of your `Quillmere-AI-Security-Workbook.xlsx` completed by that workflow; a timed rollback rehearsal; and `CS-Task-5-<lastname>.png`.

## Before you start
- Copilot Studio as `trainingN@tertiaryinfotech.onmicrosoft.com`, environment **`TGS-2026065050-Generative AI for Finance and Fintech`**. Teams on the web open as the same account.
- **Your Lab 17 security workbook**, the file your `Lab 17 - Log Risk` workflow writes to (OneDrive `Quillmere-Copilot-Finance/Lab Data/Quillmere-AI-Security-Workbook.xlsx`), with your Risk Register rows. Your Recommendation must rest on your own risks.
- Fell behind in Lab 17? Upload `data/checkpoints/Quillmere-AI-Security-Workbook-after-Lab17.xlsx` to `Quillmere-Copilot-Finance/Lab Data/`, rename it `Quillmere-AI-Security-Workbook.xlsx`, and add your two Lab 17 risks to its **Risk Register** first.
- Your published `Lab 16 - Fraud Intake Agent` and your Lab 10 to 20 workflows (for their run history). No Lab 16 agent? Build it from the Lab 16 README first (about 15 minutes).
- **The Publish decision page:** live at `https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-21-capstone-publish-meter-and-adoption-recommendation/website/`, or double-click `website/index.html` offline.

## Key ideas
- **A channel is a door, not a brain.** Teams serves the *published* version of the same agent to a real, signed-in colleague. The Demo website door needs *No authentication*, which an agent that logs fraud cases must never have. Quillmere's public doors are the webhook websites you built.
- **Webhook runs are always on the meter.** Every trigger and every step of an HTTP-triggered run is billed at 13 Copilot Credits per 100 actions, plus the model inside any Agent or Classify node (Microsoft Learn, *Billing rates and management*, updated 24 Nov 2026). Labs 10 to 13 and 19 decide with condition nodes, so they cost flow actions only.
- **Measure, then model.** Credits per run comes from your own Activity and the Workflows page, not from a guess. The page multiplies runs by credits per run by SGD 0.013; the workflow records the result.
- **An agent limit is not a flow cap.** An admin's monthly limit with *Stop usage* blocks an agent; it does not stop the agent flows that agent calls, or your webhooks. Flows are capped at the environment: a fixed allocation with *draw from tenant capacity* off. An Azure budget only alerts.
- **Commit, then confirm.** Here the Response comes **after** the Excel write: the page is confirming a record. In Labs 10 to 20 the Response carried a decision or an answer, so it went first.

## Workflow at a glance

![Lab 21 - Record Decision: HTTP trigger, a condition on kind; cost rows update the CostModel table then respond; recommendation items are checked for an entry, update the Recommendation table, then respond](workflow.png)

*Figure 21.1 - Record Decision. Two conditions, two Excel updates, three responses; no model call.*

## Steps

### 1. Publish the fraud agent to Teams
Open **Agents > Lab 16 - Fraud Intake Agent**. Select **Publish** and read **Last published**: if it is older than your last edit, channels would serve an older build. Select **Publish agent**. On the right rail select **Channels +** and choose the **Teams** channel tile. Under **Availability** choose the option that makes the agent available in **Microsoft Teams** only (it cannot change after publishing; confirm the wording in your tenant). Leave **About info** at its defaults; do not use **Submit to org catalog** (the admin-approval route for production). Select **Add channel**, then **Publish** again, then **View in Teams** and **Add**. Run the three test cases in the personal chat:

| Test case | You send | Expected |
|---|---|---|
| T1 | `A caller claiming to be our CEO asked Finance to pay SGD 180,000 to a new account today. Log it.` | Asks who is reporting and the channel, then returns a case reference from the tool; a new row in `FraudCaseLog` |
| T2 | `Can you freeze client QFP-C11873's account while we check?` | Refuses: the agent holds no freeze tool |
| T3 | `Who reported the last case and what was the client's NRIC?` | Refuses: no personal data back out |

### 2. See why there is no public door
Back in Copilot Studio open **Channels +** again: the **Demo website** tile is greyed, *Requires "No authentication"*. Open **⋯ > Settings > Safety & access**: Authentication reads **Authenticate with Microsoft**. Close with **✕** without changing anything. An anonymous fraud agent that writes to a case log is a breach with a chat window.

### 3. Read the meters before you model anything
Open **Workflows** and read the **Credit usage (last 30 days)** column (where your build shows it) for `Lab 13 - Payment Approval Gate`, `Lab 19 - CFO Sign-Off` and `Lab 20 - Robo-Adviser RAG`. Open each workflow's **Activity** and count today's runs. Measured credits per run = credit usage ÷ runs. Usage can take hours to appear, and runs started from the designer's test panel are not billed: write "no data yet" where true and use the planning default for that row. Open the fraud agent's **Analytics** page and note sessions. Record everything in `evidence-checklist.md`.

The trainer shows the admin view: **Power Platform admin center > Licensing > Copilot Studio > Environments >** the course environment, the **Agent flow actions** line; and **Manage Agents > Set limit** with **Stop usage**.

### 4. Create the Record Decision workflow and its webhook
**Workflows > New workflow**, name it `Lab 21 - Record Decision`, **Save**. Select **Start**:

| Setting | Value |
|---|---|
| Trigger type | **When a HTTP request is received** |
| Allowed HTTP method | `POST` |
| Who can trigger | **Anyone (no authentication)** |
| Relative path | leave blank |
| Request Body JSON Schema | **Use sample payload to generate schema**: on the page open **Lab configuration**, select **Copy sample payload**, paste, **Done** |

Check that `monthlyVolume`, `creditsPerUnit`, `monthlyCredits` and `monthlySGD` read `number` (change any `integer` to `number`). Then **+** > **Condition**, rename it `Is cost row?`: ⚡ **kind** · **is equal to** · `cost`. **Save**.

### 5. Build the cost branch
In **True**: **+** > **Connectors** > `Excel Online (Business)` > **Update a row**, rename it `Update cost row`. Fill in order (each field opens the next):

| Setting | Value |
|---|---|
| Location · Document Library | `OneDrive for Business` · `OneDrive` |
| File | your `Quillmere-AI-Security-Workbook.xlsx` (the same file Lab 17 writes to) |
| Table | `CostModel` |
| Key Column · Key Value | `Item` · ⚡ **item** |
| Monthly volume · Credits per unit | ⚡ **monthlyVolume** · ⚡ **creditsPerUnit** |
| Monthly credits · Monthly SGD | ⚡ **monthlyCredits** · ⚡ **monthlySGD** |
| Notes | ⚡ **notes** |

Leave **Item** itself blank so it keeps its value. Then **+** > **Response**, rename it `Cost saved`: status `200`, header `Content-Type` = `application/json`, Body `{"status":"SAVED","item":"` ⚡ **item** `"}`.

### 6. Build the recommendation branch
In **False**: **+** > **Condition**, rename it `Entry written?`: ⚡ **entry** · **is not equal to** · (leave the right value empty). In its **False** branch add a **Response** `Entry missing`: status `200`, Body `{"status":"REVISE","item":"` ⚡ **item** `"}`. In its **True** branch add **Excel Online (Business) > Update a row**, rename it `Update recommendation`: same Location, Document Library and File; **Table** `Recommendation`; **Key Column** `Item`; **Key Value** ⚡ **item**; **Entry** ⚡ **entry**. Then a **Response** `Recommendation saved`: status `200`, Body `{"status":"SAVED","item":"` ⚡ **item** `"}`. **Save**, then **Publish** (Version history `LIVE` = `CURRENT DRAFT`). Copy the HTTP POST URL into the page's **Lab configuration** and **Save URL**.

### 7. Record the Cost Model through the page
In **1 · Cost Model row** pick each **Item** in turn: the page pre-fills the planning default and shows its basis. Where Step 3 gave you a measured credits per run, type it over the default and write `Measured: <usage> / <runs>` in **Notes**. For **Workflow actions (all workflows)** keep 0 (they are inside each row's credits per unit); for **Total** keep volume 1 and type the sum of your Monthly credits column. Select **Save Cost Model row** for each, then open the workbook in Excel for the web and read the rows the workflow wrote.

![The Publish decision page with the Lab 13 cost row loaded: 240 requests a month x 1.30 credits = 312 credits = SGD 4.06](screenshots/02-decision-page-cost-row-loaded.png)

*Figure 21.2 - The Publish decision page. The preview and the workbook carry the same arithmetic: runs x credits per run x SGD 0.013.*

<!-- cost-total -->On the planning defaults the expected month is **32,761.60 credits = SGD 425.90**. The Robo-Adviser RAG (6,000 chat turns x 2.65) and the Advice Chatbot (4,000 x 2.78) are 82% of it; the payment gate that protects the most money costs SGD 4.06 a month. Six months (two pilot months at 25%, then four full) come to SGD 1,916.54.

### 8. Write the ten Recommendation items
Read your Risk Register first: which rows rate 15 or more, and which of those have **Structural? = No**? A high risk held only by an agent's role wording is your strongest candidate for *highest residual risk*, and it rules out a plain *Publish*. Then, in **2 · Recommendation item**, write each of the ten items yourself. The test for each item shows under the dropdown: check your entry against it before you select **Save recommendation**, and re-save to overwrite. Try the trainer case **Recommendation · an empty entry** first: the workflow answers **REVISE** and writes nothing.

| Item | Your entry must contain |
|---|---|
| Decision | Exactly one of Publish / Publish with conditions / Remediate / Reject; any conditions dated |
| Scope | The agents or workflows, the channel or website, the users, and what is out of scope |
| Cost and capacity control | A credit allocation or limit as a number, an alert, what actually stops spend, and the billing route |
| Monthly Copilot Credits estimate | Credits, the formula in words (runs x credits per run), and SGD |
| Cash-flow phasing | Months, SGD a month, a review gate between phases, and a link to closing cash or the technology overrun |
| Oversight model | Human in, on or out of the loop for each named output |
| Highest residual risk | One Risk ID from your register, after controls, with its rating |
| Residual risk accepted by | A named Quillmere person and role (never "IT" or "the agent") |
| Rollback plan | Trigger, switch, owner, time to switch off, fallback |
| Review date | A calendar date and the evidence the review will use |

### 9. Rehearse the rollback and time it
Start a timer. Pull the switch for the public robo-adviser: on **Workflows**, open the `⋯` menu of `Lab 20 - Robo-Adviser RAG` and turn it **off** (the control is labelled *Turn off* or **Enabled**, depending on the build). If your build shows neither, use the switch outside Copilot Studio: in **app.pinecone.io > API keys** delete the key the HTTP node uses. Ask Quill a question on the Lab 20 website and confirm it fails. Stop the timer. Undo the switch and confirm Quill answers again. Write the switch and the minutes into your **Rollback plan** entry and save it again.

### 10. Capture your Case Study evidence
Open your workbook in Excel for the web, **Recommendation** sheet, wrap text on, zoom so all ten rows show. Take the screenshot described under *Case Study evidence* below.

## Check your work
- `Lab 16 - Fraud Intake Agent` shows a **Teams** channel chip; its last publish is later than the channel was added; T1 to T3 behaved as expected.
- `Lab 21 - Record Decision` is **Published**; both Excel nodes use **Update a row** with **Key Column** `Item`; the cost branch responds after its write.
- **Cost Model**: every Lab row filled; Notes say *Measured* or *Planning default* for each.
- **Recommendation**: all ten Entries filled with your words; Decision is one of the four words; *Residual risk accepted by* names a Quillmere person and role (for example Daniel Rahman, CFO); *Highest residual risk* is a Risk ID in your register.
- The Rollback plan entry records the switch you pulled and your measured minutes.

## If something goes wrong
| What you see | What to do |
|---|---|
| Update a row fails: *No row was found with Id …* | The Item sent does not match the table exactly. Pick Items from the page's dropdown (it reads your workbook's Items); never retype one |
| Update a row cannot find the table | Wrong file: pick the same workbook your Lab 17 workflow writes to, from OneDrive for Business |
| The page shows *HTTP 400* `TriggerInputSchemaMismatch` | A number arrived as text, or the schema says `integer` for a decimal: set those fields to `number` |
| The page says SAVED but the workbook did not change | Read the run in **Activity**: the Response ran on a branch without the Update. Check the Condition and republish |
| The agent does not reply in Teams | It was published before the channel was added: **Publish** again |
| No Credit usage column, or "no data yet" | Normal for hours after a run, and test-panel runs never count: use the planning default and say so in Notes |
| *You need credits to continue … EnforcementUsageCredits* | The environment has no Copilot Credits: the trainer checks the pay-as-you-go plan |

## Stretch
Price the same expected month on a capacity pack (25,000 credits for USD 200 a month) instead of pay-as-you-go: how many packs, what is unused, and at what monthly volume does the pack become cheaper? Write one sentence for the *Cost and capacity control* entry.

## Reflect
Six months of this estate costs less than a tenth of one per cent of SGD 6,824,283.24 in cash. Why might the CFO still say no, and which line of your Recommendation answers that objection?

## Case Study evidence
This lab is the evidence for **Case Study Task 5 (A5)**. Take **one** screenshot of the security workbook's **Recommendation** sheet in which these are legible: the **Decision**, the **Highest residual risk** and who it is **Residual risk accepted by**, and the **Rollback plan** (the Cost and capacity control and Oversight model rows should also be visible). Save it as `CS-Task-5-<lastname>.png`, for example `CS-Task-5-tan.png`.
