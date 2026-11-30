# Lab 19: Workflow Calls an Agent: Month-End Commentary for Approval

**Topic 5 · Future Trends and Innovations in Generative AI for Finance · 55 minutes · Day 4 · v7.1 · 30 November 2026**

Quillmere's H1 net profit landed at SGD 1,381,767.31, SGD 389,922.33 short of budget, and the board wants two paragraphs explaining why. You build a workflow that hands the variance table to an agent, gets a draft back in about a minute, and then parks until a person says yes. The CFO gets fast commentary without a single unreviewed sentence reaching the board pack.

**Learning outcome:** LO5: Review emerging trends in GAI and strategise cost-control measures to support innovation initiatives.     **Maps to:** K4
**You will produce:** the published workflow `Lab 19 - Month-End Commentary` (Start → `Lab 19 - Commentary Agent` → Human review → If/Else → Teams post or email), two runs in Activity (one rejected, one approved), and `Lab19-Workflow.png`.

## Before you start
- Copilot Studio at `https://copilotstudio.microsoft.com`, signed in as `trainingN@tertiaryinfotech.onmicrosoft.com`, with the course environment **`TGS-2026065050-Generative AI for Finance and Fintech`** selected. Never the Default environment.
- Microsoft Teams open in another tab, signed in as the same account, and membership of the team `Tertiary Infotech - WSQ Courses`.
- This lab's `data/Quillmere-Variance-Table.txt` (you paste it at run time) and `data/Quillmere-Variance-Table.xlsx` (table `VarianceTable`; you check the draft against it). Its check cell reads **RECONCILED** against the control total SGD 1,381,767.31.
- You built a Human review gate in Lab 13; this lab reuses that pattern.

## Key ideas
- **The workflow decides; the agent writes.** The order of steps, who approves and where the output goes are fixed in the canvas. The model only fills one box.
- **The Agent node has no user-message field and no "Use general knowledge" switch.** Its **Instructions** box is the only place for per-run data, and grounding rests on your wording.
- **Insert every value with the ⚡ picker.** The Instructions editor is rich text: pasted `@{...}` expressions are silently mangled and the agent then receives nothing.
- **A blank default is the control.** The Human review `Outcome` input starts empty, so a reviewer who does nothing approves nothing.
- **Agent flows replace scripted RPA steps, not judgement.** Deterministic routing plus one model call plus one human decision is the pattern you will reuse most.

## Steps

### 1. Create and name the workflow
Select **Workflows > New workflow** (ignore the dropdown arrow). The designer opens with a **Start** node. Click the name at the top left, type `Lab 19 - Month-End Commentary`, confirm, and select **Save**.

### 2. Give the Start node two inputs
Select **Start**. Leave **Trigger type** at **Manual**. Under **Trigger inputs** select **Add an input > Text**, rename the input `Period` and give it the description `The reporting period, e.g. H1 FY2026`. Add a second **Text** input named `Variance table` with the description `Paste Quillmere-Variance-Table.txt`. Leave both without defaults and select **Save**.

### 3. Add the agent that drafts the commentary
Select **+** under **Start**. On the **Featured** tab under *Actions* select **Agent** once (each click creates a node; undo does not remove an extra one). Click the new node's title and rename it `Lab 19 - Commentary Agent`. Confirm the **Connection** shows your account. Leave **Agent** (the model picker) at its default.

Click into **Instructions** and **type** the prose below. Stop at each slot marked with square brackets, delete the bracket text, and insert the value with the **⚡** dynamic-content picker:

```text
COPILOT STUDIO - AGENT INSTRUCTIONS:
You are the FP&A commentary writer for Quillmere Financial Planners. Write the board-pack commentary on the half-year P&L variance table below.

Use only the figures in the table. Quote every amount in SGD exactly as it appears, with two decimals. Variance means Actual minus Budget; a negative variance is adverse.

Open with net profit, actual against budget, and the variance. Then explain the three largest adverse line variances, largest first, and the largest favourable line variance. Give a cause only when the table's "Known context" line states it; for every other line write "cause to be confirmed by FP&A".

Do not forecast. Do not recommend actions. Do not name any person. Write at most 180 words of plain English with no table. End with this exact line: DRAFT - for Finance Manager (FP&A) approval before the board pack.

Period: [insert Start > Period with the lightning picker]
Variance table: [insert Start > Variance table with the lightning picker]
```

| Slot | Insert with ⚡ |
|---|---|
| after `Period:` | Start → **Period** |
| after `Variance table:` | Start → **Variance table** |

Leave **Knowledge** empty and **Web search** off. Set **Output** to **Text response**. Select **Save**.

### 4. Add the Human review gate with a blank default
Select **+** under the agent node, then **Featured > Human review**. Rename it `Approve commentary`. Set **Channel** to **Teams**: the Outlook channel creates the request but never delivers it. In **Assigned to**, type your full training address, wait for the directory lookup and **click the suggestion**; a typed address you tab away from fails at run time. In **Message**, type:

```text
COPILOT STUDIO - HUMAN REVIEW MESSAGE:
Approve this H1 FY2026 variance commentary for the board pack? Check every figure against Quillmere-Variance-Table.xlsx first. Answer Yes to post it to the board pack channel. Answer No to send it back to FP&A with your comments.

[insert Lab 19 - Commentary Agent > text output with the lightning picker]
```

Under inputs select **Add an input > Yes/No**, name it `Outcome` and **leave the default blank**. Add a second input **Text** named `Comments`, default blank. Select **Save**.

### 5. Branch on the reviewer's answer
Select **+** under the Human review node and choose **If/Else**. Build the condition: **⚡ Approve commentary > Outcome**, operator **Equals**, value `Yes` typed as text. The Yes/No input publishes the string `Yes`, not boolean true, so comparing with `true` sends every run to Else. Select **Save**.

### 6. Post approved commentary to Teams
On the **True** branch select **+ > Connectors**, search `Microsoft Teams`, pick **Post message in a chat or channel**. Set **Post as** `Flow bot`, **Post in** `Channel`, **Team** `Tertiary Infotech - WSQ Courses` (pick it from the dropdown), **Channel** `General`. In **Message** type `APPROVED for the board pack - ` then insert ⚡ **Period**, a new line, ⚡ the agent's **text** output, a new line, `Reviewer comments: ` and ⚡ **Comments**. Select **Save**.

### 7. Return rejected commentary by email
On the **False** branch select **+ > Connectors**, search `Office 365 Outlook`, pick **Send an email (V2)**. In **To**, type your own training address as plain text (a typed expression in this field fails with a trailing-newline error). **Subject**: `Lab 19 - commentary returned for rework`. **Body**: type `Reviewer comments: `, insert ⚡ **Comments**, a new line, then ⚡ the agent's **text** output. Select **Save**. Do not drag any node afterwards: a moved node loses its configuration and is skipped silently.

### 8. Publish
Select **Publish**. The pill beside the name must change from **Draft** to **Published** with no **Review** badge. If Publish fails with **EnforcementUsageCredits**, the course environment has no Copilot Credits left: tell the trainer; nothing is wrong with your canvas.

### 9. Run it and reject the first draft
Select **Run** (▷). Enter **Period** `H1 FY2026 (1 Jan - 30 Jun 2026)`. Open `Quillmere-Variance-Table.txt`, copy everything and paste it into **Variance table**. Select **Run**. Activity shows **Running**; the agent step takes about a minute, then the run parks at **Approve commentary**. In Teams open **Chat > Workflows** and find the card *Request information | Microsoft Copilot Studio* (allow a minute or two). Check the draft against the workbook:

- net profit **SGD 1,381,767.31** against budget **SGD 1,771,689.64**, variance **SGD -389,922.33**;
- the three largest adverse lines: Technology and Licences **-183,871.22**, Insurance Commissions **-140,729.60**, Marketing **-111,171.96**;
- the largest favourable line: Investment Platform Fees **75,453.98**;
- Insurance Commissions marked "cause to be confirmed by FP&A".

Answer **Outcome = No**, type a comment such as `Lead with the insurance commission shortfall`, and submit. Within a few minutes the rework email arrives in your Outlook inbox.

### 10. Run again and approve
Run the workflow a second time with the same inputs. When the card arrives, check the same figures and answer **Outcome = Yes** with a short comment. The approved commentary appears in **Tertiary Infotech - WSQ Courses > General**, posted by the Flow bot.

### 11. Read the evidence, not the colour of the run
Open **Activity**, select the approved run, then select **Lab 19 - Commentary Agent** and read **Run Details > Outputs**: that is exactly what the model wrote. Select **Approve commentary**: its outputs show your `Outcome` as the text `Yes`, your `Comments`, and `responderObjectId` (the Entra ID of whoever answered). Note the run duration for Lab 20.

### 12. Capture the canvas
Take one screenshot of the whole canvas showing Start, `Lab 19 - Commentary Agent`, `Approve commentary` with Channel Teams, and both If/Else branches. Save it as `Lab19-Workflow.png` in `Quillmere-Copilot-Finance/Lab-19/`.

## Check your work
- `Lab 19 - Month-End Commentary` is **Published** with six configured nodes: Start, the agent, Human review, If/Else, Teams post, Outlook email.
- The `Outcome` input default is blank, and the condition reads **Outcome Equals Yes**.
- The approved Teams post quotes **SGD 1,381,767.31**, **SGD 1,771,689.64** and **SGD -389,922.33** exactly, and ends with the DRAFT line.
- The rework email from the first run carries your comment.
- Insurance Commissions reads "cause to be confirmed"; the only stated causes match the Known context line (licences up 17.2% from April, the March Quill Digital campaign).

## If something goes wrong
| What you see | What to do |
|---|---|
| The commentary is generic or says no table was supplied | A slot was pasted or typed, not picked: delete the reference in Instructions and re-insert it with ⚡ |
| `Required field 'assignedTo' is missing or empty` at run time | Retype your address in **Assigned to** and click the resolved suggestion; Save; Publish |
| Every answer, Yes or No, lands in the email branch | The condition compares with `true` or holds a stale token: re-pick **Outcome** with ⚡ and type `Yes` |
| No card in Teams after five minutes | The run still shows *Running* in Activity, which proves the gate works. Check the **Workflows** bot chat, not the Approvals app; ask the trainer to check the channel is **Teams** |
| Outlook node fails with `'"...\n"'` in the error | You typed an expression in **To**: replace it with your address as plain text |
| Publish blocked with EnforcementUsageCredits | Course environment has no credits; the trainer tops up the pay-as-you-go plan |

## Stretch
Change **Output** on the agent node to **Custom structured output** with three fields (`headline`, `commentary`, `causesNotEstablished`) and reference `commentary` in the Teams message with ⚡. Then a Teams post can show the headline on its own line without asking the model to format text.

## Reflect
The agent, the reviewer and the Teams post all touch the same commentary. Which of the three would you blame if a wrong figure reached the board, and what would you change so it cannot happen twice?
