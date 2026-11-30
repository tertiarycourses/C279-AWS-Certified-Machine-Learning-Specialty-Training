# Courseware Changelog

## v9.0 (deck) / v8.0 (LP, LG) / v3.3 (FG, AP) — 30 November 2026

- Split by topic: Topics 1–2 (Labs 1–8) are prompt labs in Copilot Chat, Word, Outlook and Excel. Topics 3–5
  (Labs 9–21, from Day 2 afternoon) are Copilot Studio only, built visually, with **no prompts**: no COPY-PROMPTS
  files or prompt slides. Decisions are condition, switch and Classify nodes; an agent gets only a short role plus
  approved knowledge.
- Every Copilot Studio lab ships `workflow.png`, a designer-style diagram of the workflow it builds, shown in its
  README, PDF, Learner Guide and slides.
- New Labs 9–11: a first grounded client-service agent, a client form logged in Excel through a webhook, and fraud
  screening of synthetic payment requests. Lab 12 now decides account applications with condition nodes. Lab 18
  builds an AI finance team (analyst, investigator, manager). Lab 19 is the human-in-the-loop month-end close with
  Planner and the CFO's Human review. Lab 21 publishes to Teams only.
- The lab websites (online forms and chatbots) are served on GitHub Pages; most logs are Excel tables in the
  learner's own OneDrive, so trainer setup is smaller.
- Trainer deck 249 slides; LP, LG, FG and AP updated. Assessment papers v7.0 unchanged: Labs 13, 17 and 21 still
  produce the Case Study evidence.

## v8.0 (deck) / v7.0 (LP, LG) / v3.2 (FG, AP) — 30 November 2026

- Course restructured by day. Days 1–2 (Labs 1–11) cover Copilot in Excel and Microsoft 365:
  Copilot Chat, Word, Outlook, Excel and PowerPoint.
- Days 3–4 (Labs 12–21) are rebuilt on the new Copilot Studio only, starting with the webhook
  (HTTP) trigger. Websites post to workflows: client onboarding, a payment-request portal, a
  financial-advice chatbot with adviser approval, message triage for deepfake payment requests,
  a month-end close portal and a robo-adviser RAG chatbot on Pinecone. Every lab keeps a person in
  the loop through Human review in Teams.
- New labs 12, 13, 14, 15, 19, 20 and 21 carry a `website/`, `screenshots/` and `TRAINER-SETUP.md`.
  Lab 17 adds a red-team and a webhook risk-register workflow. Trainer setup before Day 3 is in
  `labs/TENANT-RESOURCES.md` §7.
- Trainer deck: 251 slides. Lesson Plan, Learner Guide, Facilitator Guide and Assessment Plan are
  updated to match. The Written Assessment and Case Study papers are unchanged (v7.0); Labs 13,
  17 and 21 still produce the Case Study evidence.

## v7.1 (deck) / v6.1 (LP, LG) / v3.1 (FG, AP) — 30 November 2026

- Trainer deck restyled in the Tertiary house design (ivory and charcoal slides, terracotta
  accents, Cambria headings, icon cards), as used in Business Innovation with Agentic AI and
  AI Agents. Content, slide order and the 242-slide count are unchanged.
- Lesson Plan, Learner Guide, Facilitator Guide and Assessment Plan: slide references and the
  Learner Guide figures updated to deck v7.1.

## v7.0 (deck) / v6.0 (LP, LG) / v7.0 (assessments) / v3.0 (FG, AP) — 30 November 2026

Rebuilt the course on the approved Course Proposal's five learning units (6 hours each, plus the
2-hour assessment) around one fictitious company, **Quillmere Financial Planners**.

**Structure**
- Days 1–2: Microsoft 365 Copilot in Word, Outlook, Excel and PowerPoint on Quillmere's H1 FY2026
  finance work: a management report, CFO emails, P&L cleaning, cash flow and financial statement
  analysis, a driver-based model, an interactive Excel dashboard built with a custom skill, and a
  board deck made interactive with a custom presentation skill and the Quillmere template.
- Days 3–4: Copilot Studio workflows and agents: a payment-request workflow with a fail-safe human
  approval gate and a user acceptance test, a grounded client-service agent, email triage with
  human review, an agent with a controlled tool, security settings and a risk register,
  multi-agent orchestration, agent flows, publishing and Copilot Credits cost control.
- 21 labs (was 12), each in its own folder with README, copy-ready prompts, data and an evidence
  checklist. The last lab of each topic is a capstone (Labs 4, 8, 13, 17, 21).
- One synthetic dataset: every figure reconciles to H1 FY2026 net profit SGD 1,381,767.31.
- Deck redesigned to the house card layout; 242 slides with speaker notes; every lab has
  overview, build steps, key prompts and a check slide, and each capstone a Case Study evidence slide.

**Assessments**
- Case Study v7.0 and Written Assessment v7.0: only the scenario name, the control total and the
  lab numbers changed; task and question wording, K/A, marks and evidence are unchanged.
- New answer keys built from the v7.0 papers word for word.

**New documents**
- Facilitator Guide and Assessment Plan v3.0 (trainer-only; not on GitHub), rebuilt to the house standard with their 2024–2025 version history carried forward.

**Removed**
- The twelve Northstar Finance labs and the v6.2 deck (archived).

## v6.2 (deck) / v5.2 (documents) — 27 September 2026

- Fixed comparison tables that ran underneath their "When it matters" panel (the reference
  slides) and a two-line note that overflowed its panel (Your Lab Accounts).
- Added the Tertiary Infotech logo and a labelled WSQ course code to the deck cover.
- Lesson Plan and Learner Guide: the Table of Contents is now populated in the PDFs
  (levels 1–2).
- Lesson Plan, Learner Guide and assessments: logo and UEN on the cover, and
  "Page X of Y" in the footer.

## v6.1 (deck) / v5.1 (documents) — 27 September 2026

- Retitled the course from "Generative AI for Finance and Fintech" to "Microsoft Copilot
  for Finance" across the deck, Lesson Plan, Learner Guide, all 12 labs and both
  assessment instruments (course code TGS-2026065050 unchanged).
- Updated the course page link to casl-microsoft-copilot-for-finance.html and the
  repository link to TGS-2026065050-Microsoft-Copilot-for-Finance.
- Added a v5.1 row to the Document Version Control Record; content is otherwise unchanged.
- Assessment question papers now carry the Grading block (C / NYC, assessor name, NRIC,
  date and signature) on page 2 in place of the Official use table.
- The Power Platform environment keeps its live display name
  "TGS-2026065050-Generative AI for Finance and Fintech" in the labs, because that is the
  name learners see in the tenant.

## v6.0 (deck) / v5.0 (documents) — 6 September 2026

Restructured the course from 5 topics to 6, entirely around Microsoft Copilot, and
provisioned a live tenant so every lab runs against real infrastructure.

**Course structure**

- Rewrote the syllabus as six topics: (1) Generative, Agentic and Agent AI with Copilot
  in Word and PowerPoint, (2) Excel Copilot for analysis and dashboards, (3) SharePoint
  for finance with grounded agents, (4) Copilot Studio workflows with human approval,
  (5) multi-agent orchestration, (6) AI security, PDPA and human oversight.
- Replaced the 10 legacy labs with 12 new labs mapped across the six topics.
- Re-timed all four days to exactly 480 instructional minutes with no gaps, keeping the
  Written Assessment and Case Study at 60 minutes each.
- Kept the approved WSQ learning outcomes, knowledge and ability statements unchanged;
  all of K1–K4 and A1–A5 remain covered.

**Live tenant provisioning**

- Created the Power Platform environment TGS-2026065050 (Sandbox, Asia, SGD, Dataverse)
  and attached it to the pay-as-you-go billing plan.
- Built the Northstar Finance SharePoint site with two document libraries and seven
  typed lists holding 920 rows of synthetic finance data.
- Published four approved finance policies and five period finance reports.
- Built and published five Copilot Studio agents, including a Month End Close Supervisor
  that routes to four connected specialists.
- Built a Microsoft 365 Copilot agent with the SharePoint agent builder and verified it
  answers with correct citations and effective dates.

**Data**

- Added a single generator so the SharePoint lists, the Excel labs and the agent-facing
  reports all derive from one dataset and reconcile to net profit SGD 4,767,259.38.
- Fixed sign conventions on bank-only items and clamped receipts to the statement cut-off.

**Courseware**

- Added lab-account and lab-data slides near the front of the deck; passwords are shown
  as "Trainer will provide" so no credential is distributed through Drive or the LMS.
- Added a Topic 6 module covering PDPA obligations, structural versus procedural
  controls and the three human oversight models.
- Added 97 verified step-by-step procedures to the Learner Guide, including the tenant
  behaviours that actually trip people up: percent-encoded SharePoint URLs, the removed
  web-search chip, publishing before connecting agents, the Yes/No input that publishes
  a string, and approval defaults that quietly fail unsafe.
- Rewrote both assessment instruments against the new content, keeping 4 SAQ questions
  (K1–K4) and 5 case-study tasks (A1–A5).
- Grew native Excel charts across the lab workbooks from 3 to 10.

## v5.6 — 24 August 2026

- Removed all 169 copied legacy raster embeddings from the trainer deck.
- Rebuilt the damaged GAN origins page as an editable generator/discriminator training loop with adversarial-loss feedback and a finance control boundary.
- Added five coordinated text-free finance-AI illustrations and compressed them for preview-safe packaging.
- Replaced obsolete Excel pictures with rotating native workbook, prompt-contract and dashboard-review layouts.
- Replaced risk/fraud pictures with editable signal-to-case pipelines, confusion matrices, threshold economics and model diagnostics.
- Replaced agent and workflow art with editable instruction, knowledge, orchestration, tool, approval and audit diagrams.
- Added QA gates for zero copied legacy media, complete 169/169 replacement coverage, generated-art majority and layout-family diversity.
- Reduced the 410-slide trainer PPTX to approximately 5.4 MiB while retaining current Microsoft interface evidence.

## v5.5 — 24 August 2026

- Rebalanced the trainer deck around applied use of Copilot in Excel, Finance Agent and Microsoft Copilot Studio for finance.
- Added complete Prepare → Configure → Run → Inspect → Verify operating sequences without moving click-by-click lab procedures into the PPT.
- Added Excel workbook-readiness, mode-selection, prompt-contract, formula-review, dashboard-review, variance, reconciliation and troubleshooting pages.
- Added Copilot Studio agent-scope, instruction, knowledge, tool, agent-flow, Power Fx, authentication, DLP, test-pane, activity-map, evaluation, solution-release and troubleshooting pages.
- Used authentic current Microsoft interface captures alongside editable PowerPoint tables, flows, formulas and configuration artifacts.
- Added release QA gates that require both Excel and Copilot Studio applied operating coverage.

## v5.4 — 23 August 2026

- Replaced the repeated screenshot-plus-three-card and four-card-row compositions with nine content-aware layout families.
- Added wide-evidence, split-analysis, technical-board, editorial-story, diagram-map and canvas-orbit treatments.
- Varied annotation language by evidence type: interface state and acceptance, diagram mechanism and failure testing, or finance decision and governance.
- Added automated layout-diversity gates for family distribution and consecutive repetition.
- Added four-card, 2×2 analytical-matrix and horizontal decision-rail variants for concept and acceptance pages.
- Preserved the v5.3 technical syllabus, original PPT evidence, slide count, lab alignment and assessment mapping.

## v5.3 — 23 August 2026

- Retained the original PPT sequence, screenshots and reusable diagrams as the content and evidence baseline.
- Added 34 mechanism-led technical slides for Excel Copilot, Finance Agent, Copilot Studio, finance AI security and fraud-model implementation.
- Added workbook schemas, native finance formulas, reconciliation rules, agent instructions, tool contracts, Power Fx validation, DLP/ALM mappings, evaluation cases, telemetry rules, model diagnostics and executable scikit-learn examples.
- Replaced low-density legacy statements and prompt labels with technical mechanisms, failure paths, evidence requirements and runnable artifacts.
- Added a complete technical-anchor inventory and enforced zero general instructional slides.
- Published artifacts: trainer PPTX/PDF and updated source-to-output slide map. Learner Guide, Lesson Plan, labs and assessment remain at document version v4.0.

## v5.2 — 23 August 2026

- Integrated legacy visuals into classified course layouts and replaced weak raster graphics with native PowerPoint diagrams, formulas, tables and charts.
- Optimized the PowerPoint package for Drive preview and download.
