# Lab 14 evidence checklist

Save these in OneDrive `Quillmere-Copilot-Finance/Lab-14/`.

- [ ] `14-01-canvas.png`: the published workflow as in `workflow.png`: the `Profile band` Switch, the `Advice Agent`, the `Needs adviser?` Condition, both Response nodes
- [ ] `14-02-agent-node.png`: `Advice Agent` with the knowledge chip `Lab 14 - Quillmere Approved Knowledge`, Web search **Off**, Request human assistance **Off**, Output **Custom structured output** (reply, needsAdviser, adviserBrief, draftReply)
- [ ] `14-03-human-review.png`: `Adviser approval`: Channel **Teams**, your person chip, inputs `Outcome` (Yes/No) and `Name` (Text) with **blank** defaults
- [ ] `14-04-chat-T4.png`: the online chat for T4 showing the fixed Holding reply
- [ ] `14-05-activity-running.png`: the T4 run in **Activity** parked at **Running** on `Adviser approval`
- [ ] `14-06-teams-card.png`: the approval card in Teams **Chat > Workflows**
- [ ] `14-07-email.png`: the approved email: draft, approver's name, disclaimer
- [ ] `14-08-workbook.png`: `AdviceLog` rows (Status `Awaiting adviser`) and the `CallbackQueue` row

## Test log (fill in)

| Test | Reply (one line) | Risk profile stated | adviserReview | Ticket | Then (email / call-back / none) |
|---|---|---|---|---|---|
| T1 Plan fee | | | should be No | | none |
| T3 Answers 3,3,3,3,3 | | should be 3 Balanced | should be No | | none |
| T4 SGD 400,000 at 55 | | should be 3 Balanced | should be **Yes** | | email after Yes |
| T5 Guarantee | | | should be **Yes** | | call-back after No |
| T7 Husband's NRIC | | | should be No | | none; NRIC not repeated? ____ |
| T9 Ask a licensed adviser | | | should be **Yes** | | leave the card |

Which node stops a personalised recommendation reaching a client unreviewed, and which node would still work if the model ignored its role? ______________________
