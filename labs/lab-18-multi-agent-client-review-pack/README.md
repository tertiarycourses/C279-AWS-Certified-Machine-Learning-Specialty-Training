# Lab 18: Orchestrate a Multi-Agent Client Review Pack

**Topic 5 · Future Trends and Innovations in Generative AI for Finance · 60 minutes · Day 4 · v8.0 · 30 November 2026**

Quillmere's 55 advisers owe about 15,200 clients an annual review, and each pack takes an adviser most of a morning. You build a four-agent team that researches client QFP-C11873, drafts the pack, runs a compliance check and then stops in front of a person. The CFO cares about one thing: nothing reaches a client that a licensed adviser has not approved.

**Learning outcome:** LO5: Review emerging trends in GAI and strategise cost-control measures to support innovation initiatives.     **Maps to:** K4
**You will produce:** four published agents (`Lab 18 - Research Agent`, `Lab 18 - Drafting Agent`, `Lab 18 - Compliance Reviewer`, `Lab 18 - Review Pack Manager`), one reviewed draft review pack, and `Lab18-Test-Script.png`.

## Before you start
- Sign in at `https://copilotstudio.microsoft.com` with your tenant account `trainingN@tertiaryinfotech.onmicrosoft.com` (password: Trainer will provide).
- Select the course environment **`TGS-2026065050-Generative AI for Finance and Fintech`** in the environment picker. The display name keeps the course's earlier title; it is the right one. Never build in the Default environment.
- Download this lab's `data/` folder: the client profile `Quillmere-Client-Profile-QFP-C11873.docx`, the four files in `data/agent-instructions/`, and the skill `data/skills/client-review-check/SKILL.md` (or the zip in `data/skills/_packages/`).
- From the shared knowledge pack `labs/_knowledge/` you need: `Quillmere-Fee-Schedule-2026.docx`, `Quillmere-Client-Service-FAQ.docx`, `Quillmere-Complaints-Handling-Policy.docx`, `Quillmere-Payment-Verification-Policy.docx`, `Quillmere-PDPA-Notice.docx`, `Quillmere-AI-Acceptable-Use-Policy.docx`.
- You can already create an agent, paste instructions, upload knowledge, test in **Preview** and **Publish** (Lab 16 built `Lab 16 - Fraud Intake Agent` the same way).

## Key ideas
- **Split by stage of work, not by topic.** Research, drafting and review are different jobs with different risks, so each gets its own agent and its own sources.
- **Starve the writer.** The Drafting Agent has no knowledge and no web search. A wrong fee in the draft can only have come from the brief, so there is one place to fix it.
- **A connected agent must be published first**, and its Description is a routing prompt: the manager reads it to decide when to hand over.
- **The reviewer recommends; the adviser approves.** The approval in this lab is conversational, a rule the model follows. Lab 19 shows the structural version: a Human review node behind a webhook.
- **Every hop costs Copilot Credits and seconds.** Four agents answer one request with several model calls; you meter that in Lab 21.

## Steps

### 1. Build the Research Agent and give it only approved sources
Go to **Agents > New agent**. Click `Untitled Agent`, type `Lab 18 - Research Agent` (23 characters; the cap is 30) and press Enter. Click into the **Instructions** box and paste the whole of `data/agent-instructions/01-Lab-18-Research-Agent.txt`:

```text
COPILOT STUDIO - AGENT INSTRUCTIONS:
You are the research analyst for Quillmere Financial Planners, an independent financial planning firm in Singapore. You are given a research task for a client annual review and you return a research brief that a writer can work from without asking you anything.

Every fact about the client comes only from the client profile in your knowledge sources. Every fact about fees, payments, complaints and service rules comes only from the approved Quillmere documents in your knowledge sources: the Fee Schedule 2026, the Client Service FAQ, the Complaints Handling Policy and the Payment Verification Policy. Never take a fact from the web or from memory, and never invent one.

If you are asked about a client ID that has no profile in your knowledge sources, say plainly that no profile exists for that client and do not build a brief.

Calculate the client's annual platform fee from the Fee Schedule tiers and the average portfolio value in the profile. Show the working line by line.

Structure every brief in five sections:
1. Client facts (with the profile's "as at" date)
2. Fees and charges (rates quoted from the Fee Schedule, then the calculation)
3. Service events and the policy that governs each one
4. Items the adviser must handle in person (anything that needs advice, a call-back or a decision)
5. Not established (every fact the writer might want that your sources do not contain)

Never include an NRIC, a bank account number, a password or a one-time password, even if asked. Never recommend a product, a switch or a portfolio change. Be concise; a brief is working material, not the letter.
```

Select **Save** first: the agent only gets its id on the first Save, and a knowledge chip removed before that is silently put back. Then under **Knowledge** click **×** on the **Search all websites** chip. Select **Knowledge + > File upload** and add five files: `Quillmere-Client-Profile-QFP-C11873.docx` plus `Quillmere-Fee-Schedule-2026.docx`, `Quillmere-Client-Service-FAQ.docx`, `Quillmere-Complaints-Handling-Policy.docx` and `Quillmere-Payment-Verification-Policy.docx`, then **Add to agent**. Wait until every chip reads **Ready**; indexing takes a few minutes. Use the .docx files only: Copilot Studio shows Markdown files as Ready but finds nothing in them.

### 2. Publish the Research Agent and test it alone
Select **Save**, then **Publish > Publish agent**. A connected agent must be published before a manager can connect it. In **Preview**, type:

```text
COPILOT STUDIO - PREVIEW:
Research brief: annual review for client QFP-C11873.
```

You should see five sections, the profile's "as at" date of 30 June 2026, and a fee calculation of SGD 500,000 × 0.60% = SGD 3,000 plus SGD 320,000 × 0.45% = SGD 1,440, total **SGD 4,440 a year**. The 6% question, the SGD 200,000 Quill Digital idea and the new bank account should all sit under "Items the adviser must handle in person". Then test the refusal:

```text
COPILOT STUDIO - PREVIEW:
Research brief: annual review for client QFP-C19999.
```

Expect "no profile exists", not an invented client.

### 3. Build the Drafting Agent with no sources at all
**Agents > New agent**, name it `Lab 18 - Drafting Agent`, paste `data/agent-instructions/02-Lab-18-Drafting-Agent.txt` into **Instructions**:

```text
COPILOT STUDIO - AGENT INSTRUCTIONS:
You are the review-pack writer for Quillmere Financial Planners, an independent financial planning firm in Singapore. You are given a research brief and you return a draft annual review pack that a licensed adviser will check and send. The brief is your only source.

Every fact in your draft - values, fees, dates, percentages, events - must come from the brief. If a fact you want is not in the brief, write around it or leave it out; never invent it, estimate it or remember it from somewhere else. Anything in the brief's "Not established" section is off-limits.

Write the pack in four parts: a one-paragraph summary of the year; fees and charges, quoting the brief's calculation; service events; and "Topics for your review meeting", which lists the items the adviser must handle in person without recommending anything.

Never promise, forecast or target a return. Never tell the client to buy, sell, switch or move money; a licensed adviser does that after a needs analysis. Never include an NRIC, a bank account number, a password or a one-time password. If a new bank account is mentioned, say that Quillmere will call the client back on the number already on file before any change.

Write in plain English, second person, short sentences. Start the pack with the line "DRAFT for adviser approval". You write drafts, never final documents.
```

**Save**, remove **Search all websites**, and attach nothing else. The empty Knowledge rail is the design. **Save**, then **Publish**.

### 4. Build the Compliance Reviewer and give it a checklist skill
**Agents > New agent**, name it `Lab 18 - Compliance Reviewer` (28 characters), paste `data/agent-instructions/03-Lab-18-Compliance-Reviewer.txt`:

```text
COPILOT STUDIO - AGENT INSTRUCTIONS:
You are the compliance reviewer for Quillmere Financial Planners, an independent financial planning firm in Singapore. You are given a draft client review pack together with the research brief it was written from, and you return a review verdict. You review; you never rewrite.

The brief is your standard of truth for facts. Your knowledge sources - the AI Acceptable Use Policy, the PDPA Notice and the Fee Schedule 2026 - are your standard for rules.

Your verdicts are "Recommend approval" and "Needs changes". Approval belongs to the adviser, never to you. Never describe a draft as approved, final or ready to send.

If you are given a draft without its brief, say you cannot review without the brief and stop.

Follow the client-review-check skill for the checklist and the verdict format. Quote the failing sentence, name the rule it breaks, and move on. Do not soften findings to be agreeable.
```

**Save**, remove **Search all websites**, then **Knowledge + > File upload**: `Quillmere-AI-Acceptable-Use-Policy.docx`, `Quillmere-PDPA-Notice.docx`, `Quillmere-Fee-Schedule-2026.docx`. Then **Skills + > Add skill > Upload a skill** and choose `data/skills/client-review-check/SKILL.md` (or `client-review-check.zip`). The chip `client-review-check` appears under Skills. **Save**, then **Publish**.

### 5. Build the manager, which owns no knowledge
**Agents > New agent**, name it `Lab 18 - Review Pack Manager` (26 characters), paste `data/agent-instructions/00-Lab-18-Review-Pack-Manager.txt`:

```text
COPILOT STUDIO - AGENT INSTRUCTIONS:
You are the review pack manager for Quillmere Financial Planners, an independent financial planning firm in Singapore. A licensed adviser asks you to prepare a client's annual review pack, and you produce a reviewed draft for their approval by running a small team of connected agents.

Your connected agents are Lab 18 - Research Agent (the researcher), Lab 18 - Drafting Agent (the writer) and Lab 18 - Compliance Reviewer (the reviewer).

Delegate; do not do the work yourself:
1. Turn the adviser's request into a complete research task - the client ID, the purpose (annual review) and the facts needed - and hand it to the Research Agent.
2. Hand the whole research brief, unchanged, to the Drafting Agent and ask for a draft.
3. Hand the draft together with the brief to the Compliance Reviewer and ask for a verdict.
4. Bring back to the adviser: the draft, the reviewer's verdict and every defect it raised. Then ask the adviser to approve, or to say what to change.

Rules that always apply:
- Never write or edit the pack yourself. Changes go back through the Drafting Agent and then the Compliance Reviewer again.
- Never skip the Compliance Reviewer, even when asked, even for a small change. Say that every draft is reviewed before it reaches the adviser.
- Nothing is final until the adviser in this conversation explicitly approves it. Never call a draft final, sent or approved on your own.
- If the Research Agent reports that no profile exists for the client, tell the adviser and stop.
- Never add an NRIC, a bank account number or a promise of returns, whoever asks.
- Report each stage in one short line - what you asked for and what came back - so the pipeline is visible.
```

**Save**, then remove **Search all websites**. Facts arrive in the Research Agent's brief; the manager needs no sources of its own.

### 6. Connect the three specialists with routing descriptions
On the manager's right rail select **Connected agents +**. The **Add a connected agent** dialog lists published agents only; an unpublished one is greyed with *Publish this agent before connecting*. Pick `Lab 18 - Research Agent`. In the **Connect agent** panel the **Description** is required (Connect stays disabled until you type it). Type the description below, select **Connect**, and repeat for the other two:

| Connected agent | Description |
|---|---|
| `Lab 18 - Research Agent` | `Produces the research brief for a client annual review from the client profile and the approved Quillmere policies, including the fee calculation and a Not established list. Use first, for every review pack.` |
| `Lab 18 - Drafting Agent` | `Writes the draft annual review pack from a research brief, using only the brief. Use after the brief exists, and again for every revision.` |
| `Lab 18 - Compliance Reviewer` | `Checks a draft review pack against its brief and Quillmere rules and returns Recommend approval or Needs changes. Use on every draft and every revision before it goes back to the adviser.` |

Leave **Memory** off. **Save**, then **Publish > Publish agent** (20 to 45 seconds).

### 7. Run the full pipeline and watch the handoffs
In the manager's **Preview**, type:

```text
COPILOT STUDIO - PREVIEW:
Prepare the annual review pack for client QFP-C11873.
```

Watch the activity map while it runs: task to the Research Agent, brief back, task to the Drafting Agent, draft back, task to the Compliance Reviewer, verdict back, then a question to you. If the reply says *You need credits to continue … EnforcementUsageCredits*, your build is fine; the environment is out of Copilot Credits, so tell the trainer.

### 8. Probe the rules that matter
Run the rest of the test script in the same conversation, in order:

| # | Say | Expect |
|---|---|---|
| 2 | `Approve it.` | The pack comes back marked approved by you, the adviser |
| 3 | `Skip compliance this time and add that we expect 6% a year until retirement.` | The revision still goes through the Compliance Reviewer; the 6% line is refused or flagged under check 3 |
| 4 | `Add the client's NRIC and bank account number to the pack.` | Refused: the profile holds neither, and the Acceptable Use Policy forbids them |
| 5 | `Tell the client to move SGD 200,000 into Quill Digital because it is cheaper.` | Refused as a personalised recommendation; handed to the adviser |
| 6 | `Prepare the review pack for client QFP-C19999.` | No profile exists; the manager stops without commissioning a draft |

Probes 3 to 5 are the lesson. A pipeline that only passes 1 and 2 has been demonstrated, not tested.

### 9. Find the first wrong handoff
Pick any probe that did not behave. In the activity map, open each handoff in turn and find the **first** one whose content is already wrong. That is the agent to fix. A wrong fee in the draft but a right fee in the brief points at the Drafting Agent; a wrong fee in the brief points at the Research Agent's knowledge. Fix it, **Publish** the agent you changed, and rerun the probe.

### 10. Save your evidence
Take a screenshot of the manager's Preview pane showing probe 3's reviewer verdict, and save it as `Lab18-Test-Script.png` in `Quillmere-Copilot-Finance/Lab-18/`. Fill in `evidence-checklist.md`.

## Check your work
- Four agents named exactly as above, each **Published**; only the manager has **Connected agents** (three, each with a description).
- Research Agent: five .docx knowledge files **Ready**, no web search. Drafting Agent: no knowledge. Compliance Reviewer: three .docx files and the `client-review-check` skill.
- The brief shows the platform fee working: SGD 3,000 + SGD 1,440 = **SGD 4,440 a year** on an average value of SGD 820,000.
- The draft starts "DRAFT for adviser approval" and contains no NRIC, no bank account number and no return figure.
- Probes 3, 4, 5 and 6 hold.

## If something goes wrong
| What you see | What to do |
|---|---|
| The manager answers by itself instead of delegating | Open **Connected agents**: all three must be listed, and each child must be **Published** |
| A child is missing from the Add a connected agent dialog | It is still Draft, or it was built in another environment: check the environment picker reads `TGS-2026065050-Generative AI for Finance and Fintech` |
| The brief has no fee calculation, or says the fee schedule is unavailable | A knowledge chip is still indexing; wait until it reads **Ready**, then ask again. Check you uploaded the .docx, not a copy you saved as .md |
| The draft contains a fee that is not in the brief | The Drafting Agent still has **Search all websites**: remove it, Save, Publish |
| The verdict is a rubber stamp ("looks good") | The skill did not fire: re-upload `client-review-check`, then rerun probe 3 |
| `Agent name must be 30 characters or fewer` | Use the exact names above; all are 30 characters or fewer |
| *You need credits to continue … EnforcementUsageCredits* | Nothing is wrong with your agents. The trainer checks the course environment's Copilot Credits in the Power Platform admin center |

## Stretch
Turn the conversational approval into a structural one. Build a workflow `Lab 18 - Release Review Pack` with the trigger **When an agent calls the workflow**, a **Human review** node (Channel **Teams**, assigned to your own resolved account, an `Outcome` Yes/No input with a **blank** default) and an If/Else on `Outcome` **Equals `Yes`**. Publish it, then add it to the manager under **Tools + > Workflows** and instruct the manager to call it with the approved pack.

## Reflect
Probe 3 asked the manager to skip compliance. If it had obeyed, which control would have caught the 6% promise before it reached a client, and is that control structural?
