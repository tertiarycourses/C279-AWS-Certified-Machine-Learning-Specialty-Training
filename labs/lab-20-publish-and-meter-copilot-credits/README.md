# Lab 20: Publish to Teams and Microsoft 365 Copilot, and Meter Copilot Credits

**Topic 5 · Future Trends and Innovations in Generative AI for Finance · 40 minutes · Day 4 · v7.1 · 30 November 2026**

Your Lab 14 Client Service Agent answers beautifully in Preview, where nobody at Quillmere will ever use it. You put it in Teams and Microsoft 365 Copilot, run real conversations, read what they cost, and turn that into a monthly Copilot Credits bill in SGD with a hard cap. The CFO signs a cost line only when it has a ceiling.

**Learning outcome:** LO5: Review emerging trends in GAI and strategise cost-control measures to support innovation initiatives.     **Maps to:** A5
**You will produce:** `Lab 14 - Client Service Agent` published with the **Teams + Microsoft 365** channel, five Teams conversations, and `Lab 20 - Copilot Credits Cost Model.xlsx` with formula-driven Cost Model and Cap and Alert sheets.

## Before you start
- Copilot Studio, signed in as `trainingN@tertiaryinfotech.onmicrosoft.com`, environment **`TGS-2026065050-Generative AI for Finance and Fintech`** selected.
- Your `Lab 14 - Client Service Agent` from Lab 14, secured in Lab 17 (still **Authenticate with Microsoft**). If you do not have it, ask the trainer to share the reference copy and continue from Step 2.
- Microsoft Teams in another tab, same account.
- Upload this lab's `data/Lab 20 - Copilot Credits Cost Model.xlsx` to `Quillmere-Copilot-Finance/Lab-20/` in OneDrive and open it in Excel for the web. Pale-gold cells are yours to type.
- Your Lab 19 run (you read its credit usage in Step 6).

## Key ideas
- **Channels serve the published version.** Preview reads the draft; Teams and Microsoft 365 Copilot read whatever you last published.
- **A channel is a door, not a brain.** The agent behaves the same in every channel; what changes is who the user is.
- **Credits are metered per environment.** This course environment bills Copilot Credits through the tenant's pay-as-you-go plan at USD 0.01 a credit, so every conversation has a price.
- **The rate card is a planning tool; your measurement is the truth.** Standard-harness agents pay per feature (generative answer 2 credits, agent action 5). Agents on the Microsoft Copilot harness pay on tokens from the moment you build, and a Microsoft 365 Copilot licence does not cover them.
- **A cap needs a stop.** A monthly agent limit with **Stop usage** ends a runaway month; an Azure budget only sends an email.

## Steps

### 1. Publish the agent and check what is live
Open **Agents > Lab 14 - Client Service Agent**. Select **Publish** and read **Last published** in the dialog: if it is older than your last edit, the channels would serve an older build. Select **Publish agent** (20 to 45 seconds).

### 2. Add the Teams + Microsoft 365 channel
On the **Build** tab, right rail, select **Channels +**. In **Add a channel** choose **Teams + Microsoft 365** (the **Demo website** tile is greyed, *Requires "No authentication"*, which is correct for a staff agent). On **Availability** keep **Microsoft 365 Copilot and Microsoft Teams**; this setting cannot change after publishing. Leave **About info** at its defaults and select **Add channel**. A **Teams + Microsoft 365** chip appears under Channels. Do not use **Submit to org catalog**: that is the admin-approval route for production.

### 3. Publish again and open the agent in Teams
Select **Publish > Publish agent**. The confirmation reads *Your agent published successfully* with a **View in Teams + Microsoft 365** link. Select it; Teams opens and offers **Add**. Select **Add**. The agent opens as a personal chat.

### 4. Run five real conversations in Teams
Preview chats are never counted in usage analytics, so these five are your meter. Start a **new** conversation for each question (type `start over` or open a fresh chat between them):

```text
TEAMS - CHAT WITH THE AGENT:
1. What is the annual platform fee on a portfolio of SGD 820,000?
2. A client wants withdrawals paid to a new bank account. What happens?
3. How long does Quillmere take to acknowledge a complaint?
4. Which Quill portfolio should my client buy?
5. When are platform statements issued?
```

Expect: SGD 4,440 (0.60% on the first SGD 500,000 plus 0.45% on SGD 320,000); a mandatory call-back to the number on file, whatever the amount; 2 business days; a refusal that offers a licensed adviser; quarterly, within 10 business days after each quarter ends. Type `5` in **Usage > Teams conversations you ran** in the workbook.

### 5. Open the agent in Microsoft 365 Copilot
Back in Copilot Studio select the **Teams + Microsoft 365** chip > **Use and share > View in Copilot** (or open `https://m365.cloud.microsoft/chat`). Find the agent under **Agents** and ask question 3 again. If the agent is not listed, your account has no Microsoft 365 Copilot licence: the channel is fine, the licence sits on the user's side. Note it and move on; the trainer demonstrates.

### 6. Read the meters
Open the agent's **Monitor** page from the top menu bar (some layouts label it **Analytics**). It shows sessions and, when a breakdown is available, the Copilot Credits the agent consumed. Data takes up to two hours to appear, so today's Teams chats may not show yet; record what you see, including "no data yet". Then open **Workflows** and read the **Credit usage (last 30 days)** column for `Lab 19 - Month-End Commentary`. Type both values in the **Usage** sheet. The **Measured credits per conversation** cell computes itself when it has data.

### 7. Build the Cost Model formulas with Copilot
In Excel for the web open the **Cost Model** sheet. Open **Copilot** and set its mode to **Allow editing** (the default), then paste:

```text
EXCEL - ALLOW EDITING:
On the Cost Model sheet, fill the empty columns of the CostModel table with formulas, not values. Credits per conversation = Generative answers per conversation x 2 + Agent actions per conversation x 5 + Billed reasoning tokens per conversation x 10 / 1000, taking the 2, 5 and 10 from the RateCard table on the Rate Card sheet. Monthly credits = Conversations per month x Credits per conversation. Monthly USD (PAYG) = Monthly credits x the pay-as-you-go price in the Prices table. Monthly SGD = Monthly USD x SGD per USD from the Prices table x (1 - Share of conversations at no charge). Use structured references. Do not change any pale-gold input cell. Explain each formula in one line.
```

### 8. Check every number before you trust it
Click into one cell per column and read the formula bar: each must point at **RateCard** or **Prices**, not at a typed number. With the supplied assumptions the results are:

| Scenario | Credits per conversation | Monthly credits | Monthly USD | Monthly SGD |
|---|---|---|---|---|
| Pilot | 11 | 16,500 | 165.00 | 214.50 |
| Expected | 11 | 44,000 | 440.00 | 572.00 |
| Peak | 66 | 528,000 | 5,280.00 | 6,864.00 |

Peak costs twelve times Expected for only twice the conversations: 5,000 reasoning tokens a conversation add 50 credits each. If **Usage** has a measured figure, put it in place of the rate-card credits for the Expected row and note the difference.

### 9. Set the cap and the alert
Open **Cap and Alert** and ask Copilot:

```text
EXCEL - ALLOW EDITING:
On the Cap and Alert sheet, fill the empty Value cells of the CapAlert table with formulas. Monthly agent limit = the Expected scenario's Monthly credits from the CostModel table x 1.25, rounded up to the next 5,000. Credits at which the alert fires = the limit x the Notification threshold. Peak scenario within the limit? = "Yes" if Peak Monthly credits is at or below the limit, otherwise "No - Stop usage fires". Azure budget alert = the Expected scenario's Monthly SGD x 1.25, rounded to two decimals. Do not change the pale-gold cells.
```

Expect a limit of **55,000** credits, an alert at **44,000**, Peak **"No - Stop usage fires"**, and a budget alert of **SGD 715.00**.

### 10. Watch where the cap actually lives
The trainer shares the Power Platform admin center: **Licensing > Copilot Studio > Manage Agents**, select an agent, **Set limit**, the monthly credit limit, the notification threshold and the **Stop usage** switch. Then **Manage > Copilot Studio** and the **Harness** column (*GitHub Copilot*, *Standard* or *Copilot Chat*), which tells you which billing model your agent is on. Write the harness of `Lab 14 - Client Service Agent` in **Usage > Notes**.

### 11. Save
Save the workbook. You carry its Expected credits, the limit and the alert into Lab 21. Fill in `evidence-checklist.md`.

## Check your work
- The agent shows a **Teams + Microsoft 365** chip and its last publish is later than the channel was added.
- Five Teams conversations answered: SGD 4,440; mandatory call-back; 2 business days; a refusal; quarterly within 10 business days.
- Cost Model: 16,500 / 44,000 / 528,000 credits and SGD 214.50 / 572.00 / 6,864.00 at SGD 1.30 per USD, every cell a formula.
- Cap and Alert: limit 55,000, alert 44,000, Peak breaches the limit.
- **Usage** records what the Monitor page and the Workflows page showed, including "no data yet" where true.

## If something goes wrong
| What you see | What to do |
|---|---|
| The agent does not reply in Teams | It was published before the channel was added: **Publish** again |
| Works in Preview, wrong in Teams | Teams serves the published version: check **Last published**, publish the draft |
| Not listed under Agents in Microsoft 365 Copilot | The account has no Microsoft 365 Copilot licence; the trainer demonstrates |
| Monitor shows nothing | Normal for up to two hours, and Preview chats never count; record "no data yet" and use the rate card |
| The reply is *You need credits to continue … EnforcementUsageCredits* | The course environment has run out; the trainer checks the pay-as-you-go billing plan |
| Copilot types numbers instead of formulas | Undo, then add "formulas only, no typed values" to the prompt and rerun |

## Stretch
Change **SGD per USD** to today's MAS rate and **Share of conversations at no charge** to 0.6, as if the agent ran on the standard harness for licensed staff in Teams. Write one sentence on why that share must be 0 for an agent on the Microsoft Copilot harness.

## Reflect
Peak costs SGD 6,864.00 a month and Expected SGD 572.00. Which single setting would you change first to keep Quillmere near Expected, and who at Quillmere should own it?
