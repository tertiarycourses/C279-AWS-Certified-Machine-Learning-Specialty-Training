---
name: quillmere-cost-pareto
description: Use when I ask where cost or variance concentrates, for a Pareto chart, or which few lines explain most of a total, from an Excel table of ledger amounts (for example tblGL with account, category and amount_sgd). Plans first, builds a formula-backed Pareto summary and an editable column-plus-line chart, and never edits the source table.
---

# Quillmere cost Pareto

Show which few lines carry most of a total, with numbers a controller can audit.

## Inspect first
1. Find the source table (expected tblGL: entry_id, period, team, category, account, amount_sgd, source). Report its row count and the total of the population I name (for example category = Expense). If a column is missing, stop and ask.
2. Expenses are stored as negative numbers. Rank by the absolute amount and say so in the summary title.

## Plan first
3. Before editing, reply with a plan: the output sheet name (default Pareto_<Population>), the columns and every formula pattern. Wait for my approval.

## Preserve
4. Never sort, edit, delete or retype rows of the source table or the Control sheet. Create or replace only the named Pareto sheet. On a rerun, replace that sheet's content and chart; never leave duplicates.

## Build
5. A table tblPareto with columns: rank, account, amount_sgd (absolute, formula SUMIFS on the source), share (amount / total), cumulative_share. One row per account, largest first; break ties alphabetically.
6. Above the table: the population total as a formula and a check cell =IF(ABS(SUM(tblPareto[amount_sgd]) - total)<0.005,"PASS","FAIL").
7. Chart: an editable combo chart, columns for amount_sgd and a line for cumulative_share on a secondary axis fixed at 0% to 100%, with a dashed 80% reference line. Title states the finding from the formulas, for example "3 of 7 cost lines carry 80.6% of H1 expenses". Navy 1F2A44 columns, gold C9A227 line, Arial.

## Verify
8. Report the total, the rank-1 line, the number of lines needed to pass 80% and the check cell. A Pareto shows where cost concentrates; never state a cause, and never call it proof of an "80/20 rule".

## Boundaries
Do not email, share or publish the workbook. Label any explanation a hypothesis for Finance to confirm.
