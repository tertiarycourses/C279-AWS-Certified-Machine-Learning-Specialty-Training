# Lab 5: Clean and Structure the P&L in Excel

**Topic 2 · Core Generative AI Models and Technologies · 50 minutes · Day 1 · v7.1 · 30 November 2026**

Six duplicate rows sit in Quillmere's H1 ledger extract. Leave them in and profit before tax reads SGD 2,070,998.33 instead of SGD 1,664,779.89: a 24.4% overstatement on the CFO's board pack. You will make Copilot in Excel find every fault, build one clean table and prove it to the cent against the trial balance.

This lab is the **clean half of Case Study Task 2**. The tblGL you reconcile here is the cleaned data behind the Lab 8 Variance sheet you screenshot for the Case Study.

**Learning outcome:** LO2: Evaluate and implement GAI technologies for the organisation.     **Maps to:** K1 · A2
**You will produce:** `Quillmere-GL-Clean.xlsx` with table `tblGL` (246 rows, typed columns) on `GL_Clean`, a `Removed` sheet and a `Checks` sheet that passes every row

## Before you start
- Sign in to Excel for Microsoft 365 (desktop) with the Copilot-licensed account your trainer assigned (see `labs/TENANT-RESOURCES.md`).
- Download `data/Quillmere-GL-Raw.xlsx` and save it as `Quillmere-GL-Clean.xlsx` in your OneDrive folder `Quillmere-Copilot-Finance/Lab-05/`. Turn **AutoSave** on. Copilot edits only files in OneDrive or SharePoint.
- Check **Formulas > Calculation Options** is **Automatic**.
- Behind? `data/checkpoints/Quillmere-GL-Clean-Checkpoint.xlsx` is a finished clean. Study it, then do the lab; never submit it as your own work.

## Key ideas
- Copilot in Excel is a large language model (LLM) that reads your table headers and values as tokens. Clear headers and one table per dataset give it the context it needs.
- The LLM writes the steps and formulas; Excel's calculation engine does the arithmetic. You verify the numbers, not the prose.
- Copilot has three modes: **Allow editing** (it changes the workbook), **Plan** (it proposes steps for you to approve) and **Chat only** (it reads and answers, nothing changes).
- Clean data is typed data: dates as dates, amounts as numbers, one spelling per team. Every fix must be explainable to an auditor.

## Steps
### 1. Open the raw extract and meet the faults
Open `Quillmere-GL-Clean.xlsx` from OneDrive in Excel desktop. Read the **Read Me** sheet, then click inside table `tblGLRaw` on **GL_Raw**. Open Copilot from **Home > Copilot** (or the Copilot icon at the lower right). Open the mode menu in the Copilot pane and choose **Chat only**.
```text
EXCEL - CHAT ONLY:
Profile table tblGLRaw on the GL_Raw sheet without changing anything. Report: the row count; how many rows are exact duplicates of another row; how many rows have a blank amount_sgd; how many period values use a slash instead of a dash; how many team values have extra spaces or are all capitals; how many amount_sgd values contain a comma or the text "SGD". List the entry_id of each problem row.
```
Copilot should find 255 rows, 6 exact duplicates (QFP-GL-00005, 00042, 00098, 00134, 00173, 00206), 3 blank-amount memo rows (QFP-MEMO-001 to 003), 12 slash periods and 15 padded capital team names. Write the counts down; you prove them later.

### 2. Ask for a plan before any edit
Switch the mode menu to **Plan**. If **@clean-data** appears when you type @ (a built-in skill rolling out to tenants), you may start the prompt with it; the prompt works without it.
```text
EXCEL - PLAN:
Plan how to clean tblGLRaw into a new table named tblGL on a new sheet GL_Clean. Keep GL_Raw and Control unchanged. Rules: remove the 3 memo rows with no amount and the 6 exact duplicates (keep the first copy); convert period to a real Excel date on the first day of the month, formatted yyyy-mm; trim team names and use Title Case; convert amount_sgd to a number by removing "SGD " and thousands separators, keeping the minus sign; keep the columns entry_id, period, team, category, account, amount_sgd, source; sort by entry_id. Copy every removed row to a sheet named Removed with a reason column.
```
Read the plan line by line. Reject it if it deletes rows from GL_Raw, changes any sign, or rounds amounts. Approve it only when it matches the rules.

### 3. Let Copilot build tblGL
Switch to **Allow editing** and run the plan (or send the prompt below). Watch the pane: Copilot shows each step as it changes the workbook.
```text
EXCEL - ALLOW EDITING:
Carry out the approved plan. Create sheet GL_Clean with one Excel table named tblGL that has 246 data rows and the columns entry_id, period, team, category, account, amount_sgd, source. period must be a date, amount_sgd must be a number formatted #,##0.00, and team must be one of Retail Planning, Private Wealth, Corporate Benefits or Quill Digital. Put the 9 removed rows on a sheet named Removed with a reason column. Do not edit GL_Raw or Control.
```
You should see a new **GL_Clean** sheet with tblGL and a **Removed** sheet with 9 rows.

### 4. Prove the columns are typed
Click any amount in tblGL. The formula bar shows a number with no "SGD" and no comma; the cell aligns right. Click a period: the formula bar shows a date (for example 1/3/2026, in your regional date format), not the text 2026/03. Then ask Copilot to confirm.
```text
EXCEL - CHAT ONLY:
In tblGL, how many amount_sgd values are stored as text, how many period values are not dates, and how many distinct team names are there? List any team name that is not exactly Retail Planning, Private Wealth, Corporate Benefits or Quill Digital.
```
The answers must be 0, 0 and 4, with no stray names.

### 5. Build a Checks sheet of live formulas
A reconciliation is only evidence if it recalculates. Ask Copilot to compare tblGL with the trial-balance figures on **Control**.
```text
EXCEL - ALLOW EDITING:
Add a sheet named Checks. In rows 5 to 9 put these checks with columns Check, tblGL, Control, Difference, Status: row count of tblGL against Control!B5; revenue = SUMIFS of tblGL[amount_sgd] where category is Revenue against Control!B6; expenses = SUMIFS where category is Expense against Control!B7; profit before tax = SUM(tblGL[amount_sgd]) against Control!B8; number of unique entry_id values against Control!B5. Difference = tblGL minus Control. Status = PASS when the absolute difference is below 0.005, otherwise FAIL. Use formulas only, no typed results.
```
Every Status must read PASS. Click each tblGL cell and read its formula in the formula bar: it must point at tblGL, not at typed numbers.

### 6. Audit one removal by hand
Copilot's word is not evidence. Filter **GL_Raw** column entry_id for `QFP-GL-00098`. You should see two identical rows (period 2026/03, Private Wealth, Technology and Licences, -40309.93). Check that tblGL holds exactly one QFP-GL-00098 with period 2026-03 and amount -40,309.93, and that **Removed** shows the second copy with the reason "exact duplicate".

### 7. Ask Copilot to explain what it did, for the audit file
```text
EXCEL - CHAT ONLY:
Write a five-line audit note for Marcus Tay, Financial Controller, describing how tblGL was produced from tblGLRaw: what was removed and why, what was converted, and how the result reconciles to the Control sheet. Use only figures that appear in the Checks sheet and the Removed sheet.
```
Paste the note into cell A20 of **Checks**. Delete any sentence that quotes a number you cannot find on Checks or Removed.

### 8. Save and name the evidence
Save the workbook (AutoSave keeps it in `Quillmere-Copilot-Finance/Lab-05/`). Take a screenshot of the Checks sheet showing every PASS and save it as `Lab05-Checks-<lastname>.png`. Lab 8 uses the same cleaned data for the Case Study Task 2 Variance sheet.

## Check your work
- tblGL has **246** rows; Removed has **9** (6 duplicates + 3 memo rows); GL_Raw still has **255**.
- Revenue **SGD 12,187,878.64**, expenses **SGD -10,523,098.75**, profit before tax **SGD 1,664,779.89**: all PASS.
- 0 amounts stored as text, 0 periods stored as text, exactly 4 team names.
- QFP-GL-00098 appears once in tblGL, once in Removed.
- If the duplicates had stayed in, SUM(amount_sgd) would read SGD 2,070,998.33: the six duplicates net to SGD 406,218.44.

## If something goes wrong
| What you see | What to do |
|---|---|
| Copilot is greyed out or says it cannot edit | The file is not in OneDrive or AutoSave is off. Save it to `Quillmere-Copilot-Finance/Lab-05/`, turn AutoSave on, reopen Copilot. |
| Row count is 249 or 252 | Duplicates were matched on entry_id only after a format change, or not removed. Ask Copilot to remove rows that are identical across all seven columns of tblGLRaw, keeping the first. |
| Profit before tax is out by a round amount such as 188,376.91 | An "SGD 188,376.91" value lost its digits or sign. Filter tblGL for that entry_id, compare it with GL_Raw and ask Copilot to reconvert that row. |
| period shows 46023 | The date is right but unformatted. Ask Copilot to format tblGL[period] as yyyy-mm. |
| Copilot changed GL_Raw | Use **Undo** in the Copilot pane or the file version history, then repeat Step 3 with "Do not edit GL_Raw" at the start of the prompt. |

## Stretch
Ask Copilot to add a column `month_key` to tblGL that holds the period as text `yyyy-mm`, then prove with a Checks row that SUMIFS by month_key for 2026-03 gives SGD 295,044.16 of profit before tax.

## Reflect
Which of the five faults would a PivotTable have hidden from you, and which one would have changed the board's profit figure?
