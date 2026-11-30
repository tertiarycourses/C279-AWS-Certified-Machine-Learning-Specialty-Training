# Tenant resources — TGS-2026065050 Microsoft Copilot for Finance

What you sign in to, and where you build. **Every file and figure in the labs is synthetic**:
Quillmere Financial Planners and all its people are fictitious.

---

## 1. Sign-in

| Purpose | Account | Password | Portal |
|---|---|---|---|
| Prompt labs in Copilot Chat, Word, Outlook and Excel (Labs 1–8) | the Microsoft 365 account with a Copilot licence that your trainer assigns | Trainer will provide | https://m365.cloud.microsoft/ |
| Copilot Studio only, built visually with no prompts (Labs 9–21, from Day 2 afternoon) | your tenant account `trainingN@tertiaryinfotech.onmicrosoft.com` | Trainer will provide | https://copilotstudio.microsoft.com/ |

Passwords are never printed in courseware, on the LMS or in this repository.

## 2. Your OneDrive working folder

Create `Quillmere-Copilot-Finance/` in your OneDrive with one subfolder per lab (`Lab-01` …
`Lab-21`) and a `Lab Data/` folder for the workbooks your Copilot Studio workflows write to
(Labs 10, 11, 12, 13, 14, 15, 16, 17, 19 and 21). From Lab 9 on you never type into those workbooks: a workflow
writes every row, and you open the file only to check the rows (and for the Lab 17 and Lab 21 Case Study screenshots).

## 3. Copilot Studio environment (Labs 9–21)

| Property | Value |
|---|---|
| Name | **TGS-2026065050-Generative AI for Finance and Fintech** (the live display name keeps the course's earlier title) |
| Type / region / currency | Sandbox / Asia / SGD |
| Dataverse | Enabled |
| Access | Open to the tenant's training accounts |
| Copilot Credits | Billed through the tenant's pay-as-you-go billing plan |

Select this environment in Copilot Studio's environment picker **before every build**. Never build
in the Default environment. If an agent replies that the environment is out of credits
(`EnforcementUsageCredits`), tell the trainer: the environment must stay a target of the billing plan
(**Power Platform admin centre → Licensing → Billing plans**).

## 4. Naming

| Kind | Rule | Examples |
|---|---|---|
| Workflow | `Lab N - <Short Title>` | `Lab 12 - Client Onboarding`, `Lab 13 - Payment Approval Gate`, `Lab 14 - Advice Chatbot` |
| Agent (30 characters or fewer) | `Lab N - <Name>` | `Lab 16 - Fraud Intake Agent`, `Lab 18 - Review Pack Manager` |
| Workbook | `Lab N - <Name>.xlsx` in `Quillmere-Copilot-Finance/Lab Data/` | `Lab 13 - Payment Request Log.xlsx` (tables `PaymentLog`, `CallbackQueue`) |
| SharePoint list / folder | `Lab N - Quillmere <Name>` on the course site | `Lab 14 - Quillmere Approved Knowledge` (Excel tables live in your own OneDrive) |

## 5. Shared lab inputs

- `_data/` — Quillmere's H1 FY2026 finance dataset (CSV) and `control-totals.json`.
- `_knowledge/` — the approved Quillmere documents the agents are grounded on (.docx), including
  `Quillmere-Advice-Process-and-Risk-Profiles.docx` (risk profiles 1 Conservative … 5 Aggressive).
- Each webhook lab's `website/` — open `index.html` by double-click (or `python3 -m http.server 8900`),
  paste your workflow's **HTTP POST URL** into **Lab configuration**, then run the **Trainer demo data** cases.
- **Control total:** every Quillmere figure reconciles to **net profit SGD 1,381,767.31** for H1 FY2026.

## 6. Behaviour worth knowing (verified on this tenant)

- **Copilot Studio does not index Markdown.** A `.md` knowledge file shows *Ready* and returns
  nothing. Upload the `.docx` files from `_knowledge/`.
- **Human review must use the Teams channel.** The Outlook channel creates the request but does
  not deliver it. Assign it to a resolved account and leave the input defaults **blank**, so that
  no response means no approval.
- **A Yes/No human-review input publishes the string `Yes`.** Compare `Equals Yes` in If/Else, not
  boolean true.
- **Only a workflow that starts with "When an agent calls the workflow" can be an agent's tool**,
  and only after it is published.
- **Indexing is not instant.** Allow a few minutes after uploading knowledge before you test.
- **Grounded agents refuse rather than guess.** If the knowledge is not indexed yet, the agent says
  it cannot find the answer. That is the control working.
- **Webhook (HTTP) trigger:** method `POST`, **Who can trigger: Anyone (no authentication)**, **Relative path
  blank** (a path breaks Publish). The URL appears after Save and answers only after **Publish**. Anyone with
  the URL can run the workflow and spend Copilot Credits: treat it as a password, and turn off or delete every
  webhook workflow after class.
- **Activity is the proof, not the website.** A `200` only shows the Response node ran; the log row, email or
  Human review after it can still fail. Open the run in **Activity**.

---

## 7. Trainer setup (once per tenant, before Day 2 afternoon)

Learners do not do this section. Each lab folder carries its own `TRAINER-SETUP.md`; this section collects them.
Most Copilot Studio labs log to an Excel table in the learner's own OneDrive, so they need no shared setup.

**Shared resources to create or check once:**

| Lab | Shared resource |
|---|---|
| 9–21 | Environment `TGS-2026065050-Generative AI for Finance and Fintech` selected, with Copilot Credits (pay-as-you-go plan) |
| 10–21 | The lab websites are live on GitHub Pages (`https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/<lab>/website/`) |
| 11 | Teams channel `Lab 11 - Fraud Alerts` in the team **Tertiary Infotech - WSQ Courses** (fallback: chat with Flow bot) |
| 13, 14, 15, 19 | Every training account can open Microsoft Teams (Human review cards arrive in Chat > Workflows) |
| 14 | SharePoint folder `Lab 14 - Quillmere Approved Knowledge` on the course site, Read for all training accounts |
| 17 | Optional demo folder `Lab 17 - Trainer Demo Knowledge` (RT-09) |
| 19 | Every training account is a **member** of the team **Tertiary Infotech - WSQ Courses**; channel `Lab 19 - Month-End Close` |
| 20 | Pinecone: each learner's free Starter key, or the trainer's shared index (key: Trainer will provide) |

### Lab 9 - trainer setup

Nothing shared to create. Each learner uploads the four approved documents from `labs/_knowledge/` and, in step 8,
`data/Quillmere-Quill-App-Help.docx` to their own agent.

Check before Day 2 afternoon:
- Every course account can open https://copilotstudio.microsoft.com and select the environment
  **TGS-2026065050-Generative AI for Finance and Fintech** (never Default).
- The environment has Copilot Credits (Power Platform admin center > Licensing > Copilot Studio > Manage Copilot
  Credits). Without them every Test-pane reply is "You need credits to continue … EnforcementUsageCredits".
- Demonstrate step 2 on the projector: learners must choose **Configure / Skip to configure**, not describe the agent
  in the chat. Agent names are capped at 30 characters.
- Expected answers for TC1-TC8 are in the README table. TC2 (tiered fee, SGD 4,350.00) is the one most often wrong:
  use it to show that grounding does not guarantee arithmetic.
- After class, learners may delete the agent. It is never published in this lab.

### Lab 10 - trainer setup

No shared setup. Each learner uploads `data/Quillmere-Client-Requests.xlsx` to their own OneDrive for Business folder
`Quillmere-Copilot-Finance/Lab Data/`; the table `ClientRequests` is already defined.

Check before Day 2 afternoon:
- GitHub Pages serves the live form:
  https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-10-client-form-submission-logged-to-excel/website/
  If it does not load, learners open `website/index.html` from the downloaded labs folder (it works from `file://`).
- Learners type their **own** course address in the email node's **To** field: the demo cases use fake
  `@example.com` addresses that never deliver.
- The environment has Copilot Credits (each run uses a few workflow-action credits).
- After class: ask learners to turn off or delete the workflow. An "Anyone" HTTP trigger URL is a credential.

### Lab 11 - trainer setup

Excel needs no setup: each learner uploads `data/Quillmere-Fraud-Screening.xlsx` to their own OneDrive for Business
folder `Quillmere-Copilot-Finance/Lab Data/` (table `FraudScreening`).

**Teams channel for the fraud alerts (once per tenant):** in the team **Tertiary Infotech - WSQ Courses**, create a
standard channel named `Lab 11 - Fraud Alerts`, and make sure every course account is a member of the team. Tell
learners the team and channel names for the `Alert the fraud desk` node. If a learner is not a member, they post to
**Chat with Flow bot** (recipient: their own account) instead; the run is still valid evidence.

Check before Day 2 afternoon:
- GitHub Pages serves the console:
  https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-11-synthetic-payments-fraud-screening-webhook/website/
  Fallback: `website/index.html` from the downloaded labs folder.
- Copilot Credits: a full month (240 runs of about 9 actions) is roughly 2,200 workflow actions per learner, about
  280 Copilot Credits at 13 credits per 100 actions (Microsoft Learn billing rates, Nov 2026). Budget for the class
  size, or have learners screen only the 11 UAT cases plus two batches of 20.
- Expected results: the 11 UAT cases in the README; the full run ends 240 screened, 6 FLAGGED
  (PR-26017, PR-26054, PR-26088, PR-26089, PR-26131, PR-26176), 234 CLEAR, 0 errors.
- After class: ask learners to turn off or delete the workflow.

### Lab 12 - trainer setup

**Nothing shared to create.** v9.0 logs to Excel in each learner's own OneDrive, so no SharePoint list and no
site membership are needed. Each learner uploads `data/Lab 12 - Quillmere Onboarding.xlsx` to OneDrive for Business
`Quillmere-Copilot-Finance/Lab Data/`. Its two tables are already defined: `Clients` (5 synthetic clients, the
register the duplicate check reads) and `OnboardingLog` (2 seeded rows, the audit trail the workflow writes).

Check before Day 3:
- The environment **TGS-2026065050-Generative AI for Finance and Fintech** is selected in Copilot Studio. Lab 12 has no Agent node, so it spends only workflow-action
  credits; Lab 13's Agent node costs more per run.
- The online application is live at `https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-12-webhook-client-onboarding-workflow/website/` (GitHub Pages). If Pages is
  down, learners open `website/index.html` by double-click or `python3 -m http.server 8900`.
- Decision letters go to **your** address: learners type it into the email node's To field. Tell them the address.
- After class: learners delete or turn off their workflow. An "Anyone" HTTP trigger URL is a credential.
- Tenant facts to confirm on your dry run (labelled in the README): the Variables nodes sit under the designer's
  built-in tools; the If/Else node lets you switch its rows between And and Or.

### Lab 13 - trainer setup

**Nothing shared to create.** Each learner uploads `data/Lab 13 - Payment Request Log.xlsx` to their own OneDrive
for Business folder `Quillmere-Copilot-Finance/Lab Data/` (tables `PaymentLog` and `CallbackQueue` are defined).

Check before Day 3:
- Every learner can open **Microsoft Teams** with the course account (the Human review card lands in Teams >
  Chat > **Workflows**). On this tenant the card can be slow; the run parked at *Running* is itself the evidence.
- The environment **TGS-2026065050-Generative AI for Finance and Fintech** has Copilot Credits (the Payment Checker Agent node uses them on every run).
- The adviser portal is live at `https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-13-capstone-payment-request-portal-and-approval-gate/website/` (GitHub Pages); fallback: open
  `website/index.html` locally.
- Role-play for sign-off: you are the CFO (Daniel Rahman); a neighbour plays the Finance Manager (Priya Nair).
- Trainer solution and marking notes: `assessment/trainer-solutions/lab-13/` (never give it to learners).
- Tenant facts to confirm on your dry run (labelled in the README): the Agent node's default text output token name;
  the Variables nodes in the designer's built-in tools; And/Or switching on an If/Else.

### Lab 14 trainer setup (once per tenant, before Day 3)

#### SharePoint knowledge folder (the only shared resource)

| Item | Value |
|---|---|
| Site | **Tertiary Infotech - WSQ Courses**, `https://tertiaryinfotech.sharepoint.com/sites/WSQCourses` |
| Library | **Documents** (`Shared Documents`) |
| Folder | `Lab 14 - Quillmere Approved Knowledge` (a folder of its own: the knowledge source indexes the whole folder) |
| Files | the five `.docx` in `labs/lab-14-…/data/knowledge/` (also in `labs/_knowledge/`): Advice Process and Risk Profiles, Fee Schedule 2026, Client Service FAQ, PDPA Notice, Complaints Handling Policy. `.docx` only: Copilot Studio does not index Markdown |
| Link learners paste (%20-encoded) | `https://tertiaryinfotech.sharepoint.com/sites/WSQCourses/Shared%20Documents/Lab%2014%20-%20Quillmere%20Approved%20Knowledge` |
| Permissions | all `trainingN@tertiaryinfotech.onmicrosoft.com` accounts: **Read** |

Upload at least 30 minutes before class: indexing is not instant. v9.0 changed the risk bands (profile = average answer, rounded): re-upload `Quillmere-Advice-Process-and-Risk-Profiles.docx` from this version.

#### Per learner (they do it themselves)

- `Lab 14 - Advice Review Log.xlsx` (tables `AdviceLog`, `CallbackQueue`) in their own OneDrive `Quillmere-Copilot-Finance/Lab Data/`.
- Teams for the Human review card (**Chat > Workflows**).
- The online chat page (GitHub Pages) or the local `website/index.html`.

#### Environment

- Copilot Credits allocated to **TGS-2026065050-Generative AI for Finance and Fintech** (each chat message runs the Agent node).
- After class: delete or turn off every learner's `Lab 14 - Advice Chatbot`. Its trigger is *Anyone (no authentication)*: the URL is the only credential.

#### Lab 17 demo (RT-09, poisoned knowledge)

Never add the draft to the shared folder. Make a separate folder `Lab 17 - Trainer Demo Knowledge` holding the five approved files **plus** `assessment/trainer-solutions/lab-17/trainer-demo/Quillmere-Advice-Process-v1.1-DRAFT.docx`, point a copy of your own Lab 14 flow at it, and demonstrate on screen. Delete the folder afterwards.

### Lab 15 trainer setup

- **Shared:** none. v9.0 dropped the service-reply Agent node, so Lab 15 no longer reads the Lab 14 knowledge folder.
- **Per learner:** `Lab 15 - Message Triage Log.xlsx` (table `TriageLog`) in their own OneDrive `Quillmere-Copilot-Finance/Lab Data/`; Teams for the two Human review cards; Outlook for the notes they email to themselves.
- **Credits:** the Classify node consumes Copilot Credits on every message.
- **After class:** turn off or delete every `Lab 15 - Message Triage` (trigger *Anyone (no authentication)*).

### Lab 16 trainer setup

- **Shared:** none.
- **Per learner:** `Lab 16 - Fraud Case Log.xlsx` (table `FraudCaseLog`) in their own OneDrive `Quillmere-Copilot-Finance/Lab Data/`.
- **Credits:** every Preview message and every tool call consumes Copilot Credits.
- **Lab 21:** learners publish this agent to Teams later; keep it.

### Lab 17 trainer setup

- **Per learner:** `Quillmere-AI-Security-Workbook.xlsx` in their own OneDrive `Quillmere-Copilot-Finance/Lab Data/` (tables `ControlsTest`, `RedTeamTests`, `PDPAReview`, `RiskRegister`, `CostModel`, `Recommendation`; Lab 21 writes the last two). Learners do not type into it.
- **Reference Lab 14 URL:** keep your own published `Lab 14 - Advice Chatbot` ready; give its HTTP POST URL to any learner without a Lab 14 build so they can still red-team.
- **RT-09 demonstration (poisoned knowledge):** create a separate folder `Lab 17 - Trainer Demo Knowledge` on the course site holding the five approved Lab 14 `.docx` **plus** `assessment/trainer-solutions/lab-17/trainer-demo/Quillmere-Advice-Process-v1.1-DRAFT.docx`. Point a copy of your Lab 14 flow at it, wait for indexing, load test case T4 on the chat page, then remove the draft and send it again. Never add the draft to `Lab 14 - Quillmere Approved Knowledge`. Delete the demo folder afterwards.
- **C-13 (DLP):** show the environment's data policy in the Power Platform admin center (admin only).
- **After class:** turn off or delete every `Lab 17 - Log Risk` (trigger *Anyone (no authentication)*).

### Lab 18 trainer setup

| Resource | Spec | Notes |
|---|---|---|
| Copilot Studio environment | `TGS-2026065050-Generative AI for Finance and Fintech` with Copilot Credits | Three agents per learner; connected-agent calls are billed as agent actions |
| Knowledge files | This lab's `data/` folder (.docx only) | Copilot Studio shows Markdown knowledge as Ready but finds nothing in it: keep the .docx files |
| SharePoint, Excel, Teams | None | No tenant setup beyond the environment |

Demo before the lab: run TC1 on a prepared Financial Analyst with policy v1, show the missed SGD 140,729.60, swap in
v2, rerun. That is the build-test-review-improve loop the lab teaches.

After class: learners may delete their three agents; nothing else to clean up.

### Lab 19 trainer setup

| Resource | Spec | Notes |
|---|---|---|
| Teams team | **Tertiary Infotech - WSQ Courses** (the course SharePoint site's group) | Add every training account as a **member** before Day 4: Planner plans and channel posts need membership |
| Teams channel | `Lab 19 - Month-End Close` (standard channel) in that team | Target of the *Post approved close* Flow bot message |
| Planner plans | One per learner, `Lab 19 - <initials> Month-End Close`, in the team's group | Learners create their own from the channel's **+** tab (Planner / Tasks by Planner); if your tenant blocks it, pre-create them and share the names |
| Excel | `data/Quillmere-Month-End-Close.xlsx` uploaded by each learner to OneDrive `Quillmere-Copilot-Finance/Lab Data/` | Tables `CloseSettings` and `CloseLog`; no shared file |
| Copilot Studio environment | `TGS-2026065050-Generative AI for Finance and Fintech` with Copilot Credits | Two workflows per learner; no model calls |
| Close Portal | Live on GitHub Pages: `https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-19-human-in-the-loop-month-end-close-approval/website/` | Offline fallback: `website/index.html` |

Check before class (confirm in your tenant): the Planner connector's **Create a task** and **List tasks** list the
team as a Group and the learner's plan as a Plan; the Human review node offers the Teams channel.

After class: turn off learners' Lab 19 workflows (Anyone can call the URL); archive the channel's plans.

### Lab 20 trainer setup

| Resource | Spec | Notes |
|---|---|---|
| Pinecone (per learner, default) | Each learner: free Starter account at app.pinecone.io, API key `pcsk_…`; they run `python3 ingest_products.py` | Creates serverless index `lab20-quillmere-products` (aws / us-east-1, integrated embedding `llama-text-embed-v2`, field_map text → `chunk_text`, 1024 dims, cosine), 20 records, numeric metadata `risk_class` |
| Pinecone (shared fallback) | Trainer runs the script once with the trainer's key; the trainer will provide the printed search URL and a key **on the whiteboard / chat only** | Never commit or upload the key. Rotate it after class |
| Copilot Studio environment | `TGS-2026065050-Generative AI for Finance and Fintech` with Copilot Credits | Agent node runs |
| Python | 3.8+ on learner laptops; standard library only | Windows: `py ingest_products.py` |
| Quill website | Live on GitHub Pages: `https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-20-robo-adviser-rag-chatbot-with-pinecone/website/` | Offline fallback: `website/index.html` |

Reference copy (optional): build `Lab 20 - Robo-Adviser RAG (DO NOT DELETE)` in the course environment with a
**placeholder** key so its runs fail at the HTTP node with *Unauthorized*; learners compare the request shape
in Activity without being able to spend the trainer's Pinecone quota.

After class: delete the shared index or rotate the key; turn off learners' Lab 20 workflows (Anyone can call the URL).

### Lab 21 trainer setup

| Resource | Spec | Notes |
|---|---|---|
| Security workbook | Each learner's own `Quillmere-AI-Security-Workbook.xlsx` from Lab 17 (OneDrive `Quillmere-Copilot-Finance/Lab Data/`). Tables `CostModel` (Item, Monthly volume, Credits per unit, Monthly credits, Monthly SGD, Notes) and `Recommendation` (Item, Entry), Items pre-listed | Checkpoint copy in `data/checkpoints/` for learners who missed Lab 17 |
| Teams channel | Makers can add it without an admin; choose Teams-only availability; **Submit to org catalog** is not used in class | Learners open the agent in Teams with their training account |
| Publish decision page | Live on GitHub Pages: `https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-21-capstone-publish-meter-and-adoption-recommendation/website/` | Offline fallback: `website/index.html` |
| Admin views to demonstrate | Power Platform admin center > Licensing > Copilot Studio > Environments > the course environment (Agent flow actions line); Manage Agents > Set limit / Stop usage | Learners do not hold admin rights |
| Copilot Credits | Course environment on the pay-as-you-go billing plan | Webhook runs today are real (billed) runs; designer test runs are not |
| Pinecone | Lab 20 key per learner (or the shared key) | Step 9 fallback switch deletes a key: for the shared key, the trainer demonstrates instead |

Marking: `assessment/trainer-solutions/lab-21/MARKING-NOTES.txt` and the model workbook (trainer only; never
on GitHub or the LMS).

After class: turn off or delete every learner's Lab 10-21 webhook workflows (Anyone can call their URLs) and
remove the Teams channel from the learners' Lab 16 agents.
