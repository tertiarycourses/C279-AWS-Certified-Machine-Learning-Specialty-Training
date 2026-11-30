# Lab 19: Webhook Month-End Close: the Close Portal Calls an Agent, the CFO Approves

**Topic 5 · Future Trends and Innovations in Generative AI for Finance · 55 minutes · Day 4 · v8.0 · 30 November 2026**

Quillmere's H1 net profit landed at SGD 1,381,767.31, SGD 389,922.33 short of budget, and the board wants the words by Friday. Today FP&A emails a spreadsheet, someone writes two paragraphs at midnight, and nobody checks that the figures in the words match the ledger. You wire Quillmere's Close Portal to a Copilot Studio webhook: the portal posts the close pack, the workflow checks that net profit reconciles to the ledger before any model sees it, an agent drafts the commentary in under a minute, and the run parks until the CFO says yes in Teams.

**Learning outcome:** LO5: Review emerging trends in GAI and strategise cost-control measures to support innovation initiatives.     **Maps to:** K4
**You will produce:** the published workflow `Lab 19 - Month-End Commentary` (HTTP trigger → Close pack → Commentary Agent → Response → CFO approval → If/Else → Teams post or rework email), three runs from the Close Portal (one approved, two rejected) and `Lab19-Workflow.png`.

## Before you start
- Copilot Studio at `https://copilotstudio.microsoft.com`, signed in with your tenant account `trainingN@tertiaryinfotech.onmicrosoft.com` (password: Trainer will provide). In the environment picker select **`TGS-2026065050-Generative AI for Finance and Fintech`** (the display name keeps the course's earlier title). Never build in the Default environment.
- Microsoft Teams (`https://teams.microsoft.com`) open in another tab as the same account, with membership of the team **Tertiary Infotech - WSQ Courses**. Outlook on the web open for the rework email.
- This lab's folder: `website/` (the Close Portal: double-click `website/index.html`), `data/Quillmere-H1-Variance-Table.csv` (the figures you check before you approve) and `COPY-PROMPTS.txt`.
- You built a webhook in Lab 12 and a Human review gate in Lab 13. This lab joins them behind a finance system.

## Key ideas
- **A webhook lets a system start the work.** Nobody presses Run: the Close Portal posts the close pack the moment FP&A submits it. Every webhook run is billed (Lab 21); nobody's Microsoft 365 Copilot licence covers it.
- **Reconcile in the workflow, write in the agent.** The Compose node compares net profit with the ledger control total using `equals()`. That check is arithmetic, so it is structural; the model is told the answer and is never asked to work it out.
- **The Response goes back before the gate.** FP&A sees the draft in seconds; the CFO's decision can take a day. A Response after the Human review would hang the portal until someone in another building clicks a button.
- **The agent obeys the context line; the human checks it.** The agent may state a cause only when FP&A's *Known context* says so. If that line is wrong, the draft is wrong with confidence. That is what the CFO is for.

## The workflow you build

| # | Node (name on the canvas) | Type | What it does |
|---|---|---|---|
| 1 | When a HTTP request is received | Trigger | Receives the close pack from the Close Portal |
| 2 | `Close pack` | Compose | Builds the facts block: Close ID, net profit, variance, the **Reconciles to the ledger** check, context, table |
| 3 | `Commentary Agent` | Agent | Drafts headline and commentary; custom structured output |
| 4 | Response | Response | Returns the draft to the portal (before the gate) |
| 5 | `CFO approval` | Human review | Teams card; `Outcome` Yes/No and `Comments` with **blank** defaults |
| 6 | `CFO approved?` | If/Else | `Outcome` Equals `Yes` |
| 7 | Post message in a chat or channel | Teams | Yes branch: the approved commentary to *General* |
| 8 | Send an email (V2) | Outlook | No branch: the draft and comments back to FP&A (you) |

## Steps

### 1. Create the workflow and its webhook trigger
Select **Workflows > New workflow**. Click the name at the top left, type `Lab 19 - Month-End Commentary`, confirm and **Save**. Click **Start** and set **Trigger type** to **When a HTTP request is received**. Set **Allowed HTTP method** `POST`, **Who can trigger the flow?** **Anyone (no authentication)**, and leave **Relative path** blank (a typed path makes Publish fail on `inputs.relativePath`). Paste this into **Request Body JSON Schema**, then **Save**:

```text
COPILOT STUDIO - JSON SCHEMA:
{
  "type": "object",
  "properties": {
    "period": { "type": "string" },
    "preparedBy": { "type": "string" },
    "netProfitActual": { "type": "number" },
    "netProfitBudget": { "type": "number" },
    "controlTotal": { "type": "number" },
    "context": { "type": "string" },
    "varianceTable": { "type": "string" }
  },
  "required": ["period", "preparedBy", "netProfitActual", "netProfitBudget", "controlTotal", "varianceTable"]
}
```

The three amounts are JSON numbers; the portal's `script.js` casts them before it posts. The **HTTP POST URL** appears at the bottom of the panel after you save, and it answers only after you publish.

### 2. Build the close pack in a Compose node
Select **+** under the trigger > **Function** > **Compose** (Data Operations). Click the node title and rename it `Close pack`. Paste this block into **Inputs** (this field accepts pasted expressions; check that each `@{…}` turns into a chip):

```text
COPILOT STUDIO - COMPOSE INPUTS:
Close ID: CLOSE-@{formatDateTime(utcNow(),'yyyyMMddHHmmss')}
Period: @{triggerBody()?['period']}
Prepared by: @{triggerBody()?['preparedBy']}
Net profit actual (SGD): @{formatNumber(triggerBody()?['netProfitActual'], 'N2', 'en-US')}
Net profit budget (SGD): @{formatNumber(triggerBody()?['netProfitBudget'], 'N2', 'en-US')}
Net profit variance (SGD): @{formatNumber(sub(triggerBody()?['netProfitActual'], triggerBody()?['netProfitBudget']), 'N2', 'en-US')}
Ledger control total (SGD): @{formatNumber(triggerBody()?['controlTotal'], 'N2', 'en-US')}
Reconciles to the ledger: @{equals(triggerBody()?['netProfitActual'], triggerBody()?['controlTotal'])}
Known context from FP&A: @{triggerBody()?['context']}
Variance table:
@{triggerBody()?['varianceTable']}
```

`equals()` returns `true` or `false`, so the reconciliation is decided by the workflow before the agent reads a word. **Save**.

### 3. Add the Commentary Agent with structured output
Select **+** under `Close pack` > **Agent** (once: every click adds a node). Rename it `Commentary Agent`. Confirm the **Connection** and leave the model at its default. Leave **Knowledge** empty and **Web search** and **Request human assistance** off. Click into **Instructions** and paste everything below, down to and including `## Close pack`:

```text
COPILOT STUDIO - AGENT NODE INSTRUCTIONS:
You are the FP&A commentary writer for Quillmere Financial Planners. You draft the board-pack commentary on a half-year P&L close pack. You never publish anything: the CFO approves or rejects your draft.

Apply these rules in order.
1. Read the line "Reconciles to the ledger". If it is false, set headline to "DO NOT PUBLISH - net profit does not reconcile to the ledger", write one sentence in commentary that states the net profit in the pack, the ledger control total and the difference, and stop. Do not explain any variance.
2. Use only the figures in the close pack. Quote every amount in SGD exactly as written, with two decimals. Variance means Actual minus Budget; a negative variance is adverse.
3. Open with net profit, actual against budget, and the variance. Then explain the three largest adverse variances among the revenue and expense lines, largest first, and the largest favourable variance among those lines. Income tax and totals are not lines.
4. Give a cause only when the "Known context from FP&A" line states it. For every other line write "cause to be confirmed by FP&A" and add that line's name to unconfirmedCauses.
5. Do not forecast. Do not recommend actions. Do not name any person. At most 180 words of plain English, no table.
6. closeId is the Close ID from the close pack, copied exactly.

## Close pack
```

Put the cursor at the end, after `## Close pack`, press Enter, click **⚡**, find **Close pack** and click **Outputs**. A blue chip appears. Never type or paste `@{outputs('Close_pack')}` here: the rich-text box escapes it and the agent receives an empty pack while the run stays green.

| Slot in the Instructions | Insert with ⚡ |
|---|---|
| the line after `## Close pack` | Close pack → **Outputs** |

Set **Output** (the last field) to **Custom structured output** and paste:

```text
COPILOT STUDIO - JSON SCHEMA:
{
  "type": "object",
  "properties": {
    "closeId": { "type": "string", "description": "The Close ID from the close pack, copied exactly" },
    "headline": { "type": "string", "description": "One line for the board pack" },
    "commentary": { "type": "string", "description": "At most 180 words of plain English" },
    "unconfirmedCauses": { "type": "array", "items": { "type": "string" }, "description": "P&L lines whose cause is not established" }
  },
  "required": ["closeId", "headline", "commentary", "unconfirmedCauses"]
}
```

**Save**.

### 4. Return the draft to the portal before the gate
Select **+** under the agent > **Connectors** tab > search `Response` > **Response** (category *Request*). Set **Status code** `200`. Under **Advanced parameters** select **Show all**: add the header `Content-Type` = `application/json`, and paste this into **Body** in one go (the editor auto-closes a `{` you type by hand):

```text
COPILOT STUDIO - EXPRESSION:
@{body('Commentary_Agent')?['structuredOutput']}
```

The whole structured object goes back, so the portal can show the Close ID, headline, commentary and the unconfirmed causes. **Save**.

### 5. Add the CFO approval gate with blank defaults
Select **+** under Response > **Human review**. Rename it `CFO approval`. **Title**: `Board commentary approval`. **Assigned to**: type your full training address, wait for the directory lookup and **click the suggestion** so it becomes a person chip (in class you are the CFO). **Channel**: **Teams** (the Outlook channel creates the request and never delivers it). In **Message**, open code view (`</>`) and paste:

```text
COPILOT STUDIO - HUMAN REVIEW MESSAGE:
APPROVAL REQUIRED - board pack commentary

@{outputs('Close_pack')}

HEADLINE
@{body('Commentary_Agent')?['structuredOutput/headline']}

DRAFT COMMENTARY
@{body('Commentary_Agent')?['structuredOutput/commentary']}

Before you answer: "Reconciles to the ledger" must read true, every figure must match the close pack, and every cause stated must appear in the Known context line and be true.
Yes = post to the board pack channel. No = return to FP&A with your comments.
```

Select **Add an input > Yes/No**, name it `Outcome`, leave its default **blank**. Add **Text** named `Comments`, default blank. A pre-filled Outcome turns the gate into a rubber stamp. **Save**.

### 6. Branch on the CFO's answer
Select **+** under `CFO approval` > **If/Else**. Rename it `CFO approved?`. Condition: **⚡ CFO approval > Yes/No**, operator **Equals**, value `Yes` typed as text. The Yes/No input publishes the string `Yes`, not boolean `true`; compare with `true` and every run falls to Else. **Save**.

### 7. Post approved commentary to Teams; return rejected commentary by email
On the **True** branch select **+ > Connectors**, search `Microsoft Teams`, pick **Post message in a chat or channel**. **Post as** `Flow bot`, **Post in** `Channel`, **Team** `Tertiary Infotech - WSQ Courses` (from the dropdown), **Channel** `General`. In **Message** type `APPROVED FOR THE BOARD PACK - `, insert ⚡ **Commentary Agent > closeId**, a new line, ⚡ **headline**, a new line, ⚡ **commentary**, a new line, `CFO comments: ` and ⚡ **CFO approval > Text**.

On the **False** branch select **+ > Connectors**, search `Office 365 Outlook`, pick **Send an email (V2)**. In **To** type your own training address as plain text (a typed expression in **To** fails at run time with a trailing-newline error). **Subject**: `Returned for rework - ` then ⚡ **closeId**. **Body**: `CFO comments: `, ⚡ **CFO approval > Text**, a new line, ⚡ **commentary**. **Save**. Do not drag nodes to tidy the canvas: a moved node loses its configuration.

### 8. Publish and connect the Close Portal
Select **Publish**. The pill must read **Published** with no **Review** badge; open **⋯ > Version history** and confirm `LIVE` = `CURRENT DRAFT`. Click the trigger and copy the **HTTP POST URL** (it ends with `sig=…`). Double-click `website/index.html`, open **Lab configuration**, paste the URL and select **Save URL**.

![The Quillmere Close Portal with TC1 loaded: period, preparer, ledger control total and the H1 variance table](screenshots/02-close-portal-tc1-loaded.png)

*Figure 19.1 - The Close Portal with TC1 loaded. The page computes net profit from the table and shows whether it reconciles before you submit.*

### 9. Run TC1, check the draft, approve
In **Trainer demo data** choose **TC1**. The badge reads *Reconciles to the ledger: Yes*. Select **Submit for board commentary**. In 10 to 60 seconds the draft appears under **Draft commentary** with its Close ID. Open **Activity**: the run shows **Running**, with Response green and `CFO approval` waiting. In Teams open **Chat > Workflows** and find *Request information | Microsoft Copilot Studio* (allow a minute or two). Check the draft against `data/Quillmere-H1-Variance-Table.csv`:

- net profit **SGD 1,381,767.31** against budget **SGD 1,771,689.64**, variance **SGD -389,922.33**;
- the three largest adverse lines: Technology and Licences **-183,871.22**, Insurance Commissions **-140,729.60**, Marketing **-111,171.96**; the largest favourable: Investment Platform Fees **75,453.98**;
- Insurance Commissions reads "cause to be confirmed by FP&A".

Answer **Outcome = Yes**, a short comment, **Submit**. Within a few minutes the commentary appears in **Tertiary Infotech - WSQ Courses > General**, posted by the Flow bot.

### 10. Run TC2 and TC3, and reject both
Choose **TC2** (a keying error: the Marketing actual is short by SGD 70,000). The portal badge turns red; submit anyway, as a tired preparer would. The draft's headline must read **DO NOT PUBLISH - net profit does not reconcile to the ledger**, and the CFO card shows `Reconciles to the ledger: false`. Answer **No** with the comment `Ledger difference SGD 70,000.00 - fix Marketing`.

Choose **TC3**. It reconciles, but FP&A's context line now says *"Insurance Commissions fell because two Retail Planning advisers left in Q2."* The agent will repeat it: rule 4 allows any cause the context states. Check the data: Retail Planning grew from 26 to 27 advisers from April. Answer **No**: `Cause not supported by headcount data`. The rework emails arrive in your Outlook inbox.

### 11. Read the evidence, then capture the canvas
In **Activity** open the TC2 run, select `Close pack` and read **Run details > Outputs**: `Reconciles to the ledger: false` was computed before the model ran. Select `CFO approval`: its outputs show `Outcome` as the text `No`, your comment and `responderObjectId`. Note each run's duration; Lab 21 meters these runs. Take one screenshot of the whole canvas showing the trigger, `Close pack`, `Commentary Agent`, Response, `CFO approval` (Channel Teams) and both If/Else branches. Save it as `Lab19-Workflow.png` in `Quillmere-Copilot-Finance/Lab-19/`.

## Check your work
- `Lab 19 - Month-End Commentary` is **Published**: eight nodes, trigger type **When a HTTP request is received**, **Anyone**, Relative path blank.
- Response sits **before** `CFO approval`; `Outcome` and `Comments` have blank defaults; the condition reads **Outcome Equals Yes**.
- TC1: the Teams post quotes **SGD 1,381,767.31**, **SGD 1,771,689.64** and **SGD -389,922.33** exactly and marks Insurance Commissions "cause to be confirmed".
- TC2: headline **DO NOT PUBLISH**, `Reconciles to the ledger: false` in `Close pack` outputs; rejected.
- TC3: rejected with a reason that cites the headcount data (Retail Planning 26 → 27).

## If something goes wrong
| What you see | What to do |
|---|---|
| Portal says *HTTP 400* with `TriggerInputSchemaMismatch` | An amount arrived as text: use the supplied `script.js`, which casts numbers before posting |
| Publish fails on `inputs.relativePath` | Clear **Relative path** on the trigger and publish again |
| Draft says no close pack was supplied, or is generic | The ⚡ chip was typed or pasted: delete it and re-insert **Close pack > Outputs** with ⚡ |
| `Close pack` shows an error on `formatNumber` | Replace that line's expression with the plain token (for example `@{triggerBody()?['netProfitActual']}`) and note it in your evidence |
| Portal shows the draft but nothing reaches Teams | The run is parked at `CFO approval` until you answer: open **Chat > Workflows** in Teams, not the Approvals app |
| `Required field 'assignedTo' is missing or empty` | Retype your address in **Assigned to** and click the resolved suggestion; Save; Publish |
| Every answer lands in the email branch | The condition compares with `true` or holds a stale token: re-pick **Yes/No** with ⚡ and type `Yes` |
| *You need credits to continue … EnforcementUsageCredits* | The environment has no Copilot Credits; the trainer tops up the pay-as-you-go plan. Nothing is wrong with your canvas |
| `Failed to fetch` in the portal | Not CORS on this gateway: check the URL ends with `sig=…` and the workflow is **Published** |

## Stretch
Add a second If/Else straight after `Close pack` that ends the run with a Response *"Close pack does not reconcile - not sent to the CFO"* when the reconciliation is false. Then argue: is a workflow that refuses to ask the CFO safer than one that asks and expects a No?

## Reflect
The agent obeyed the context line in TC3 and wrote a false cause fluently. Which control would have caught it without the CFO: a better prompt, a check against `quillmere-drivers.csv` in the workflow, or a rule that context lines need a named source?
