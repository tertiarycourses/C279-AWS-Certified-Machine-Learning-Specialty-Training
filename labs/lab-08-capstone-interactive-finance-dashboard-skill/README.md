# Lab 8: Capstone: Interactive Finance Dashboard with a Custom Excel Skill

**Topic 2 · Core Generative AI Models and Technologies · 65 minutes · Day 2 · v8.0 · 30 November 2026**

Quillmere missed its H1 net profit budget by SGD 389,922.33. Technology and Licences alone ran SGD 183,871.22 over. Daniel Rahman wants a dashboard he can filter by team and month, and he wants it again every month without a 300-word brief. You will review and install a custom Excel skill, run it with one line, and prove every tile, chart and variance against the control total of SGD 1,381,767.31.

**Learning outcome:** LO2: Evaluate and implement GAI technologies for the organisation.     **Maps to:** K1 · A2
**You will produce:** the `quillmere-finance-dashboard` skill installed in your OneDrive skills folder, and `Quillmere-Dashboard.xlsx` with an interactive `Dashboard`, `Dash_Data`, `Variance`, `Checks` and `Lists` sheets, plus your Case Study Task 2 screenshot

## Before you start
- Excel for Microsoft 365 (desktop) with your Copilot-licensed account and OneDrive.
- Download `data/Quillmere-Dashboard-Starter.xlsx` and save it as `Quillmere-Dashboard.xlsx` in `Quillmere-Copilot-Finance/Lab-08/`, AutoSave on.
- Download the folder `data/skills/quillmere-finance-dashboard/` (it holds one file, `SKILL.md`), and `data/Quillmere-Late-Journals-SANDBOX.csv` for the refresh test.
- You installed a custom skill in Lab 6; the install route here is the same.
- The starter's `tblPnL` holds the same 246 cleaned rows you reconciled in Lab 5, with actual and budget. **Control** holds the 17% tax rate and the control totals.
- This is the **capstone** of Topic 2 and the evidence lab for **Case Study Task 2**.

## Key ideas
- A custom skill is a folder with a `SKILL.md` file: YAML front matter (`name`, `description`) that tells Copilot when to use it, then the method. You write the method once; every run follows it.
- A skill is an instruction set, not code. Review it like a procedure: what may it change, what must it preserve, how does it prove its numbers?
- Interactive means formula-driven: selectors feed SUMIFS, SUMIFS feed tiles and chart summaries, so one dropdown change moves every number. A slicer (Lab 6) filters a PivotTable's view; a selector cell drives formulas, so it can move a tile, a chart and a check together.
- Refresh means the source grows and every number follows. Structured references (`tblPnL[actual]`) expand with the table; a fixed range such as `E2:E247` silently stops at the old last row.
- The Variance sheet is your audit trail: variance = actual - budget by line, then net profit reconciled to the control total with a PASS cell.
- Agents act; skills guide. Today the skill guides Copilot inside one workbook. On Days 3 and 4 you build agents that act across systems, with a human approving.

## Steps
### 1. Review the skill before you trust it
Open `SKILL.md` in Notepad or TextEdit. Read it with a controller's eye and confirm four things: the front matter starts with `---` and has `name: quillmere-finance-dashboard`; it says **plan first**; it says **never change tblPnL or Control**; it lists baseline test values (net profit 1,381,767.31). Then ask Copilot for a second opinion.
```text
EXCEL - CHAT ONLY:
I will paste a SKILL.md below. Review it as a finance controller would: list what it may create or change, what it must never change, how it proves its numbers and any instruction that is ambiguous. Do not build anything.
[paste the whole SKILL.md here]
```
Note one change you would make. Do not edit the file yet.

### 2. Install the skill in Excel
In the Copilot pane open **Settings (...) > Manage plugins & skills > Custom skills** (newer builds label it **Manage plugins**). Select **Create OneDrive folder** if offered, then **Open skills folder**. In that OneDrive skills folder create a folder named exactly `quillmere-finance-dashboard` and upload `SKILL.md` into it (not `SKILL.md.txt`). Back in Excel select **Refresh** in **Custom skills** and turn the skill on. Type `@` in the prompt box: `quillmere-finance-dashboard` should appear.
No custom skills on your account? Use the fallback: paste the whole SKILL.md at the start of each prompt below instead of `@quillmere-finance-dashboard`, and record "manual practice - native skill unavailable" in your evidence checklist.

### 3. Let the skill inspect the starter
Open `Quillmere-Dashboard.xlsx`, choose **Chat only**.
```text
EXCEL - CHAT ONLY:
@quillmere-finance-dashboard Inspect this workbook. Confirm tblPnL, its row count, teams, months and the sums of actual and budget; read the tax rate and control totals on Control; confirm the selector cells Dashboard!B3 and B4 both read All. Report anything that does not match the skill before any edit.
```
Expect 246 rows, 4 teams, 6 months (2026-01 to 2026-06), SUM(actual) 1,664,779.89, SUM(budget) 2,134,565.83, tax 17%.

### 4. Run the skill in Plan mode
Switch to **Plan**.
```text
EXCEL - PLAN:
@quillmere-finance-dashboard Build the H1 FY2026 performance dashboard for Quillmere: Team and Month selectors with All, KPI tiles for revenue, expenses, net profit and variance vs budget, three linked charts, a Variance sheet and a Checks sheet. Keep tblPnL and Control unchanged.
```
Read the plan. It must name Lists, Dash_Data, Variance and Checks, use the IF(...="All","*",...) criteria pattern, and leave tblPnL alone. Approve it.

### 5. Build, then watch the numbers
Switch to **Allow editing** and let Copilot carry out the approved plan. When it finishes, set both selectors to **All** and read the tiles: revenue **12,187,878.64**, expenses **-10,523,098.75**, net profit **1,381,767.31**, variance **-389,922.33**. Click each tile: the formula bar must show SUMIFS on tblPnL, never a typed number.

### 6. Prove the selectors drive everything
Pick **Quill Digital** in B3 and leave B4 on All. Tiles: revenue **832,650.84**, expenses **-1,676,796.21**, net profit **-700,640.66**, variance **-140,012.00**. Then set B3 to **All** and B4 to **2026-03**: revenue **2,063,317.93**, net profit **244,886.65**, variance **-44,638.32**. All three charts must change with each selection.
```text
EXCEL - CHAT ONLY:
@quillmere-finance-dashboard With Team = Quill Digital and Month = All, list each KPI tile value and the totals of the three chart summaries on Dash_Data. Which of them should change when I change Month, and which should not?
```
Reset both selectors to **All**.

### 7. Inspect the Variance sheet: the Case Study evidence
Open **Variance**. Click any cell in the `variance` column of tblVariance. The formula bar should read like:
`=SUMIFS(tblPnL[actual],tblPnL[line],[@line])-SUMIFS(tblPnL[budget],tblPnL[line],[@line])`
Check three lines: Technology and Licences **-183,871.22**, Insurance Commissions **-140,729.60**, Marketing **-111,171.96**; Investment Platform Fees **+75,453.98**. Below the table: profit before tax variance **-469,785.94**, net profit actual **1,381,767.31**, budget **1,771,689.64**, variance **-389,922.33**, and the CHECK cell reading **PASS** against Control.
```text
EXCEL - CHAT ONLY:
@quillmere-finance-dashboard Explain the variance formula in tblVariance and the CHECK cell on the Variance sheet. Then list the three most adverse lines with their variance. For Insurance Commissions, say whether the workbook contains the cause; if it does not, say "to be confirmed".
```
The workbook does not explain Insurance Commissions: Copilot must say so, not invent a reason.

### 8. Refresh test: append two late journals in a sandbox copy
Open **Checks**: every row must read PASS with both selectors on All. Now prove the dashboard follows its source. Select **File > Save a copy** and save `Quillmere-Dashboard-Refresh-Test.xlsx`; open that copy and keep your real dashboard closed. In the copy, click the last row of tblPnL, press **Tab** at its last cell to add a row, and type the two rows of `Quillmere-Late-Journals-SANDBOX.csv` (2026-06, Quill Digital, Expense, Technology and Licences, -12500, 0; and 2026-06, Private Wealth, Revenue, Investment Platform Fees, 4200, 0). Set both selectors to **All**.
```text
EXCEL - CHAT ONLY:
@quillmere-finance-dashboard This is a sandbox copy with two late journals appended to tblPnL. Report the four KPI tiles, the Checks statuses and the Variance CHECK. Explain why the Checks still pass while the Variance CHECK does not.
```
Expect revenue **12,192,078.64**, expenses **-10,535,598.75**, net profit **1,374,878.31**, variance **-396,811.33**; Quill Digital net profit **-711,015.66**. Every Checks row stays PASS (the dashboard agrees with its table) and the Variance CHECK turns **FAIL** (the table no longer agrees with the approved control total of 1,381,767.31). That FAIL is the control working: a late journal needs approval and a new control total before it reaches the board. Close the sandbox; your real dashboard still has 246 rows.

### 9. Improve the skill once
Apply the change you noted in Step 1 (for example, "add a scope line naming the selected team and month under every chart title"). Save the edited `SKILL.md` in the same OneDrive skills folder, select **Refresh** in **Custom skills**, and rerun only the part you changed.
```text
EXCEL - ALLOW EDITING:
@quillmere-finance-dashboard Apply the updated skill to the existing dashboard. Replace only the outputs the change affects; do not create duplicate charts or sheets.
```

### 10. Capture the evidence and save
Set both selectors to **All**, save, and take the Case Study screenshot described below.

## Check your work
- Tiles at All/All: revenue **12,187,878.64**; expenses **-10,523,098.75**; net profit **1,381,767.31**; variance **-389,922.33**.
- Quill Digital / All: net profit **-700,640.66**; All / 2026-03: net profit **244,886.65**.
- Variance sheet: line variances sum to **-469,785.94** (profit before tax); net profit budget **1,771,689.64**; CHECK **PASS**.
- Checks sheet: every row PASS; tblPnL still **246** rows and unchanged.
- The skill shows in **Custom skills** (or your checklist records the manual-practice fallback).
- Refresh sandbox: net profit **1,374,878.31**, Checks PASS, Variance CHECK **FAIL**; the real `Quillmere-Dashboard.xlsx` untouched at 246 rows.

## If something goes wrong
| What you see | What to do |
|---|---|
| The skill does not appear after `@` | Check the folder name equals `name:` in the front matter, the file is `SKILL.md` not `SKILL.md.txt`, and it sits in the skills folder opened from Excel. Select **Refresh**. Still missing: use the paste fallback. |
| Net profit tile shows 1,664,779.89 | The tile is profit before tax. Ask Copilot to multiply by (1 - Control tax rate). |
| A selector changes nothing | The formulas use the selector text directly, so "All" matches no row, or a chart reads a static range. Ask for the IF(B3="All","*",B3) criteria pattern and for charts linked to Dash_Data. |
| Team net profits add to 1,381,767.30 | One-cent rounding across four teams. The CHECK uses the unrounded total; leave it. |
| Variance column shows typed values | Rebuild it as SUMIFS(actual) - SUMIFS(budget) on tblPnL. Typed numbers fail Case Study Task 2. |
| Copilot edited tblPnL | Undo, then rerun Step 5. The skill forbids it; tell the trainer if it happens twice. |
| In the sandbox, a tile does not move after the two new rows | That formula uses a fixed range, not tblPnL. Ask Copilot to rewrite it with structured references, then fix the same rule in the skill. Check the new rows sit inside the table (the table's blue border includes them). |
| You appended the rows to the real dashboard | Undo, or restore from **File > Info > Version History**. The Case Study screenshot must reconcile to 1,381,767.31. |

## Stretch
Ask Copilot to add a fifth tile, "Technology and Licences vs budget", that follows both selectors, then add it to the skill and the Checks sheet. At All/All it must read -183,871.22.

## Reflect
Your skill now builds the dashboard in one line. Which step in it would you never let Copilot skip, and why?

## Case Study evidence
**Case Study Task 2 (A2).** Take ONE screenshot of your Lab 8 **Variance** sheet with:
- a cell in the `variance` column selected, so the **formula bar shows your variance formula** (SUMIFS on tblPnL, not a typed number);
- the **CHECK** cell visible, reconciling **net profit to SGD 1,381,767.31** and showing **PASS**.

Save it as `CS-Task-2-<lastname>.png` and paste it into the Case Study paper. The cleaned table behind it comes from Lab 5.
