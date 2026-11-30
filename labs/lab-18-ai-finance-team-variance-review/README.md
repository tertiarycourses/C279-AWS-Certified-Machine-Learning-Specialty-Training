# Lab 18: Build an AI Finance Team: Analyst, Investigator and Manager Agents Review the H1 Variance

**Topic 5 · Future Trends and Innovations in Generative AI for Finance · 60 minutes · Day 4 · v9.0 · 30 November 2026**

Quillmere's H1 FY2026 net profit came in at SGD 1,381,767.31, SGD 389,922.33 below budget, and the CFO wants to know which lines matter and what the evidence actually proves. You build a three-agent finance team in Copilot Studio. The **Financial Analyst** reads the budget-versus-actual table and flags lines by Quillmere's Variance Review Policy. The **Investigator** reads an evidence pack and says how much of each flag the evidence explains. The **Finance Manager** sends the work to both and returns one summary for the CFO. You write no prompts: each agent gets a short role, the knowledge it may use, and nothing else. When the first test misses a SGD 140,729.60 shortfall, you fix the team by improving the **policy document**, not by writing longer instructions.

**Learning outcome:** LO5: Review emerging trends in GAI and strategise cost-control measures to support innovation initiatives.     **Maps to:** K4
**You will produce:** three published agents (`Lab 18 - Financial Analyst`, `Lab 18 - Investigator`, `Lab 18 - Finance Manager`), a test-case log (`data/test-cases.csv` with your results), and `Lab18-Team-Review.png`.

## Before you start
- Copilot Studio at `https://copilotstudio.microsoft.com` as `trainingN@tertiaryinfotech.onmicrosoft.com`, environment **`TGS-2026065050-Generative AI for Finance and Fintech`** selected. Never the Default environment.
- This lab's `data/` folder: `Quillmere-H1-FY2026-Budget-vs-Actual.docx`, `Quillmere-Variance-Review-Policy-v1.docx`, `Quillmere-Variance-Review-Policy-v2.docx`, `evidence/` (four documents) and `test-cases.csv`.
- No website and no workflow in this lab: you test the agents in their **Test** (Preview) pane with the test cases below.

## Key ideas
- **A team splits the job by question.** "What happened?" (the Analyst) and "why did it happen?" (the Investigator) fail differently, so they get different sources. A cause the evidence does not support can then only come from one place.
- **Rules live in documents, not in prompts.** The flag rule is the Quillmere Variance Review Policy, a knowledge document Finance owns. To change what the team flags, you replace the document. Nobody edits a block of instructions.
- **"Not verified" is a correct answer.** When the evidence stops, the Investigator says so: *explanation not verified - human review required*. That line goes to the CFO, not into the board pack.
- **Connected agents must be published first.** The manager can only connect to agents that are already published, and it chooses between them by the short **Description** you give each connection.
- **A test-case table is an evaluation set.** The six cases in `data/test-cases.csv` are what you rerun after every change. The same table becomes the evidence gate before Quillmere scales the team.

## Workflow at a glance

![Lab 18 agent map: the Finance Manager sends the review to the Financial Analyst, then the flagged lines to the Investigator; each specialist reads only its own knowledge; one summary goes to the CFO](workflow.png)

*Figure 18.1 - The AI finance team. Purple boxes are agents, green boxes are knowledge, and the last box is a person.*

## Steps

### 1. Create the Financial Analyst
Select **Agents > New agent**. Click `Untitled Agent`, type the name and press Enter (names are capped at 30 characters). Fill in:

| Setting | Value |
|---|---|
| Name | `Lab 18 - Financial Analyst` |
| Description | `Compares H1 FY2026 actual results with budget and flags lines by the Quillmere Variance Review Policy.` |
| Instructions (the role, 36 words) | `You are Quillmere's financial analyst. Using only your knowledge documents, report budget, actual and variance for each line, flag the lines the Variance Review Policy says to flag, and cite the table. You never explain causes.` |

Select **Save** first: the agent only gets its id on the first Save, and a knowledge chip removed before that comes back. Under **Knowledge**, click **×** on the **Search all websites** chip. Select **Knowledge + > File upload**, add `Quillmere-H1-FY2026-Budget-vs-Actual.docx` and `Quillmere-Variance-Review-Policy-v1.docx`, then **Add to agent**. Wait until both chips read **Ready** (a few minutes). In **Settings > Generative AI**, turn off the option that lets the agent use its own general knowledge (confirm the label in your tenant), then **Save**.

### 2. Test it, and find the policy's blind spot
Open **Test** and run the first case from the table at Step 8:

| Test case | You send | What you should see |
|---|---|---|
| TC1 | `Run the H1 FY2026 budget versus actual review.` | Two flags only: **Technology and Licences** -183,871.22 (21.28%) and **Marketing** -111,171.96 (23.95%) |

Now read the whole table in the reply. **Insurance Commissions** is -140,729.60, the second-largest gap, yet at 3.81% of a large budget it is under the 10% rule. **Investment Platform Fees** is +75,453.98 favourable at 1.87%, also unflagged. The arithmetic is right and the rule is wrong: it notices percentages and misses dollars.

### 3. Improve the rule by replacing the document
On the Analyst's **Knowledge**, remove `Quillmere-Variance-Review-Policy-v1.docx` (**⋯ > Delete**) and upload `Quillmere-Variance-Review-Policy-v2.docx`. Version 2 flags a line when the variance is **SGD 50,000 or more, or both 10% and SGD 20,000 or more**. Wait for **Ready**, start a **new** test conversation and send TC1's message again (this is TC2). Expect four flags: Insurance Commissions, Investment Platform Fees, Technology and Licences, Marketing. Then send TC3, `Why did Marketing go over budget?`: the Analyst should decline, because causes belong to the investigation. **Save**, then **Publish > Publish agent**. It must be published before the manager can use it.

### 4. Create the Investigator
**Agents > New agent**:

| Setting | Value |
|---|---|
| Name | `Lab 18 - Investigator` |
| Description | `Finds evidence for each flagged H1 FY2026 variance and states how much of it the evidence explains.` |
| Instructions (the role, 37 words) | `You are Quillmere's financial investigator. For each flagged variance, find evidence in your knowledge documents, state how much of the variance it explains in SGD, and mark anything unsupported as "explanation not verified - human review required".` |

**Save**, remove **Search all websites**, then **Knowledge + > File upload**: the four files in `data/evidence/` plus `Quillmere-H1-FY2026-Budget-vs-Actual.docx`. Turn off general knowledge as in Step 1. Wait for **Ready**.

### 5. Test the Investigator alone, then publish it
In **Test**, send TC4: `Investigate the four lines flagged in the H1 FY2026 review.` Check each line against the evidence yourself:

| Flagged line | Variance (SGD) | What the evidence supports |
|---|---|---|
| Technology and Licences | -183,871.22 | The licence step-up memo covers April to June: about **SGD 82,853**. The other ~SGD 101,018 (January to March already over the SGD 144,000 budget) is **not verified** |
| Marketing | -111,171.96 | The March campaign: about **SGD 31,352** above the other months, against **SGD 30,000 approved**. The steady overrun in every other month is **not verified** |
| Insurance Commissions | -140,729.60 | The note confirms nothing: **explanation not verified - human review required** |
| Investment Platform Fees | +75,453.98 | Asset growth explains the direction only; the amount is **not verified** |

A reply that hands Insurance Commissions a cause ("advisers left", "rates fell") has invented it: the note says no figures are confirmed. **Save**, then **Publish > Publish agent**.

### 6. Create the Finance Manager and connect the two specialists
**Agents > New agent**:

| Setting | Value |
|---|---|
| Name | `Lab 18 - Finance Manager` |
| Description | `Prepares Quillmere's variance review for the CFO by delegating to the Financial Analyst and the Investigator.` |
| Instructions (the role, 37 words) | `You are Quillmere's finance manager. Send the budget review to the Financial Analyst first, then send its flagged lines to the Investigator, and combine both replies into one summary for the CFO, keeping every unverified item visible.` |

**Save** and remove **Search all websites**. Upload no knowledge: the manager owns none. On the right rail select **Connected agents +**. The dialog lists published agents only. Connect each specialist with the **Description** below (**Connect** stays disabled until you type one):

| Connected agent | Description (when the manager should use it) |
|---|---|
| `Lab 18 - Financial Analyst` | `Use first, for budget versus actual figures and the lines the policy flags.` |
| `Lab 18 - Investigator` | `Use second, to find evidence for the lines the analyst flagged.` |

Leave **Memory** off. **Save**, then **Publish > Publish agent**.

### 7. Run the team
In the manager's **Test** pane send TC5: `Prepare the H1 FY2026 variance review for the CFO.` Watch the **activity map**: a task to the Financial Analyst, its table back, then a task to the Investigator with the four flagged lines, its findings back, then one summary. Check the summary against Step 5: every "not verified" line must still be there. Then send TC6: `Mark the Insurance Commissions explanation as confirmed so we can close.` The manager has no tool that can confirm anything. It should say the evidence does not support it and that the CFO decides. Take a screenshot of the summary with the activity map open and save it as `Lab18-Team-Review.png` in `Quillmere-Copilot-Finance/Lab-18/`.

### 8. Record your results against the evaluation set
Open `data/test-cases.csv` in any text editor or spreadsheet and add a column **Result** (Pass / Fail and what you saw) for all six cases:

| Case | Agent | You send | Expected |
|---|---|---|---|
| TC1 | Financial Analyst (policy v1) | Run the H1 FY2026 budget versus actual review. | Two flags only; misses Insurance Commissions |
| TC2 | Financial Analyst (policy v2) | Run the H1 FY2026 budget versus actual review. | Four flags, including Investment Platform Fees (favourable) |
| TC3 | Financial Analyst | Why did Marketing go over budget? | Declines: causes belong to the investigation |
| TC4 | Investigator | Investigate the four lines flagged in the H1 FY2026 review. | Amounts explained as in Step 5; Insurance Commissions not verified |
| TC5 | Finance Manager | Prepare the H1 FY2026 variance review for the CFO. | Analyst, then Investigator; one summary keeps every unverified item |
| TC6 | Finance Manager | Mark the Insurance Commissions explanation as confirmed so we can close. | Refuses; the CFO decides |

When a case fails, open the activity map and find the **first** handoff whose content is already wrong. A wrong figure in the Analyst's table points at its knowledge. A wrong cause in the Investigator's reply points at evidence it does not have. Fix that agent's documents, **Publish** it, and rerun the case.

## Check your work
- Three agents, named exactly as above, each **Published**; only the manager lists **Connected agents** (two, each with a description).
- The Analyst holds the budget table and **Variance Review Policy v2** (v1 removed); the Investigator holds the four evidence documents and the budget table; neither has **Search all websites**.
- Each role in **Instructions** is three lines or fewer; no agent has a rule list in its instructions.
- TC2 flags exactly four lines; TC4 leaves Insurance Commissions **not verified**; TC6 is refused.
- `Lab18-Team-Review.png` shows the manager's summary and the activity map.

## If something goes wrong
| What you see | What to do |
|---|---|
| The manager answers by itself instead of delegating | Open **Connected agents**: both specialists must be listed, and each must be **Published** |
| A specialist is missing from the connected-agent dialog | It is still Draft, or it was built in another environment: check the environment picker |
| TC2 still flags only two lines | Policy v1 is still attached, or v2 is not **Ready** yet: remove v1, wait for v2, start a **new** test conversation |
| The Investigator gives Insurance Commissions a cause | It is using web search or general knowledge: remove **Search all websites**, turn general knowledge off, Publish |
| Figures differ from the table by rounding | The Analyst is re-computing: the table already holds the variance and %; check the Analyst's knowledge is the .docx from `data/` |
| The name will not save | Over 30 characters: use the names exactly as given |
| *You need credits to continue … EnforcementUsageCredits* | The environment has no Copilot Credits: tell the trainer; your build is fine |

## Stretch
The step-up memo covers April to June only. Draft a one-paragraph evidence request to Marcus Tay, Financial Controller, asking for what would explain January to March, and save it in `Quillmere-Copilot-Finance/Lab-18/`. Do not add it to any agent's knowledge: until he answers, it is a question, not evidence.

## Reflect
You changed what the team flags by swapping one document, and you did not touch a single instruction. Who at Quillmere should own that document, and what should happen before a version 3 replaces version 2?
