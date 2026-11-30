# Tenant resources — TGS-2026065050 Microsoft Copilot for Finance

What you sign in to, and where you build. **Every file and figure in the labs is synthetic**:
Quillmere Financial Planners and all its people are fictitious.

---

## 1. Sign-in

| Purpose | Account | Password | Portal |
|---|---|---|---|
| Copilot in Word, Excel, PowerPoint and Outlook (Days 1–2) | the Microsoft 365 account with a Copilot licence that your trainer assigns | Trainer will provide | https://m365.cloud.microsoft/ |
| Copilot Studio workflows and agents (Days 3–4) | your tenant account `trainingN@tertiaryinfotech.onmicrosoft.com` | Trainer will provide | https://copilotstudio.microsoft.com/ |

Passwords are never printed in courseware, on the LMS or in this repository.

## 2. Your OneDrive working folder

Create `Quillmere-Copilot-Finance/` in your OneDrive with one subfolder per lab (`Lab-01` …
`Lab-21`) and a `Lab Data/` folder for the workbooks your workflows write to (Labs 12, 13, 16).
Copilot can only read a file it can reach: save your working copies in OneDrive, not on the desktop.

## 3. Copilot Studio environment (Days 3–4)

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
| Workflow | `Lab N - <Short Title>` | `Lab 12 - Log Payment Requests`, `Lab 13 - Payment Approval Gate` |
| Agent (30 characters or fewer) | `Lab N - <Name>` | `Lab 14 - Client Service Agent`, `Lab 18 - Review Pack Manager` |
| Form | `Lab N - <Name>` | `Lab 12 - Payment Request Form` |
| Workbook | `Lab N - <Name>.xlsx` in `Quillmere-Copilot-Finance/Lab Data/` | `Lab 12 - Payment Request Log.xlsx` (table `PaymentLog`) |

## 5. Shared lab inputs

- `_data/` — Quillmere's H1 FY2026 finance dataset (CSV) and `control-totals.json`.
- `_knowledge/` — the six approved Quillmere documents the agents are grounded on (.docx).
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
