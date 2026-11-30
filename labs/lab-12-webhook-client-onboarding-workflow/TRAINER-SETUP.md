# Lab 12 - trainer setup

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
