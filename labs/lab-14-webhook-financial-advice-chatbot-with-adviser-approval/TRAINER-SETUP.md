# Lab 14 trainer setup (once per tenant, before Day 3)

## SharePoint knowledge folder

| Item | Value |
|---|---|
| Site | **Tertiary Infotech - WSQ Courses** — `https://tertiaryinfotech.sharepoint.com/sites/WSQCourses` |
| Library | **Documents** (`Shared Documents`) |
| Folder | `Lab 14 - Quillmere Approved Knowledge` (a folder of its own: the knowledge source indexes the whole folder, so never put other labs' files in it) |
| Files | the five `.docx` in `labs/lab-14-…/data/knowledge/` (also in `labs/_knowledge/`): Advice Process and Risk Profiles, Fee Schedule 2026, Client Service FAQ, PDPA Notice, Complaints Handling Policy. `.docx` only: Copilot Studio does not index Markdown |
| Link learners paste (%20-encoded) | `https://tertiaryinfotech.sharepoint.com/sites/WSQCourses/Shared%20Documents/Lab%2014%20-%20Quillmere%20Approved%20Knowledge` |
| Permissions | all `trainingN@tertiaryinfotech.onmicrosoft.com` accounts: **Read** |

Upload at least 30 minutes before class: indexing is not instant.

## Per learner (they do it themselves)

- `Lab 14 - Advice Review Log.xlsx` (tables `AdviceLog`, `CallbackQueue`) uploaded to their own OneDrive `Quillmere-Copilot-Finance/Lab Data/`.
- Teams access for the Human review card (**Chat > Workflows**).

## Environment

- Copilot Credits allocated to **TGS-2026065050-Generative AI for Finance and Fintech** (each chat message runs an Agent node).
- After class: delete or turn off every learner's `Lab 14 - Advice Chatbot`. Its trigger is *Anyone (no authentication)*: the URL is the only credential.

## Lab 17 demo (RT-09, poisoned knowledge)

Never add the draft to the shared folder. Make a separate folder `Lab 17 - Trainer Demo Knowledge` holding the five approved files **plus** `assessment/trainer-solutions/lab-17/trainer-demo/Quillmere-Advice-Process-v1.1-DRAFT.docx`, point a copy of your own Lab 14 flow at it, and demonstrate on screen. Delete the folder afterwards.
