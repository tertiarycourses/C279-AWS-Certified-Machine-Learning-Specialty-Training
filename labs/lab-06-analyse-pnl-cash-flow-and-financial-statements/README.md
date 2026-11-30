# Lab 6: Analyse the P&L, Cash Flow and Financial Statements

**Topic 2 · Core Generative AI Models and Technologies · 60 minutes · Day 2 · v8.0 · 30 November 2026**

Quillmere's revenue grew 22.6% on last year, yet cash fell SGD 18,032.16 over the half. Daniel Rahman, the CFO, wants to know why before the board asks. You will use Copilot in Excel to cut the P&L by team, compare it with H1 FY2025, rebuild the cash flow from the balance sheet and compute four ratios, audit Copilot's formulas by hand, and install your first custom skill: a Pareto that shows three of seven cost lines carry 80.6% of SGD 10,523,098.75 of expenses.

**Learning outcome:** LO2: Evaluate and implement GAI technologies for the organisation.     **Maps to:** K1 · A2
**You will produce:** `Quillmere-H1-Analysis.xlsx` with sheets `PnL_Pivot` (with a Team slicer), `PY_Compare`, `CF_Check`, `Ratios`, `Pareto_Expense` and an `Audit` note, and the custom skill `quillmere-cost-pareto` installed in your OneDrive skills folder

## Before you start
- Excel for Microsoft 365 (desktop), signed in with your Copilot-licensed account.
- Download `data/Quillmere-H1-Financials.xlsx` and save it as `Quillmere-H1-Analysis.xlsx` in `Quillmere-Copilot-Finance/Lab-06/` on OneDrive. Turn **AutoSave** on.
- The workbook already holds the clean `tblGL` (identical to the Lab 5 checkpoint), so you can start even if Lab 5 is unfinished. It also holds `tblPY` (FY2025 actuals), `tblBS` (balance sheet) and `tblCF` (the reported cash flow).
- Net profit = profit before tax x (1 - 17%). Revenue is positive and expenses negative in every table.
- Download the folder `data/skills/quillmere-cost-pareto/` (one file, `SKILL.md`). Your Lab 5 Personalization still applies.

## Key ideas
- An LLM predicts plausible text, so a formula can look right and still point at the wrong range. Every generated formula gets the audit a colleague's formula would.
- The indirect cash flow starts at profit before tax, adds back non-cash items, adjusts for working capital, then tax paid. Each line traces to the balance sheet.
- A ratio is only as good as its definition. Write the definition next to the number.
- Ask for analysis in **Chat only** when you want an answer; switch to **Allow editing** when you want a sheet you can audit.
- A **slicer** is a visible filter button on a PivotTable or table. It filters what you see; formulas such as SUMIFS ignore it, which is why Lab 8's dashboard uses selector cells instead.
- **Skills** package a method. Built-in skills ship with Copilot (`@chart-design`, `@theme-design`, `@brandkit`, `@skill-builder`, as your tenant rolls them out); a **custom skill** is your own folder with a `SKILL.md` that you install once and call with `@`.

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

Now add a filter the CFO can click. Click inside the PivotTable, select **PivotTable Analyze > Insert Slicer**, tick **team** and **OK**. Click **Quill Digital** on the slicer: the grand total reads -844,145.37. Clear the slicer with the filter-clear icon at its top right before you go on.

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

### 7. Meet the built-in skills, then install your own
Ask Copilot what it already knows how to do.
```text
EXCEL - CHAT ONLY:
Which skills do you have for charts and formatting? For each one, say when I would use it. Then tell me whether a custom skill named quillmere-cost-pareto is installed.
```
Note the built-in skill names your tenant shows (for example `@chart-design`). Now install the custom one. In the Copilot pane open **Settings (...) > Manage plugins & skills > Custom skills**. Select **Create OneDrive folder** if offered, then **Open skills folder**. Upload the whole `quillmere-cost-pareto` folder (with its `SKILL.md`) into that folder. Back in Excel select **Refresh**, find `quillmere-cost-pareto` and switch it **on**. Type `@` in the prompt box: it should appear. No custom skills on your account? Paste the whole SKILL.md at the start of the next prompt instead and record "manual practice - native skill unavailable".

### 8. Run the Pareto on H1 expenses and check it
Switch to **Plan**, read the plan, then switch to **Allow editing** and approve it.
```text
EXCEL - PLAN:
@quillmere-cost-pareto Build a Pareto of H1 FY2026 expenses by account from tblGL on a new sheet Pareto_Expense. Population: category = Expense. Plan first.
```
Check the result against the table, not the chart: total expenses **10,523,098.75**; Adviser Remuneration **4,148,737.62** (39.43%), Staff Costs **3,286,231.61** (cumulative 70.65%), Technology and Licences **1,047,871.22** (cumulative **80.61%**). Three of seven lines pass 80%. The check cell must read PASS and the chart title must state that finding. A Pareto shows where cost sits, not why: Technology and Licences is third by size, yet it is the line that stepped up 17.2% in April.

### 9. Write the CFO's four-line answer, fact first, and save
```text
EXCEL - CHAT ONLY:
Using only CF_Check, Ratios and Pareto_Expense, write four lines for Daniel Rahman, CFO: why cash fell by 18,032.16 in H1 FY2026 although net profit was 1,381,767.31, and where expenses concentrate. Label each line FACT (a figure in the workbook) or HYPOTHESIS (needs confirming).
```
Paste the result into a new sheet **Audit** with your hand check from Step 6. The facts are there: tax paid 512,400.00 for FY2025, a 900,000.00 dividend and a 487,310.65 rise in receivables. Save the workbook. Screenshot CF_Check with the closing cash check visible as `Lab06-CashFlow-<lastname>.png`, and Pareto_Expense with its chart as `Lab06-Pareto-<lastname>.png`.

## Check your work
- PnL_Pivot grand total = profit before tax **1,664,779.89**; Quill Digital **-844,145.37**.
- PY_Compare: revenue **+22.6%** (9,939,957.45 to 12,187,878.64); net profit **399,683.95 to 1,381,767.31**.
- CF_Check: operating **1,398,467.84**; net change **-18,032.16**; closing cash **6,824,283.24** = tblBS.
- Ratios: **3.31**, **11.34%**, **13.19%**, **1.01**.
- Hand check: Private Wealth Technology and Licences **-269,564.49**.
- PnL_Pivot has a **team** slicer; Quill Digital on the slicer shows **-844,145.37**.
- Pareto_Expense: total **10,523,098.75**; three lines reach **80.61%**; check cell PASS; tblGL unchanged at 246 rows.

## If something goes wrong
| What you see | What to do |
|---|---|
| PY revenue 20,741,347.38 | Copilot used all of FY2025. Ask it to restrict tblPY to months 2025-01 to 2025-06. |
| Operating cash flow 229,387.42 too high | Tax paid used this year's charge (283,012.58) instead of the cash actually paid. Tax paid = opening payable 512,400.00 + charge - closing payable = 512,400.00. |
| Depreciation added back twice or not at all | The P&L line is negative. Add back its absolute value once; right-of-use depreciation is a separate 196,000.00. |
| Current ratio 2.18 | Lease Liabilities were counted as current. Use the class column of tblBS. |
| `quillmere-cost-pareto` does not appear after `@` | The folder name must equal `name:` in the front matter and the file must be `SKILL.md`, not `SKILL.md.txt`. Select **Refresh**. "Couldn't be loaded" means a front-matter error. |
| Pareto shows negative bars or ranks Depreciation first | The skill was not applied: expenses are negative in tblGL. Rerun with `@quillmere-cost-pareto` and "rank by the absolute amount". |

## Stretch
Run the same skill on a second population, `category = Revenue`, into `Pareto_Revenue`, and check that it replaces nothing on Pareto_Expense. Or ask Copilot for an advanced analysis with Python ("Enter advanced analysis mode") that charts monthly profit before tax by team, then check the June Private Wealth figure against PnL_Pivot.

## Reflect
Copilot produced a cash flow that balanced. What would you need to see before you signed it off for the board?
