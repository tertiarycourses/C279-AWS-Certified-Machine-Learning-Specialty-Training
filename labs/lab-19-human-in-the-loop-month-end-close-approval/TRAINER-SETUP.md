# Lab 19 trainer setup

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
