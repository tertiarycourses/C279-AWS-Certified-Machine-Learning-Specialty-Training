# Lab 7: Build a Driver-Based Financial Model and Scenarios

**Topic 2 · Core Generative AI Models and Technologies · 50 minutes · Day 2 · v8.0 · 30 November 2026**

If markets fall 10% and advice revenue per adviser slips 8%, Quillmere's H2 net profit drops from SGD 1,379,005.00 to SGD 572,685.28. Priya Nair, Finance Manager (FP&A), needs that number before the board meets, with every assumption on one sheet the CFO can challenge. You will have Copilot in Excel build the H2 FY2026 driver model, three scenarios, a sensitivity grid and the cash impact.

**Learning outcome:** LO2: Evaluate and implement GAI technologies for the organisation.     **Maps to:** K1 · A2
**You will produce:** `Quillmere-H2-Model.xlsx` with sheets `Inputs`, `Model` (Base, Upside, Downside), `Sensitivity` and `Checks`

## Before you start
- Excel for Microsoft 365 (desktop) with your Copilot-licensed account.
- Download `data/Quillmere-Drivers-Starter.xlsx`, save it as `Quillmere-H2-Model.xlsx` in `Quillmere-Copilot-Finance/Lab-07/` on OneDrive, AutoSave on.
- The starter holds `tblDrivers` (advisers, clients and AUM by team and month), `tblPnL` (H1 actual and budget) and `tblCashBase` (closing cash and H1 cash items). **Inputs** is empty.
- Behind? `data/checkpoints/Quillmere-H2-Model-Checkpoint.xlsx` is a reference build of Inputs, Model and Sensitivity. Compare with it after you finish.

## Key ideas
- A driver model computes revenue from things you can manage: advisers x advice revenue per adviser, plus AUM x platform fee rate.
- Every assumption lives once, on Inputs. Calculations point at Inputs; a typed number inside a calculation is a defect.
- Copilot is fast at building structure and formulas. You decide the assumptions and you own them.
- A scenario changes a few levers at once; a sensitivity grid moves two levers across a range so you see where profit breaks.

## Steps
### 1. Let Copilot read the drivers first
Open `Quillmere-H2-Model.xlsx`, open **Home > Copilot**, choose **Chat only**.
```text
EXCEL - CHAT ONLY:
Summarise tblDrivers by team: advisers in January and June 2026, AUM in June 2026 (SGD m) and H1 revenue. Then, from tblPnL, give each team's H1 Investment Platform Fees and the H1 total of its other revenue lines. Do not change anything.
```
Advisers: 54 in January, 55 in June (Retail Planning 26 to 27). June AUM: Retail Planning 222.4, Private Wealth 610.4, Corporate Benefits 26.3, Quill Digital 84.5 (SGD m).

### 2. Plan the model before it is built
Switch to **Plan**.
```text
EXCEL - PLAN:
Plan an H2 FY2026 (July to December, 6 months) driver model in this workbook. Sheets: Inputs, Model, Sensitivity, Checks. Revenue by team = advisers x advice revenue per adviser per month x 6, plus June AUM x 1,000,000 x platform fee rate per month x 6. Costs: adviser remuneration as a % of revenue; Technology and Licences; other operating costs; tax 17%. All assumptions on Inputs only; every other sheet references Inputs. Do not edit tblDrivers, tblPnL or tblCashBase.
```
Approve the plan only when it keeps all assumptions on Inputs and leaves the three tables untouched.

### 3. Build Inputs: drivers by formula, levers typed once
Switch to **Allow editing**.
```text
EXCEL - ALLOW EDITING:
On Inputs, build a team table (rows Retail Planning, Private Wealth, Corporate Benefits, Quill Digital) with formulas, not typed values: Advisers = June 2026 advisers from tblDrivers; Advice revenue per adviser per month = H1 team revenue excluding Investment Platform Fees / H1 sum of the team's monthly advisers; AUM = June 2026 aum_sgd_m; Platform fee rate per month = H1 team Investment Platform Fees / (H1 sum of monthly aum_sgd_m x 1,000,000). Below it, with formulas: adviser remuneration % = H1 Adviser Remuneration / H1 revenue; Technology and Licences H2 = 2 x the April to June actual; other operating costs H2 = H1 actual of Staff Costs, Rent and Occupancy, Marketing, Compliance and Professional Fees and Depreciation (as positives); depreciation and right-of-use depreciation add-backs, capex, lease principal and closing cash from tblPnL and tblCashBase. Typed: tax rate 17%, months 6.
```
Check advice revenue per adviser: Retail Planning 20,092.94; Private Wealth 28,905.10; Corporate Benefits 36,754.47; Quill Digital 15,458.07. Platform fee rate is about 0.07% a month (about 0.9% a year). Adviser remuneration 34.04%; Technology and Licences H2 1,130,724.30 (the April step-up of 17.2% is now in the run rate); other operating costs 5,326,489.91.

### 4. Add the scenario levers
```text
EXCEL - ALLOW EDITING:
On Inputs, add a scenario table with columns Base, Upside, Downside and these typed levers, shaded as assumptions: Advice revenue per adviser change 0%, +5%, -8%; AUM change vs June 2026 0%, +5%, -10%; Retail Planning adviser change 0, +2, -1; Operating cost change (Technology and Licences and other operating costs) 0%, 0%, +3%.
```
These are your assumptions, not data. Label them as such in a note next to the table.

### 5. Build the Model sheet for all three scenarios side by side
```text
EXCEL - ALLOW EDITING:
Create sheet Model with columns Line, Base, Upside, Downside. Rows: advice revenue by team (adding the Retail Planning adviser change), platform fees by team, total revenue, adviser remuneration, Technology and Licences, other operating costs, profit before tax, tax, net profit, add back depreciation including right-of-use, less capex and lease principal, H2 cash impact, indicative closing cash 31 Dec 2026 = closing cash 30 Jun 2026 + H2 cash impact. Every formula must reference Inputs; no typed numbers. Costs are negative.
```
Base: total revenue 12,308,443.88; profit before tax 1,661,451.81; net profit 1,379,005.00; cash impact 1,292,397.15; closing cash 8,116,680.39.

### 6. Add a sensitivity grid
```text
EXCEL - ALLOW EDITING:
Create sheet Sensitivity: a 5 x 5 grid of H2 net profit at Base headcount and costs. Rows: advice revenue per adviser change -10%, -5%, 0%, +5%, +10%. Columns: AUM change -10%, -5%, 0%, +5%, +10%. Each cell is a formula built from the Base advice revenue and platform fees on Model and the cost and tax assumptions on Inputs. Colour cells below 1,000,000 amber.
```
The centre cell must equal Base net profit 1,379,005.00. Corners: 705,155.72 (both -10%) and 2,052,854.28 (both +10%).

### 7. Audit the model for hard-coded numbers
```text
EXCEL - CHAT ONLY:
Review the Model and Sensitivity sheets. List every formula that contains a typed number other than 0, 1 or 1,000,000, every cell that does not reference Inputs or another Model cell, and any circular reference. Then explain the Retail Planning advice revenue formula for the Downside column step by step.
```
Fix anything it finds by moving the number to Inputs. Then check one cell by hand: Base Quill Digital advice revenue = 5 x 15,458.07 x 6 = 463,742.10 (Copilot's unrounded result is 463,741.97).

### 8. Add Checks, then save
```text
EXCEL - ALLOW EDITING:
Add a sheet Checks with formulas: Base revenue minus H1 revenue from tblPnL (show the difference, not a pass/fail); centre cell of Sensitivity minus Base net profit on Model (must be 0); sum of team advice revenue rows minus the Advice revenue total for each scenario (must be 0).
```
Save. Screenshot Model with all three scenarios visible as `Lab07-Scenarios-<lastname>.png`.

## Check your work
- Base H2: revenue **12,308,443.88**, net profit **1,379,005.00**, closing cash **8,116,680.39**.
- Upside: net profit **1,854,532.94**, closing cash **8,592,208.33**.
- Downside: net profit **572,685.28**, closing cash **7,310,360.67**.
- Sensitivity centre **1,379,005.00**; corners **705,155.72** and **2,052,854.28**.
- Inputs is the only sheet with typed assumptions; Copilot's audit in Step 7 finds none elsewhere.

## If something goes wrong
| What you see | What to do |
|---|---|
| Base revenue about 2,000,000 | The model forecast one month, not six. Point the formulas at the months cell on Inputs. |
| Platform fees about 12 times too high | An annual fee rate was used with monthly maths. Use the per-month rate from Step 3. |
| Upside equals Base | The Model formulas reference the Base lever column for every scenario. Ask Copilot to point each column at its own lever column. |
| Sensitivity centre differs from Base by a few dollars | Rounded inputs were typed into the grid. Rebuild the grid from Model and Inputs cells. |

## Stretch
Add a fourth scenario, "Licence freeze", where Technology and Licences H2 returns to 2 x the January to March actual. Ask Copilot how much H2 net profit improves, and check it by hand.

## Reflect
Which single lever on Inputs moves H2 net profit most, and who at Quillmere should own that assumption?
