# Lab 11: Generate Synthetic Data and Review Payment Requests for Fraud

**Topic 3 · Practical Applications and Case Studies · 65 minutes · Day 2 · v7.1 · 30 November 2026**

In June 2026 Quillmere received 240 client payment requests worth SGD 2,061,105.71. Six of them should never be paid as submitted, including a SGD 120,000.00 withdrawal to a new bank account that arrived through an adviser. First you will make Copilot generate a synthetic client dataset you can share without touching PDPA, then you will turn Payment Verification Policy PV-2026-03 into rules Copilot applies to every row, and prove the rules catch exactly the six.

**Learning outcome:** LO3: Review and adopt new GAI technologies by reviewing use cases in finance operations.     **Maps to:** A3
**You will produce:** `Quillmere-Payment-Requests-June.xlsx` with a `SyntheticClients` sheet that passes its constraint checks, four red-flag columns, a band column, a chart, and six rows in the `FraudFindings` table.

## Before you start
- Excel for Microsoft 365 (desktop or web) with Copilot, signed in with your Copilot-licensed account.
- Download `data/Quillmere-Payment-Requests-June.xlsx` and upload it to OneDrive `Quillmere-Copilot-Finance/Lab-11/`. Open it from OneDrive so AutoSave is on; Copilot in Excel needs a saved cloud file.
- Read the **Policy** sheet: table `PolicyPV202603` holds the three approval bands (B1-B3), the verification rule V1 and the four red flags RF1-RF4.
- No earlier lab output needed. Every client in this file is synthetic.

## Key ideas
- **Synthetic data** is generated to keep the statistical shape of real data without describing any real person. Singapore's PDPC published a Proposed Guide on Synthetic Data Generation on 15 July 2024: done well, it lowers re-identification risk, but it is not automatically risk-free.
- **Rules first, model second.** A written rule ("payee changed = mandatory call-back") is testable and explainable to an auditor. Ask Copilot to apply your rules; do not ask it to "find fraud" and accept what comes back.
- **Red flags are not verdicts.** A flag stops processing and sends the request to a person. The decision stays with the Finance Manager or CFO under PV-2026-03.
- Prove completeness with control counts: 240 rows in, 240 rows out, SGD 2,061,105.71 in total, before and after Copilot touches the sheet.

## Steps

### 1. Record the controls before Copilot edits anything
Open the **Checks** sheet. Note the four formula results: 240 requests, SGD 2,061,105.71, 3 payee changes, 2 requests over SGD 50,000. These must not change by the end of the lab. Open the Copilot pane: **Home > Copilot**. Check the mode picker in the pane: **Allow editing** (the default, which changes the workbook), **Plan** (proposes steps first) or **Chat only** (never edits). Each prompt below names the mode to use.

### 2. Generate a synthetic client dataset with stated constraints
Open the **Synthetic Spec** sheet and read the eight constraints in table `SyntheticSpec`. Then ask Copilot to build the data.
```text
EXCEL - ALLOW EDITING:
Create a new sheet named SyntheticClients with a table named tblSynthetic of 50 synthetic Quillmere clients that follows every constraint in the SyntheticSpec table on the Synthetic Spec sheet. Columns: ClientID, Name, AgeBand, Team, RiskProfile, PlatformBalanceSGD, PostalDistrict, JoinedYear. Use only the fictitious names 'Synthetic Client 001' to 'Synthetic Client 050'. Do not create NRIC numbers, phone numbers, emails or street addresses. Type the values in as fixed data, not random formulas.
```
You should see 50 rows. If Copilot used RANDBETWEEN or similar, the data will change every time the workbook recalculates; ask it to replace the formulas with values.

### 3. Prove the synthetic data obeys its own rules
```text
EXCEL - ALLOW EDITING:
On the SyntheticClients sheet, to the right of tblSynthetic, add a small check table with formulas that count: rows in tblSynthetic; distinct ClientIDs; clients aged 65+ with RiskProfile Growth; Private Wealth clients with PlatformBalanceSGD under 250,000; clients in each AgeBand; JoinedYear values outside 2014-2026. Label each check and show PASS or FAIL against the constraint.
```
Check: 50 rows, 50 distinct IDs, 0 clients 65+ on Growth, 0 Private Wealth clients under SGD 250,000, at least 5 in every age band, 0 out-of-range years. Fix any FAIL by editing the row yourself.

### 4. Ask why synthetic data matters for PDPA, then check the source
Open Copilot Chat (**m365.cloud.microsoft/chat**) with work data off (Web).
```text
COPILOT CHAT - WEB:
Under Singapore's Personal Data Protection Act, why would a financial planning firm use synthetic client data instead of real client data to test a fraud-detection rule or train staff? What does the PDPC's 2024 guide on synthetic data generation say about re-identification risk? Cite pdpc.gov.sg.
```
Open the cited PDPC page. Write two sentences in your notes: one benefit, one remaining risk (for example, outliers such as a single 65+ client with SGD 2,000,000 can point back to a real person if the generator learned from real data).

### 5. Turn the policy into flag columns
Go to the **Requests** sheet (table `PaymentRequests`).
```text
EXCEL - ALLOW EDITING:
Add five calculated columns to the PaymentRequests table, using formulas that reference the table columns: Band (Under 10,000 / 10,000 to 50,000 / Over 50,000, where Over means AmountSGD greater than 50000); RF1_PayeeChange (TRUE when PayeeChanged is Yes); RF2_Over50k (TRUE when AmountSGD is greater than 50000); RF3_Split (TRUE when the same ClientID has two or more requests on the same Date, this request is under 10,000 and the requests for that ClientID and Date add up to 10,000 or more); RF4_TestAmount (TRUE when AmountSGD is less than 1.00). Do not change or sort the existing columns.
```
Click one cell in each new column and read the formula bar. RF3 should use COUNTIFS and SUMIFS on ClientID and Date. If a column holds typed values instead of formulas, ask Copilot to redo it with formulas.

### 6. Count what the rules caught
```text
EXCEL - ALLOW EDITING:
Add a column AnyRedFlag to PaymentRequests that is TRUE when any of RF1_PayeeChange, RF2_Over50k, RF3_Split or RF4_TestAmount is TRUE. Then on the Checks sheet, below the existing checks, add formulas counting TRUE in each RF column, in AnyRedFlag, and the number of requests in each Band.
```
Check against the policy: RF1 = 3, RF2 = 2, RF3 = 2, RF4 = 1, **AnyRedFlag = 6** (two requests break two rules each). Bands: 182 under SGD 10,000; 56 from SGD 10,000 to 50,000; 2 over SGD 50,000. The original four checks are unchanged.

### 7. Add rule V1 and see why it is not a red flag
```text
EXCEL - CHAT ONLY:
How many requests in PaymentRequests arrived by Email or Phone with AmountSGD over 10,000? List their RequestIDs and amounts. Under rule V1 in the PolicyPV202603 table, what must happen before each is processed?
```
You should get 13 requests. They are ordinary requests that need independent verification (a call to the number on file), not suspected fraud. Keep V1 separate from the red flags so the fraud queue stays short and real.

### 8. Record the six findings
Filter **AnyRedFlag** to TRUE. For each of the six rows, add a row to the `FraudFindings` table on the **Findings** sheet: RequestID, rule(s) broken, the evidence in one line (amount, channel, payee change, same-day pair), the recommended action from the Policy sheet, your name as Reviewer, and a Decision from the list. Ask Copilot to draft the evidence lines, then check every figure against the Requests row.
```text
EXCEL - CHAT ONLY:
For each PaymentRequests row where AnyRedFlag is TRUE, write one evidence line: RequestID, Date, ClientID, Type, AmountSGD to the cent, Channel, PayeeChanged, and which RF rules it breaks. For any RF3 pair, name the other request in the pair. Do not add opinions about the client.
```

### 9. Chart the queue for the CFO
```text
EXCEL - ALLOW EDITING:
On the Checks sheet, create a clustered column chart of the number of red flags by rule (RF1 to RF4) from your count formulas. Title it "6 of 240 June requests must stop: payee changes lead". Place it beside the checks.
```
Make sure the chart reads from the formula cells, not typed numbers.

## Check your work
- Checks sheet still shows 240 requests and SGD 2,061,105.71.
- `tblSynthetic` has 50 rows and every constraint check shows PASS.
- RF1 = 3, RF2 = 2, RF3 = 2, RF4 = 1, AnyRedFlag = **6**: PR-26017 (SGD 98,500.00, Email, payee changed), PR-26054 (SGD 45,200.00, Phone, payee changed), PR-26088 and PR-26089 (SGD 9,990.00 each, same client QFP-C12577, 30 June), PR-26131 (SGD 120,000.00, Adviser, payee changed), PR-26176 (SGD 0.01 top-up).
- Bands 182 / 56 / 2; V1 = 13 requests.
- `FraudFindings` has six rows, each with a rule, evidence, action, reviewer and decision.

## If something goes wrong
| What you see | What to do |
|---|---|
| Copilot says it cannot edit the workbook | Save the file to OneDrive and reopen it from there; switch the Copilot mode to **Allow editing**. |
| AnyRedFlag counts more than 6 | Open RF3: it must require the same ClientID **and** Date, an amount under 10,000 **and** a same-day total of 10,000 or more. A rule that ignores Date flags 11 rows instead of 2. |
| RF2 flags PR-26054 (SGD 45,200.00) | The test must be greater than 50,000, not 10,000 or 45,000. Read the formula bar. |
| Copilot "finds" clients whose ID has two different names | The synthetic generator reuses some client IDs. Treat it as a data-quality note; it is a red flag only alongside a rule, as with the PR-26088/26089 pair. |
| Synthetic values change on every recalculation | Copilot used random formulas. Ask: "Replace every formula in tblSynthetic with its current value." |
| The Checks totals changed | Copilot sorted or edited source rows. Undo (Ctrl+Z) or reopen from OneDrive version history. |

## Stretch
Ask Copilot to generate 30 synthetic payment requests that contain exactly two new red-flag patterns you design, then hand the sheet to a neighbour to see whether your rules catch them blind.

## Reflect
Which of the six would a model asked only to "find unusual payments" most likely miss, and why does the written rule catch it?
