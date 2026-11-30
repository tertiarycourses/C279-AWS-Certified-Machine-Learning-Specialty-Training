# Labs — Microsoft Copilot for Finance

Course: TGS-2026065050 · 21 labs · one company: **Quillmere Financial Planners** (fictitious)

Labs 1-8 are prompt labs: you prompt Copilot Chat, Word, Outlook and Excel, and the P&L you clean in Lab 5 feeds the dashboard in Lab 8. From Lab 9 (Day 2 afternoon) you build in Copilot Studio with no prompts: each lab has a workflow diagram (`workflow.png`) you rebuild node by node, and its online form or chatbot (live on GitHub Pages) posts to your webhook. Your workflows log to Excel, ask a person for approval (Labs 13 and 19), and fill the security workbook that carries your recommendation in Lab 21.

## Before you start

- Read [TENANT-RESOURCES.md](TENANT-RESOURCES.md) for your accounts, the Copilot Studio environment and the naming rules. Your trainer gives you the passwords.
- All data is synthetic. Never paste real client, payroll or account data into Copilot.
- Every Quillmere figure reconciles to **net profit SGD 1,381,767.31** for H1 FY2026. If yours disagrees, find out why before you go on.
- **Capstones** (marked ★) end each topic. Their screenshots are your Case Study evidence: keep the files.

## Shared inputs

- [`_data/`](_data/) — Quillmere's H1 FY2026 dataset (P&L actual vs budget, FY2025, balance sheet, cash flow, drivers, raw GL extract, payment requests) and `control-totals.json`
- [`_knowledge/`](_knowledge/) — the approved Quillmere documents the agents are grounded on (.docx)

## Topic 1: Introduction to Generative AI and Its Foundations in Finance

*Copilot Chat, Copilot in Word and Copilot in Outlook* · LO1 · K2 · A1

| Lab | Title | Day | Minutes | Platform |
|---|---|---|---|---|
| 1 | [Meet Quillmere: Prompt Copilot Chat and Map AI Use Cases](lab-01-meet-quillmere-and-map-ai-use-cases/README.md) | 1 | 40 | Microsoft 365 Copilot Chat + Excel |
| 2 | [Draft the H1 FY2026 Management Report in Word](lab-02-draft-the-h1-management-report-in-word/README.md) | 1 | 50 | Copilot in Word |
| 3 | [Draft and Coach Finance Emails in Outlook](lab-03-draft-and-coach-finance-emails-in-outlook/README.md) | 1 | 45 | Copilot in Outlook |
| 4 ★ | [Capstone: AI Innovation Brief and Use-Case Map](lab-04-capstone-ai-innovation-brief-and-use-case-map/README.md) — CS Task 1 evidence | 1 | 55 | Copilot in Word + Excel + Outlook |

## Topic 2: Core Generative AI Models and Technologies

*Copilot in Excel: personalisation and workbook rules, P&L clean-up, cash flow and financial statement analysis, a custom Pareto skill, financial modelling, and an interactive dashboard skill with slicers and refresh* · LO2 · K1 · A2

| Lab | Title | Day | Minutes | Platform |
|---|---|---|---|---|
| 5 | [Clean and Structure the P&L in Excel](lab-05-clean-and-structure-the-pnl-in-excel/README.md) | 1 | 50 | Copilot in Excel |
| 6 | [Analyse the P&L, Cash Flow and Financial Statements](lab-06-analyse-pnl-cash-flow-and-financial-statements/README.md) | 2 | 60 | Copilot in Excel |
| 7 | [Build a Driver-Based Financial Model and Scenarios](lab-07-build-a-driver-based-financial-model/README.md) | 2 | 50 | Copilot in Excel |
| 8 ★ | [Capstone: Interactive Finance Dashboard with a Custom Excel Skill](lab-08-capstone-interactive-finance-dashboard-skill/README.md) — CS Task 2 evidence | 2 | 65 | Copilot in Excel + custom skill |

## Topic 3: Practical Applications and Case Studies

*Copilot Studio, no prompts: a grounded client-service agent, then webhook workflows behind online forms (client requests logged in Excel, fraud screening, an account application, a payment portal with human approval)* · LO3 · A3

| Lab | Title | Day | Minutes | Platform |
|---|---|---|---|---|
| 9 | [Your First Copilot Studio Agent: Client Service Grounded on Quillmere's Approved Documents](lab-09-client-service-agent-grounded-on-approved-documents/README.md) | 2 | 50 | Copilot Studio agent + knowledge |
| 10 | [Client Form Submission: a Website Posts to a Webhook, the Workflow Logs It in Excel](lab-10-client-form-submission-logged-to-excel/README.md) | 2 | 60 | Copilot Studio workflow + HTTP trigger + Excel Online + Response + website |
| 11 | [Fraud Screening: a Payments Console Posts Synthetic Requests, Conditions Flag Them, Excel Logs Them](lab-11-synthetic-payments-fraud-screening-webhook/README.md) | 2 | 65 | Copilot Studio workflow + HTTP trigger + conditions + Excel Online + Teams + website |
| 12 | [Webhook Client Onboarding: the Website Posts, Condition Nodes Decide](lab-12-webhook-client-onboarding-workflow/README.md) | 3 | 45 | Copilot Studio workflow + HTTP trigger + conditions + SharePoint + website |
| 13 ★ | [Capstone: Payment Request Portal with a Human Approval Gate and UAT](lab-13-capstone-payment-request-portal-and-approval-gate/README.md) — CS Task 3 evidence | 3 | 55 | Copilot Studio workflow + HTTP trigger + conditions + Human review + website |

## Topic 4: Ethical, Legal, and Regulatory Considerations

*Copilot Studio, no prompts: an advice chatbot with adviser approval, deepfake triage with Classify, an agent with one controlled tool, webhook security and a risk register* · LO4 · K3 · A4

| Lab | Title | Day | Minutes | Platform |
|---|---|---|---|---|
| 14 | [Webhook Financial Advice Chatbot with FAA Guardrails and Adviser Approval](lab-14-webhook-financial-advice-chatbot-with-adviser-approval/README.md) | 3 | 45 | Copilot Studio workflow + HTTP trigger + switch + Agent node with knowledge + Human review + website |
| 15 | [Webhook Message Triage: Catch Deepfake Payment Requests and Route to a Human](lab-15-webhook-message-triage-deepfakes-and-human-review/README.md) | 3 | 50 | Copilot Studio workflow + HTTP trigger + Classify + Human review + website |
| 16 | [Give the Agent a Controlled Tool: Log a Suspected Fraud Case](lab-16-give-the-agent-a-controlled-tool/README.md) | 3 | 45 | Copilot Studio agent + workflow as a tool |
| 17 ★ | [Capstone: Secure the Agents and Webhooks for PDPA and Build the Risk Register](lab-17-capstone-secure-the-agent-and-risk-register/README.md) — CS Task 4 evidence | 3 | 90 | Copilot Studio security settings + red-team + webhook risk-register workflow |

## Topic 5: Future Trends and Innovations in Generative AI for Finance

*Copilot Studio, no prompts: an AI finance team of connected agents, a human-in-the-loop month-end close, a RAG robo-adviser, publishing to Teams and Copilot Credits* · LO5 · K4 · A5

| Lab | Title | Day | Minutes | Platform |
|---|---|---|---|---|
| 18 | [Build an AI Finance Team: Analyst, Investigator and Manager Agents Review the H1 Variance](lab-18-ai-finance-team-variance-review/README.md) | 4 | 60 | Copilot Studio connected agents |
| 19 | [Human in the Loop: the CFO Approves the Month-End Close in Teams](lab-19-human-in-the-loop-month-end-close-approval/README.md) | 4 | 55 | Copilot Studio workflow + HTTP trigger + Agent node + Human review + Teams + website |
| 20 | [Robo-Adviser RAG Chatbot over a Webhook with a Pinecone Vector Store](lab-20-robo-adviser-rag-chatbot-with-pinecone/README.md) | 4 | 45 | Copilot Studio workflow + HTTP trigger + HTTP to Pinecone + Agent node + website |
| 21 ★ | [Capstone: Publish the Agent to Teams, Meter Copilot Credits and Recommend Adoption](lab-21-capstone-publish-meter-and-adoption-recommendation/README.md) — CS Task 5 evidence | 4 | 90 | Copilot Studio channels + analytics + webhook recommendation workflow |

## Case Study evidence map

| CS task | Ability | Screenshot from |
|---|---|---|
| Task 1 | A1 | Lab 4: Capstone: AI Innovation Brief and Use-Case Map |
| Task 2 | A2 | Lab 5 (clean the P&L), then Lab 8: Capstone: Interactive Finance Dashboard with a Custom Excel Skill |
| Task 3 | A3 | Lab 13: Capstone: Payment Request Portal with a Human Approval Gate and UAT |
| Task 4 | A4 | Lab 17: Capstone: Secure the Agents and Webhooks for PDPA and Build the Risk Register |
| Task 5 | A5 | Lab 21: Capstone: Publish the Agent to Teams, Meter Copilot Credits and Recommend Adoption |
