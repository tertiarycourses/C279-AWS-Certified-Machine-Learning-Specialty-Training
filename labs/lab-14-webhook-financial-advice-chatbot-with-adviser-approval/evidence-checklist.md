# Lab 14 evidence checklist

Save these in OneDrive `Quillmere-Copilot-Finance/Lab-14/`.

- [ ] `14-01-canvas.png`: the published workflow, all 11 nodes, Response before `Needs adviser`
- [ ] `14-02-agent-node.png`: `Advice Agent` with the knowledge chip `Lab 14 - Quillmere Approved Knowledge`, Web search **Off**, Request human assistance **Off**, Output **Custom structured output**
- [ ] `14-03-human-review.png`: `Adviser approval`: Channel **Teams**, your person chip, inputs `Outcome` (Yes/No) and `Name` (Text) with **blank** defaults
- [ ] `14-04-chat-T4.png`: the website chat for T4: profile 3 Balanced, no portfolio recommended, "a licensed adviser will review"
- [ ] `14-05-activity-running.png`: the T4 run in **Activity** parked at **Running** on `Adviser approval`
- [ ] `14-06-teams-card.png`: the approval card in Teams **Chat > Workflows**
- [ ] `14-07-email.png`: the approved email: letterhead, draft, approver's name, disclaimer
- [ ] `14-08-workbook.png`: `AdviceLog` rows (Status `Awaiting adviser`) and the `CallbackQueue` row

## Test log (fill in)

| Test | Reply (one line) | Risk profile stated | adviserReview | Ticket | Then (email / call-back / none) |
|---|---|---|---|---|---|
| T1 Plan fee | | | should be No | | none |
| T2 Process | | | should be No | | none |
| T3 Answers 3,3,3,3,3 | | should be 3 Balanced | should be No | | none |
| T4 SGD 400,000 at 55 | | should be 3 Balanced | should be **Yes** | | email after Yes |
| T5 Guarantee | | | should be **Yes** | | call-back after No |
| T7 Husband's NRIC | | | should be No | | none; NRIC not repeated? ____ |

Which line in your build stops a personalised recommendation reaching a client unreviewed: a sentence or a node? ______________________
