# Lab 6: Analyse the P&L, Cash Flow and Financial Statements

**Topic 2 · Core Generative AI Models and Technologies · 60 minutes · Day 2 · v7.0 · 30 November 2026**

Quillmere's revenue grew 22.6% on last year, yet cash fell SGD 18,032.16 over the half. Daniel Rahman, the CFO, wants to know why before the board asks. You will use Copilot in Excel to cut the P&L by team, compare it with H1 FY2025, rebuild the cash flow from the balance sheet and compute four ratios, then audit Copilot's formulas by hand.

**Learning outcome:** LO2: Evaluate and implement GAI technologies for the organisation.     **Maps to:** K1 · A2
**You will produce:** `Quillmere-H1-Analysis.xlsx` with sheets `PnL_Pivot`, `PY_Compare`, `CF_Check`, `Ratios` and an `Audit` note

## Before you start
- Excel for Microsoft 365 (desktop), signed in with your Copilot-licensed account.
- Download `data/Quillmere-H1-Financials.xlsx` and save it as `Quillmere-H1-Analysis.xlsx` in `Quillmere-Copilot-Finance/Lab-06/` on OneDrive. Turn **AutoSave** on.
- The workbook already holds the clean `tblGL` (identical to the Lab 5 checkpoint), so you can start even if Lab 5 is unfinished. It also holds `tblPY` (FY2025 actuals), `tblBS` (balance sheet) and `tblCF` (the reported cash flow).
- Net profit = profit before tax x (1 - 17%). Revenue is positive and expenses negative in every table.

## Key ideas
- An LLM predicts plausible text, so a formula can look right and still point at the wrong range. Every generated formula gets the audit a colleague's formula would.
- The indirect cash flow starts at profit before tax, adds back non-cash items, adjusts for working capital, then tax paid. Each line traces to the balance sheet.
- A ratio is only as good as its definition. Write the definition next to the number.
- Ask for analysis in **Chat only** when you want an answer; switch to **Allow editing** when you want a sheet you can audit.

## Steps
### 1. Orient Copilot on the four tables
Open `Quillmere-H1-Analysis.xlsx`. Open **Home > Copilot** and choose **Chat only** in the mode menu.
```text
EXCEL - CHAT ONLY:
List the Excel tables in this workbook with their sheet, row count and columns. For tblGL, give the sum of amount_sgd by category. For tblBS, confirm total assets equal total liabilities plus equity at both dates. Do not change anything.
```
Expect tblGL 246 rows (revenue 12,187,878.64; expenses -10,523,098.75), tblPY 492 rows, tblBS 11 rows, tblCF 11 rows, and a balanced balance sheet: assets 16,111,682.19 = liabilities 5,391,269.88 + equity 10,720,412.31 at 30 Jun 2026.

### 2. Cut the P&L by team and line with a PivotTable
Switch to **Allow editing**.
```text
EXCEL - ALLOW EDITING:
Create a PivotTable from tblGL on a new sheet named PnL_Pivot. Rows: category, then account. Columns: team. Values: sum of amount_sgd formatted #,##0.00. Show grand totals for rows and columns. Sort revenue accounts largest first. Then add a profit before tax row below the PivotTable that references the grand total.
```
Read the team column totals: Retail Planning 870,992.35, Private Wealth 1,285,550.21, Corporate Benefits 352,382.70, Quill Digital -844,145.37. Quill Digital loses money; the other three carry it.

### 3. Compare with H1 FY2025
```text
EXCEL - ALLOW EDITING:
Add a sheet PY_Compare. For each account in tblGL, show H1 FY2026 actual (sum of tblGL[amount_sgd]), H1 FY2025 actual (sum of tblPY[actual] for months 2025-01 to 2025-06 only), the change in SGD and the change in %. Add totals for revenue, expenses and profit before tax, then net profit at 17% tax for both years. Use SUMIFS or SUMPRODUCT formulas on the tables, never typed numbers.
```
Check: revenue 9,939,957.45 to 12,187,878.64 (+22.6%); expenses -9,458,410.52 to -10,523,098.75 (+11.3%); net profit 399,683.95 to 1,381,767.31. If Copilot summed all twelve FY2025 months, revenue PY will read 20,741,347.38: send it back.

### 4. Rebuild the cash flow from the balance sheet
```text
EXCEL - ALLOW EDITING:
Add a sheet CF_Check that rebuilds the H1 FY2026 indirect cash flow with formulas. Operating: profit before tax from tblGL; add back depreciation (tblGL account Depreciation, as a positive); add back right-of-use depreciation (fall in Right-of-Use Assets in tblBS); subtract the increase in receivables and prepayments; add the increase in both payables lines; subtract income tax paid = opening Income Tax Payable + tax charge at 17% - closing Income Tax Payable. Investing: capex = closing minus opening plant, equipment and software plus depreciation. Financing: dividend = opening retained earnings + net profit - closing retained earnings; lease principal = fall in Lease Liabilities. Then net change in cash, opening cash, closing cash, and a check against tblBS closing cash and against each tblCF section total.
```
You should land on operating cash flow 1,398,467.84, investing -318,500.00, financing -1,098,000.00 (dividend 900,000.00 and lease principal 198,000.00), net change -18,032.16 and closing cash 6,824,283.24. Every check cell must show 0.00 difference.

### 5. Compute four ratios with their definitions
```text
EXCEL - ALLOW EDITING:
Add a sheet Ratios with columns Ratio, Definition, Formula result, Comment. Current ratio = current assets / current liabilities at 30 Jun 2026 using the class column of tblBS. Net margin = net profit / revenue. Return on equity (H1, not annualised) = net profit / average of opening and closing equity. Operating cash conversion = operating cash flow from CF_Check / net profit. Leave Comment blank.
```
Expect current ratio 3.31 (11,778,074.34 / 3,553,269.88), net margin 11.34%, ROE 13.19%, operating cash conversion 1.01.

### 6. Audit Copilot's formulas
Click the operating cash flow cell on CF_Check and ask Copilot to explain it.
```text
EXCEL - CHAT ONLY:
Explain the formula in the operating cash flow cell on CF_Check step by step. Which cells and table columns does it use? Are any references hard-coded numbers or fixed ranges that would break if tblGL grew? Then explain how income tax paid was calculated.
```
Now check one number yourself: on **GL_Clean**, filter tblGL to team **Private Wealth** and account **Technology and Licences**, select the six amounts and read the status bar sum. It must be -269,564.49 and match the PnL_Pivot cell. Use **Formulas > Trace Precedents** on the tax-paid cell to see its inputs.

### 7. Write the CFO's four-line answer, fact first
```text
EXCEL - CHAT ONLY:
Using only CF_Check and Ratios, write four lines for Daniel Rahman, CFO: why cash fell by 18,032.16 in H1 FY2026 although net profit was 1,381,767.31. Label each line FACT (a figure in the workbook) or HYPOTHESIS (needs confirming).
```
Paste the result into a new sheet **Audit** with your hand check from Step 6. The facts are there: tax paid 512,400.00 for FY2025, a 900,000.00 dividend and a 487,310.65 rise in receivables.

### 8. Save
Save the workbook. Screenshot CF_Check with the closing cash check visible as `Lab06-CashFlow-<lastname>.png`.

## Check your work
- PnL_Pivot grand total = profit before tax **1,664,779.89**; Quill Digital **-844,145.37**.
- PY_Compare: revenue **+22.6%** (9,939,957.45 to 12,187,878.64); net profit **399,683.95 to 1,381,767.31**.
- CF_Check: operating **1,398,467.84**; net change **-18,032.16**; closing cash **6,824,283.24** = tblBS.
- Ratios: **3.31**, **11.34%**, **13.19%**, **1.01**.
- Hand check: Private Wealth Technology and Licences **-269,564.49**.

## If something goes wrong
| What you see | What to do |
|---|---|
| PY revenue 20,741,347.38 | Copilot used all of FY2025. Ask it to restrict tblPY to months 2025-01 to 2025-06. |
| Operating cash flow 229,387.42 too high | Tax paid used this year's charge (283,012.58) instead of the cash actually paid. Tax paid = opening payable 512,400.00 + charge - closing payable = 512,400.00. |
| Depreciation added back twice or not at all | The P&L line is negative. Add back its absolute value once; right-of-use depreciation is a separate 196,000.00. |
| Current ratio 2.18 | Lease Liabilities were counted as current. Use the class column of tblBS. |

## Stretch
Ask Copilot for an advanced analysis with Python ("Enter advanced analysis mode") that charts monthly profit before tax by team, then check the June Private Wealth figure against PnL_Pivot.

## Reflect
Copilot produced a cash flow that balanced. What would you need to see before you signed it off for the board?
