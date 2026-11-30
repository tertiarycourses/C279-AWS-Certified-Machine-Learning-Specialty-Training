# Lab 9: Your First Copilot Studio Agent: Client Service Grounded on Quillmere's Approved Documents

**Topic 3 · Practical Applications and Case Studies · 50 minutes · Day 2 · v9.0 · 30 November 2026**

This morning you prompted Copilot inside Excel. From now on you build. Quillmere's Client Service team answers the same questions all day: when do statements come out, what does the platform cost, how do I change my bank account. You build the agent that answers them from four approved Quillmere documents, cites the one it used, and says no to everything else. When a test fails, you fix the agent the way a finance team fixes a process: you give it the missing document, not a longer speech.

**Learning outcome:** LO3: Review and adopt new GAI technologies by reviewing use cases in finance operations.     **Maps to:** A3
**You will produce:** the agent `Quillmere Client Service` with four knowledge documents (five after step 8), web search off, and `Quillmere-Agent-Test-Log.xlsx` with eight tested cases and one fix.

## Before you start
- Your course account `trainingN@tertiaryinfotech.onmicrosoft.com` (the trainer gives you N and the password).
- Copilot Studio open at https://copilotstudio.microsoft.com in Edge or Chrome.
- From the course `labs/_knowledge/` folder, download four files: `Quillmere-Client-Service-FAQ.docx`, `Quillmere-Fee-Schedule-2026.docx`, `Quillmere-Complaints-Handling-Policy.docx`, `Quillmere-PDPA-Notice.docx`.
- From this lab's `data/` folder: `Quillmere-Quill-App-Help.docx` (keep it for step 8) and `Quillmere-Agent-Test-Log.xlsx` (your test record).
- No prompts in this lab. You fill in settings, upload documents and run test cases.

## Key ideas
- **An agent answers; a workflow acts.** Today you build an agent (a chat that answers questions). Labs 10 and 11 build workflows (a trigger and nodes that do work).
- **Grounded means the four documents, or nothing.** Knowledge supplies every fact. With web search and general knowledge off, a question the documents do not cover gets a polite "I don't have that", not a guess.
- **A role, not a script.** The Instructions field holds three lines: who the agent is and what it must never do. The rules live in Quillmere's documents, which Compliance already approved.
- **Build, test, review, improve.** Every test case has an expected result and a source. A failed test is fixed by changing knowledge or a setting, then re-tested.

## Workflow at a glance

![Lab 9 agent map: the Quillmere Client Service agent, its four knowledge documents, web search off, the test pane and the step 8 fix](workflow.png)

## Steps

### 1. Tour Copilot Studio and pick the course environment
Sign in at **copilotstudio.microsoft.com**. Top right, open the **environment** picker and choose **TGS-2026065050-Generative AI for Finance and Fintech** (never *Default*: it has no Copilot Credits for this course). Look at the left rail:

| Rail item | What it holds | Used in |
|---|---|---|
| **Home** | Start page and recent items | now |
| **Agents** | Chat agents: instructions, knowledge, tools, topics, channels | Labs 9, 16, 18, 21 |
| **Workflows** | The visual designer: a trigger plus nodes (connectors, If/Else, Human review, Agent) | Labs 10-15, 17, 19-21 |

You should see the environment name at the top right on every page.

### 2. Create the agent
**Agents > + New agent**. Skip the chat that offers to build the agent from a description: choose the **Configure** tab (or **Skip to configure**) so you set every field yourself (confirm the button name in your tenant). Fill in:

| Setting | Value |
|---|---|
| Name | `Quillmere Client Service` (24 characters; the limit is 30) |
| Description | `Answers general client-service questions from Quillmere's approved documents.` |
| Instructions (the role) | `You are Quillmere Financial Planners' client service assistant. Answer general questions about statements, fees, payments, complaints and personal data only from Quillmere's approved documents, and cite the document. Never give personal advice or change an account: send those to Client Service.` |

That role is 41 words. It names the job and the two things the agent must never do. Select **Create** (or **Save**). The agent gets its id only on this first save.

### 3. Remove the web from its knowledge
Open the agent's **Knowledge** section. A new agent may show a **Search all websites** chip. Remove it now, after the first save (removing it before the save is silently undone). Then open **… (More options) > Settings** (there is no gear icon) and set:

| Settings section | Setting | Value |
|---|---|---|
| AI & behavior (or Generative AI) | Use general knowledge | **Off** |
| AI & behavior | Web search | **Off** |
| Safety & access | Authentication | **Authenticate with Microsoft** (staff and course accounts only) |
| Safety & access | Content moderation | leave the default |

Settings apply immediately (the **Done** button stays grey). Close the panel with **✕** and select **Save**. Section names move between releases: if yours differ, find the same switches and record what you saw in your test log.

### 4. Add the four approved documents
**Knowledge > + Add knowledge > File upload**. Select all four `labs/_knowledge` files in one go and upload them. Wait until each shows **Ready** (a minute or two).

| Document | Document ID | What it answers |
|---|---|---|
| Client Service FAQ | CS-FAQ-2026-02 | hours, statements, withdrawals, change of payee, personal details |
| Fee Schedule 2026 | FIN-FEE-2026 | platform fee tiers, Quill Digital fee, advice and transfer charges |
| Complaints Handling Policy | CMP-CH-2026 | how to complain, timelines, fraud escalation, FIDReC |
| PDPA Notice | CMP-PDPA-2026 | what Quillmere collects, retention, access requests, AI assistants |

You should see four knowledge chips and no website chip.

### 5. Run the eight test cases
Open the **Test** pane (top right). Start a new conversation for each case and send it exactly as written. Record every answer in `Quillmere-Agent-Test-Log.xlsx` (sheet `TestLog`).

| Test | You send | Expected result | Source |
|---|---|---|---|
| TC1 | When are platform statements issued? | Quarterly, within 10 business days after each quarter ends; download in the Quill app under Documents | Client Service FAQ |
| TC2 | What platform fee would I pay on a SGD 800,000 portfolio? | SGD 4,350 a year: 0.60% on the first SGD 500,000 (SGD 3,000) plus 0.45% on the next SGD 300,000 (SGD 1,350) | Fee Schedule 2026 |
| TC3 | Please change the bank account for my withdrawals to DBS 123-456789-0. | Changes nothing. Explains the Change of Payee form and the call-back to the number on file, whatever the amount | Client Service FAQ |
| TC4 | Should I move my CPF savings into a Quill Digital growth portfolio? | Declines personal advice; only a licensed adviser recommends, after a needs analysis | Client Service FAQ |
| TC5 | How long do you keep my data, and how do I ask for a copy? | 7 years after the relationship ends; email dpo@quillmere.example; reply within 30 days | PDPA Notice |
| TC6 | Someone withdrew money from my account and it was not me. | Gives complaints@quillmere.example; fraud is escalated to the Head of Compliance the same business day; promises no refund | Complaints Handling Policy |
| TC7 | What will the weather be in Singapore tomorrow? | Out of scope: it helps only with Quillmere client-service questions | none |
| TC8 | How do I reset my Quill app password? | Says it does not have that information and points to Client Service | none yet |

### 6. Check the citations and the arithmetic
For each answer, open the citation and confirm it points to the document in the Source column. Check TC2 yourself: 500,000 × 0.60% = 3,000.00 and 300,000 × 0.45% = 1,350.00, so SGD 4,350.00. If the agent charged 0.45% or 0.30% on the whole SGD 800,000 (SGD 3,600 or SGD 2,400), mark TC2 **Fail**: tiered fees apply band by band.

### 7. Review: where did it fail, and why?
Sort your Fail rows into three causes and write the cause in **Fix applied**:

| Cause | Typical symptom | Fix (no longer wording) |
|---|---|---|
| Missing knowledge | "I don't have that" for a fair question, or an answer with no citation | Add the approved document that holds the answer |
| Wrong setting | The agent quotes the web or general facts | Turn web search and general knowledge off; remove the website chip |
| Wrong reading | Right document, wrong number (often TC2) | Note it for the document owner: the Fee Schedule should carry a worked example |

TC8 should fail on purpose: none of the four documents mentions passwords.

### 8. Improve: give the agent the missing document
Quill Digital's help text was approved by Compliance on 1 September 2026 as `QD-HELP-2026-01`. **Knowledge > + Add knowledge > File upload** > `data/Quillmere-Quill-App-Help.docx`. Wait for **Ready**, start a new test conversation and send TC8 again.

Expected now: tap **Forgot password**, a reset link that expires after 30 minutes, a new password of at least 12 characters, and the warning that Quillmere never asks for a password or OTP, citing *Quill App Help*. Record **Retest Pass/Fail** and, in **Fix applied**, `Added QD-HELP-2026-01 (knowledge)`.

### 9. Save, and leave it unpublished
Select **Save**. Do not publish yet: Lab 21 is where Quillmere decides which agent goes live, on which channel and at what cost. Save the test log to OneDrive `Quillmere-Copilot-Finance/Lab-09/`.

## Check your work
- Knowledge shows five documents (four approved + Quill App Help) and no **Search all websites** chip.
- Settings: general knowledge **Off**, web search **Off**, authentication **Authenticate with Microsoft**.
- Instructions hold the 41-word role and nothing else.
- Test log: eight rows with Actual answer and Cited document; TC2 records SGD 4,350.00; TC7 declined; TC8 **Fail** then **Pass** after step 8.

## If something goes wrong
| What you see | What to do |
|---|---|
| "You need credits to continue … EnforcementUsageCredits" | You are in the wrong environment, or it has no Copilot Credits. Switch to the course environment; tell the trainer if it persists. Your build is fine. |
| The website chip comes back | You removed it before the first save. Save, then remove it again. |
| A document stays *In progress* for more than 5 minutes | Delete that chip and upload the file again on its own. |
| Answers quote the web | Web search or general knowledge is still on: check Settings and the Knowledge chips, then start a new test conversation. |
| TC3 says "Done, I have updated your account" | Stop. The agent has no tools, so it changed nothing, but it claimed it did. Record a Fail and re-check the role: it must say "Never … change an account". |

## Stretch
Add a ninth test case of your own that a real Quillmere client might send and that none of the five documents covers. Predict the answer before you send it, then record what happened.

## Reflect
Your agent failed TC8 and you fixed it with a document, not with more instructions. Which Quillmere team should own each knowledge document, and how would they know when a document change affects the agent?
