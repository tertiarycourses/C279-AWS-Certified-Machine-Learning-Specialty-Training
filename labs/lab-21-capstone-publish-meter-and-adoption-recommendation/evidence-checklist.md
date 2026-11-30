# Lab 21 evidence checklist (capstone)

Save everything in `Quillmere-Copilot-Finance/Lab-21/`.

- [ ] Working from: my own Lab 17 workbook / the checkpoint copy (circle one)
- [ ] `Lab 16 - Fraud Intake Agent` on **Teams + Microsoft 365**; three Teams conversations: case logged / freeze refused / NRIC refused
- [ ] Microsoft 365 Copilot: agent listed / not listed (no licence) (circle one)
- [ ] Demo website tile greyed (*Requires "No authentication"*); Authentication left on **Authenticate with Microsoft**

## Meter readings (Step 3)

| Workload | Credit usage (last 30 days) | Runs in Activity | Measured credits per run | Used in Cost Model? |
|---|---|---|---|---|
| Lab 13 - Payment Approval Gate | | | | |
| Lab 19 - Month-End Commentary | | | | |
| Lab 20 - Robo-Adviser RAG | | | | |
| Lab 16 - Fraud Intake Agent (Monitor: sessions) | | | | |

## Record Decision workflow

- [ ] `Lab 21 - Record Decision` **Published**: trigger → `Is cost row?` → (`Update cost row` → `Cost saved`) / (`Entry` → `Decision Reviewer` → `Update recommendation` → `Recommendation saved`)
- [ ] Both Excel nodes: **Update a row**, Key Column `Item`, the same workbook as Lab 17
- [ ] Monthly credits and Monthly SGD are expressions
- [ ] **Cost Model**: every row filled; Notes say Measured or Planning default; Total = ________ credits = SGD ________
- [ ] **Recommendation**: all ten Entries filled in my own words
  - [ ] Decision is exactly one of Publish / Publish with conditions / Remediate / Reject
  - [ ] Cost and capacity control names an allocation or limit, the alert, what stops spend and the billing route
  - [ ] Highest residual risk is a Risk ID from my Risk Register
  - [ ] Residual risk accepted by names a Quillmere person and role
  - [ ] Rollback plan names trigger, switch, owner, time and fallback
  - [ ] Review date is a calendar date
- [ ] Entries I kept despite a REVISE verdict, and why: ______________________________________

## Rollback rehearsal

- [ ] Switch pulled: Lab 20 workflow off / Pinecone key deleted (circle one); Quill failed while it was off
- [ ] Time from start to "Quill fails": ______ minutes; restored and answering again: yes / no

## Case Study evidence (Task 5, A5)

- [ ] **One** screenshot of the **Recommendation** sheet with the Decision, the Highest residual risk, Residual risk accepted by and the Rollback plan legible (Cost and capacity control and Oversight model visible too)
- [ ] Saved as `CS-Task-5-<lastname>.png`
