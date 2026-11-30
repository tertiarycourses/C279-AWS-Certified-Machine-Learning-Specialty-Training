# Lab 21 trainer setup

| Resource | Spec | Notes |
|---|---|---|
| Security workbook | Each learner's own `Quillmere-AI-Security-Workbook.xlsx` from Lab 17 (OneDrive `Quillmere-Copilot-Finance/Lab Data/`). Tables `CostModel` (Item, Monthly volume, Credits per unit, Monthly credits, Monthly SGD, Notes) and `Recommendation` (Item, Entry), Items pre-listed | Checkpoint copy in `data/checkpoints/` for learners who missed Lab 17 |
| Teams + Microsoft 365 channel | Makers can add it without an admin; **Submit to org catalog** is not used in class | Microsoft 365 Copilot needs a licence on the user; demonstrate from the trainer account if learners lack one |
| Admin views to demonstrate | Power Platform admin center > Licensing > Copilot Studio > Environments > the course environment (Agent flow actions line); Manage Agents > Set limit / Stop usage | Learners do not hold admin rights |
| Copilot Credits | Course environment on the pay-as-you-go billing plan | Webhook runs today are real (billed) runs; designer test runs are not |
| Pinecone | Lab 20 key per learner (or the shared key) | Step 9 fallback switch deletes a key: for the shared key, the trainer demonstrates instead |

Marking: `assessment/trainer-solutions/lab-21/MARKING-NOTES.txt` and the model workbook (trainer only; never
on GitHub or the LMS).

After class: turn off or delete every learner's Lab 12-21 webhook workflows (Anyone can call their URLs) and
remove the Teams + Microsoft 365 channel from the learners' Lab 16 agents.
