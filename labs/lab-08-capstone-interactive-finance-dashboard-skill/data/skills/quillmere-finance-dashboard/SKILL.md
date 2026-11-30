---
name: quillmere-finance-dashboard
description: Use when I ask for a finance performance dashboard, a budget variance view or KPI tiles from a monthly P&L table with actual and budget columns (for example tblPnL). Plans first, builds Team and Month selectors with All, formula-backed KPI tiles and charts, a Variance sheet and a Checks sheet, and never edits the source table.
---

# Quillmere finance dashboard

Build a one-page interactive dashboard that a CFO can filter, and prove every number on it.

## Inspect before you touch anything
1. Find the P&L table (expected: tblPnL with columns month, team, category, line, actual, budget). Report its row count, the distinct teams, the distinct months and the sum of actual and of budget. If the table or a column is missing, stop and ask.
2. Read the Control sheet: reporting period, tax rate and the net profit control total. If there is no tax rate, ask for it. Never guess one.
3. Sign convention: revenue is positive and expenses are negative, so SUM(actual) is profit before tax. Net profit = profit before tax x (1 - tax rate).

## Plan first
4. Before editing, reply with a plan: the sheets you will create (Lists, Dash_Data, Variance, Checks), the cells you will use on Dashboard and every formula pattern. Wait for my approval.

## Preserve
5. Never change, sort, delete or retype any row of tblPnL or the Control sheet. Create or replace only Dashboard content below row 4, Lists, Dash_Data, Variance and Checks. On a rerun, replace your own outputs; never leave duplicate charts.

## Build
6. Selectors: Dashboard!B3 = Team, Dashboard!B4 = Month, each a data-validation dropdown from a Lists sheet whose first item is All. All means no filter. The two selections combine with AND.
7. Use one criteria pattern everywhere: IF(Dashboard!$B$3="All","*",Dashboard!$B$3) for team and the same for month inside SUMIFS on tblPnL. Use structured references, never fixed row ranges.
8. KPI tiles in row 7 with labels in row 6: B Revenue, C Expenses, D Net profit, E Variance vs budget (net profit actual minus net profit budget). Show a scope line in B8: the selected team and month.
9. Dash_Data: three formula-backed summaries that follow the selectors: net profit actual and budget by month (team filter), expenses by line as positive numbers (both filters), revenue actual and budget by team (month filter).
10. Three charts on Dashboard, each linked to Dash_Data: net profit by month actual vs budget (clustered column), expenses by line actual vs budget (bar), revenue by team actual vs budget (column). Titles say what the chart shows. Navy 1F2A44, teal 0F8B8D, gold C9A227, Arial.
11. Variance sheet, always full H1 scope (ignores the selectors): a table tblVariance with columns line, category, actual, budget, variance, variance_pct, one row per P&L line. variance must be a formula on the cleaned table, for example =SUMIFS(tblPnL[actual],tblPnL[line],[@line])-SUMIFS(tblPnL[budget],tblPnL[line],[@line]). Below it: variance by team, then profit before tax actual, budget and variance, the tax rate, net profit actual, budget and variance (each ROUND to 2 decimals), the control total from Control and a CHECK cell =IF(ABS(net profit actual - control total)<0.005,"PASS","FAIL").
12. Checks sheet: independent formulas (SUMPRODUCT on tblPnL, not the dashboard cells) for revenue, expenses, net profit and variance, plus the totals of each chart summary, each with a PASS/FAIL status.

## Verify before you finish
13. Set both selectors to All and compare with these baseline values for H1 FY2026. They are checks for this synthetic snapshot, not targets to type in:
   - tblPnL rows 246; revenue 12,187,878.64; expenses -10,523,098.75; profit before tax 1,664,779.89
   - net profit 1,381,767.31; budget net profit 1,771,689.64; variance -389,922.33
   - Team = Quill Digital, Month = All: revenue 832,650.84; expenses -1,676,796.21; net profit -700,640.66; variance -140,012.00
   - Team = All, Month = 2026-03: revenue 2,063,317.93; net profit 244,886.65; variance -44,638.32
14. Report each KPI value, each Checks status and the Variance CHECK result. If anything fails, say which and why; do not overwrite a formula with a typed number to make it pass.

## Boundaries
Do not invent causes for a variance. Label any explanation as a hypothesis for Finance to confirm. Do not email, share or publish the workbook.
