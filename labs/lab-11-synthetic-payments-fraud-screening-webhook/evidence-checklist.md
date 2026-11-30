# Evidence checklist - Lab 11: Fraud Screening: a Payments Console Posts Synthetic Requests, Conditions Flag Them, Excel Logs Them

Save in OneDrive `Quillmere-Copilot-Finance/Lab-11/`:

- [ ] Screenshot of the workflow canvas: the four RF If/Else nodes and the `Any red flag?` branches
- [ ] The trigger schema with `amountSGD` and `sameDayTotalSGD` as `number`
- [ ] `Lab 11 - UAT Cases.xlsx`: 11 cases with Actual result, Actual reasons and Pass/Fail; `FullRun` sheet filled (240 / 6 / 234 / 0 / 0)
- [ ] `FraudScreening` filtered to Result = FLAGGED: exactly the six planted requests with their reasons
- [ ] The Activity run for PR-26131 opened node by node, and its Teams alert
- [ ] The console counters after the full run: 240 screened, 6 FLAGGED, 234 CLEAR, 0 errors
