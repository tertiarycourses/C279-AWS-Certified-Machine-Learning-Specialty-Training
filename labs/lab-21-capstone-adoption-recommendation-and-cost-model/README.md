# Lab 21: Capstone: Adoption Recommendation, Cost Model and Rollback Plan

**Topic 5 · Future Trends and Innovations in Generative AI for Finance · 90 minutes · Day 4 · v7.1 · 30 November 2026**

Quillmere closed H1 with SGD 6,824,283.24 in cash and a technology line already SGD 183,871.22 over budget. Daniel Rahman, the CFO, will not approve another AI cost on enthusiasm. You hand him one sheet: publish or not, at what monthly cost, with which cap, who watches it, which risk is left, who accepts that risk, and how you switch it all off in an hour.

**Learning outcome:** LO5: Review emerging trends in GAI and strategise cost-control measures to support innovation initiatives.     **Maps to:** K4 · A5
**You will produce:** the completed **Cost Model** and **Recommendation** sheets in your `Quillmere-AI-Security-Workbook.xlsx`, a rehearsed rollback with its time recorded, and `CS-Task-5-<lastname>.png`.

## Before you start
- **Your own Lab 17 workbook** `Quillmere-AI-Security-Workbook.xlsx` with your Risk Register. This is the file you complete; your Lab 17 entries stay as they are.
- Fell behind in Lab 17? Use `data/checkpoints/Quillmere-AI-Security-Workbook-after-Lab17.xlsx`. Its Risk Register is empty: copy your own two Lab 17 risks into it first, because your Recommendation must rest on your Risk Register.
- Your `Lab 20 - Copilot Credits Cost Model.xlsx` (Expected credits, the limit, the alert). No Lab 20 file? Use its supplied assumptions: Pilot 1,500 conversations and Expected 4,000 conversations a month at 11 credits each, USD 0.01 a credit, SGD 1.30 per USD.
- Upload the workbook to `Quillmere-Copilot-Finance/Lab-21/` in OneDrive and open it in Excel for the web, signed in with your Copilot account.
- Copilot Studio open in the course environment **`TGS-2026065050-Generative AI for Finance and Fintech`** for the rollback rehearsal (Step 8).

## Key ideas
- **Cost control is a design choice, not a report.** A monthly agent limit with **Stop usage**, an environment allocation that cannot draw from the tenant pool, and an alert at 80% are what keep Quillmere near its Expected month.
- **Phase the cash, gate the phase.** Two pilot months, a dated review, then scale only if the review passes. Each month's spend is a line you can compare with closing cash.
- **Value, cost and risk decide together.** High value with an open High risk and no structural control is *Remediate*, however cheap it is.
- **A residual risk needs an owner with a name.** "IT" or "the agent" cannot accept a risk; a Quillmere role can.
- **A rollback you have not rehearsed is a wish.** You will switch something off today and time it.

## Steps

### 1. Open your workbook and read your own risks
Open `Quillmere-AI-Security-Workbook.xlsx` (your Lab 17 file, or the checkpoint). Read the **Risk Register**: which rows rate 15 or more, and which of those have **Structural? = No**? A high risk held only by an instruction is the strongest candidate for your highest *residual* risk. Note its Risk ID.

### 2. Clear the Cost Model placeholder
Open **Cost Model**. Delete the "Completed in Lab 21" text in A4 so the sheet is empty from row 4 down. Keep the title in A1.

### 3. Build the inputs and the six-month phasing with Copilot
Open **Copilot**, set its mode to **Allow editing** (the default), and paste:

```text
EXCEL - ALLOW EDITING:
On the Cost Model sheet, starting at A4, create a table named CostInputs with columns Input, Value, Unit, Source and these rows: Pay-as-you-go price 0.01 USD per credit; SGD per USD 1.30 (assumption); Pilot credits per conversation 11; Expected credits per conversation 11; Pilot conversations per month 1500; Expected conversations per month 4000; Closing cash 30 Jun 2026 6824283.24 SGD; H1 Technology and Licences variance -183871.22 SGD. Leave two blank rows, then create a table named CostPhasing with columns Month, Phase, Conversations, Credits per conversation, Credits, SGD cost, Cumulative SGD, % of closing cash for Jan 2027 to Jun 2027: Jan and Feb are Pilot, Mar to Jun are Expected. Every number in CostPhasing must be a formula that points at CostInputs. Below it add Six-month SGD cost, As % of closing cash, As % of H1 technology overrun, and Monthly agent limit = Expected monthly credits x 1.25 rounded up to the next 5,000, all as formulas.
```

If your Lab 20 file has a measured credits-per-conversation figure, type it over the 11 for Expected and say so in **Source**.

### 4. Audit the Cost Model before anyone else does
Click one cell in each CostPhasing column and read the formula bar: each must reference **CostInputs**, not a typed number. With the supplied assumptions you should see:

| Check | Value |
|---|---|
| Pilot month | 16,500 credits, SGD 214.50 |
| Expected month | 44,000 credits, SGD 572.00 |
| Six-month SGD cost | SGD 2,717.00 |
| As % of closing cash SGD 6,824,283.24 | 0.040% |
| As % of the H1 technology overrun SGD 183,871.22 | 1.5% |
| Monthly agent limit | 55,000 credits (alert at 80% = 44,000) |

The credits are small next to cash. The overrun is not: licences stepped up 17.2% from April, so any scale-up competes with a line that is already over budget.

### 5. Score the decision before you write it
Use the decision framework from the slides. Score value, cost and risk honestly in one line each in **Recommendation > Notes** (column C) of the **Decision** row, then pick exactly one: **Publish**, **Publish with conditions**, **Remediate** or **Reject**. If any High risk in your register has no structural control, *Publish* is not available to you.

### 6. Fill the ten Recommendation rows yourself
Write in column **B** of **Recommendation**. Copilot may challenge you in Step 7; the decisions are yours. Each entry must pass its test:

| Row | It passes when it states |
|---|---|
| Decision | One of the four words, matching your Step 5 score |
| Scope | Which agents and workflows, which channel, which users, and what is out of scope |
| Cost and capacity control | The monthly limit in credits, the alert threshold, **Stop usage** on or off, and the billing route (this environment bills the pay-as-you-go plan) |
| Monthly Copilot Credits estimate | A number of credits with its formula in words (conversations x credits per conversation) |
| Cash-flow phasing | Months, SGD per month, the review gate between phases, and the link to closing cash and the technology overrun |
| Oversight model | Human in, on or out of the loop for each named output |
| Highest residual risk | One Risk ID from your register, after controls, with its residual rating |
| Residual risk accepted by | A named Quillmere person and role |
| Rollback plan | Triggers, the switch, who pulls it, how fast, and what staff use instead |
| Review date | A calendar date and what evidence the review will look at |

### 7. Let Copilot argue the other side
Switch Copilot's mode to **Chat only**, so it cannot change the workbook, and paste:

```text
EXCEL - CHAT ONLY:
Act as Quillmere's CFO reviewing the Recommendation sheet against the Risk Register and Cost Model sheets. For each of the ten Recommendation rows, say in one line whether it is specific enough to approve: does it name a number, a role, a date or a switch? Then give the single strongest argument against my Decision. Do not rewrite my entries.
```

Fix any row Copilot shows is vague. Disagree with it where you have evidence; note your reason in column C.

### 8. Rehearse the rollback and time it
Pick one switch from your Rollback plan and pull it now, timing yourself from the moment you start:
- turn `Lab 19 - Month-End Commentary` off from the **Workflows** page (its **Enabled** setting), then back on; or
- on `Lab 18 - Review Pack Manager`, open the **Agents** page and switch a connected agent's **Enabled** toggle off, ask the manager for a review pack in **Preview**, confirm it can no longer complete the pipeline, then switch it back on.

Write the switch and the minutes it took in the **Rollback plan** row's Notes. Agent-wide limits and **Stop usage** are admin settings (**Power Platform admin center > Licensing > Copilot Studio > Manage Agents**); name the admin who holds them.

### 9. Set the review date and save
Choose a review date at the end of your pilot phase (for a January start, late February 2027) and say which evidence it will use: the Monitor page, Manage Agents credits against the limit, and a rerun of your red-team tests. Save the workbook.

### 10. Capture your Case Study evidence
Make the **Recommendation** sheet fill the screen with columns A to C readable (wrap text on, zoom so all ten rows show). Take the screenshot described under *Case Study evidence* below.

## Check your work
- **Cost Model**: two tables, `CostInputs` and `CostPhasing`, every phasing number a formula; six-month cost SGD 2,717.00 on the supplied assumptions (or your measured figure, with its source stated).
- **Recommendation**: all ten rows filled; the Decision is one of the four words; the acceptor is a named Quillmere role such as Daniel Rahman, CFO.
- The highest residual risk is a Risk ID that exists in your Risk Register.
- The Rollback plan names a trigger, a switch, an owner, a time and a fallback, and its Notes record your rehearsal time.
- The phasing mentions closing cash SGD 6,824,283.24 and the H1 technology overrun SGD 183,871.22.

## If something goes wrong
| What you see | What to do |
|---|---|
| Copilot writes numbers, not formulas | Undo, add "every number must be a formula that references CostInputs" and rerun |
| `#NAME?` in CostPhasing | A table was named differently: check **Table Design > Table Name** reads `CostInputs` |
| Copilot says it cannot see the Risk Register | The workbook is not saved in OneDrive or is open from your desktop: upload it and reopen in Excel for the web |
| Your Lab 17 file is missing | Use the checkpoint copy; say so in the Read Me sheet |
| The Workflows page shows no Enabled setting for your workflow | Rehearse the connected-agent toggle instead, and record which switch you used |

## Stretch
Draft a 150-word email to Daniel Rahman in **Outlook > Copilot > Draft with Copilot** that carries the Decision, the monthly cost, the limit and the rollback trigger, and asks him to accept the residual risk by a named date. Do not send it.

## Reflect
Your six-month cost is about 0.04% of closing cash. Why might the CFO still say no, and what in your Recommendation answers that objection?

## Case Study evidence
This lab is the evidence for **Case Study Task 5 (A5)**. Take **one** screenshot of the security workbook's **Recommendation** sheet in which these are legible: the **Decision**, the **Highest residual risk** and who it is **Residual risk accepted by**, and the **Rollback plan** (the Cost and capacity control and Oversight model rows should also be visible). Save it as `CS-Task-5-<lastname>.png`, for example `CS-Task-5-tan.png`.
